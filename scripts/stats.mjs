// Generates assets/stats-{dark,light}.svg with GitHub stats (repos, stars, commits,
// followers, and lines of code). Runs on GitHub Actions (.github/workflows/stats.yml).
//
// Based on the idea and queries from Andrew6rant/Andrew6rant (today.py), ported to Node.
// Repository names are hashed in the cache so private repositories do not leak.
import fs from "node:fs";
import crypto from "node:crypto";

const TOKEN = process.env.ACCESS_TOKEN;
const USER = process.env.USER_NAME;
if (!TOKEN || !USER) throw new Error("Set ACCESS_TOKEN and USER_NAME.");

const CACHE = "cache/stats-cache.json";
const OUT = "assets";
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const calls = { graphql: 0 };

async function gql(query, variables, retries = 3) {
  calls.graphql++;
  for (let i = 0; i <= retries; i++) {
    let res;
    try {
      res = await fetch("https://api.github.com/graphql", {
        signal: AbortSignal.timeout(60000),
        method: "POST",
        headers: {
          authorization: `token ${TOKEN}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ query, variables }),
      });
    } catch (e) {
      if (i < retries) {
        console.log("  (timeout/network error, retrying)");
        continue;
      }
      throw e;
    }
    if (res.status === 200) {
      const json = await res.json();
      if (json.errors) throw new Error(JSON.stringify(json.errors));
      return json.data;
    }
    if (i < retries && [502, 503, 504].includes(res.status)) {
      await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
      continue;
    }
    throw new Error(`GraphQL failed: ${res.status} ${await res.text()}`);
  }
}

const ALL = ["OWNER", "COLLABORATOR", "ORGANIZATION_MEMBER"];

async function listRepos(affiliations) {
  const repos = [];
  let cursor = null;
  do {
    const d = await gql(
      `query($login:String!,$aff:[RepositoryAffiliation],$cursor:String){
        user(login:$login){ repositories(first:60, after:$cursor, ownerAffiliations:$aff){
          totalCount
          nodes{ nameWithOwner stargazerCount defaultBranchRef{ target{ ... on Commit{ history{ totalCount } } } } }
          pageInfo{ endCursor hasNextPage } } } }`,
      { login: USER, aff: affiliations, cursor },
    );
    const r = d.user.repositories;
    repos.push(...r.nodes);
    cursor = r.pageInfo.hasNextPage ? r.pageInfo.endCursor : null;
  } while (cursor);
  return repos;
}

async function repoLoc(owner, name, userId) {
  let cursor = null,
    add = 0,
    del = 0,
    mine = 0;
  for (;;) {
    const d = await gql(
      `query($name:String!,$owner:String!,$cursor:String,$uid:ID!){
        repository(name:$name, owner:$owner){ defaultBranchRef{ target{ ... on Commit{
          history(first:100, after:$cursor, author:{id:$uid}){
            nodes{ additions deletions }
            pageInfo{ endCursor hasNextPage } } } } } } }`,
      { name, owner, cursor, uid: userId },
    );
    const ref = d.repository.defaultBranchRef;
    if (!ref) return { add: 0, del: 0, mine: 0 };
    const h = ref.target.history;
    for (const n of h.nodes) {
      mine++;
      add += n.additions;
      del += n.deletions;
    }
    if (!h.pageInfo.hasNextPage) return { add, del, mine };
    cursor = h.pageInfo.endCursor;
  }
}

// ---------- collection ----------
const who = await gql(
  `query($l:String!){ user(login:$l){ id followers{ totalCount } } }`,
  { l: USER },
);
const userId = who.user.id;
const followers = who.user.followers.totalCount;

const allRepos = await listRepos(ALL);
const owned = await listRepos(["OWNER"]);
const stars = owned.reduce((s, r) => s + r.stargazerCount, 0);

const cache = fs.existsSync(CACHE)
  ? JSON.parse(fs.readFileSync(CACHE, "utf8"))
  : {};
const next = {};
fs.mkdirSync("cache", { recursive: true });
console.log(`repos: ${allRepos.length} (owned ${owned.length})`);
for (const r of allRepos) {
  const key = sha(r.nameWithOwner);
  const total = r.defaultBranchRef?.target?.history?.totalCount ?? 0;
  const old = cache[key];
  if (old && old.total === total) {
    next[key] = old;
    continue;
  }
  const [owner, name] = r.nameWithOwner.split("/");
  const loc = total
    ? await repoLoc(owner, name, userId)
    : { add: 0, del: 0, mine: 0 };
  next[key] = { total, ...loc };
  fs.writeFileSync(
    CACHE,
    JSON.stringify({ ...cache, ...next }, null, 1) + "\n",
  ); // save progress
  console.log(
    `  [${Object.keys(next).length}/${allRepos.length}] commits=${total} mine=${loc.mine}`,
  );
}
fs.mkdirSync("cache", { recursive: true });
fs.writeFileSync(CACHE, JSON.stringify(next, null, 1) + "\n");

const vals = Object.values(next);
const stat = {
  repos: owned.length,
  contrib: allRepos.length,
  stars,
  commits: vals.reduce((s, v) => s + v.mine, 0),
  followers,
  add: vals.reduce((s, v) => s + v.add, 0),
  del: vals.reduce((s, v) => s + v.del, 0),
};

// ---------- SVG (matches the summary beside the portrait) ----------
const fmt = (n) => n.toLocaleString("en-US");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const S = 29,
  IFS = 14.5,
  ICW = IFS * 0.6,
  IW = 68,
  PADX = 10,
  TOP = 0;
const pal = {
  dark: {
    head: "#e6edf3",
    add: "#57ab5a",
    del: "#c95149",
    key: "#8b949e",
    val: "#e6edf3",
    dot: "#30363d",
  },
  light: {
    head: "#1f2328",
    add: "#2da44e",
    del: "#cf222e",
    key: "#57606a",
    val: "#1f2328",
    dot: "#d0d7de",
  },
};
// a "column" = ". key: ..... value", with fixed character width
const col = (p, k, v, width, lead = ". ") => {
  const dots = Math.max(2, width - lead.length - k.length - 1 - v.length - 2);
  return `<tspan fill="${p.dot}">${lead}</tspan><tspan fill="${p.key}">${esc(k)}:</tspan><tspan fill="${p.dot}"> ${".".repeat(dots)} </tspan><tspan fill="${p.val}">${esc(v)}</tspan>`;
};
const leftW = 36,
  rightW = IW - 3 - leftW;

for (const theme of ["dark", "light"]) {
  const p = pal[theme];
  const H = 4 * S + 16;
  const y = (i) => TOP + S * i;
  const locVal = `${fmt(stat.add - stat.del)}`;
  const locDiff = ` (${fmt(stat.add)}++, ${fmt(stat.del)}--)`;
  const locDots = Math.max(2, IW - 16 - locVal.length - locDiff.length - 2);
  const rows = [
    `<text class="i" x="${PADX}" y="${y(1)}" xml:space="preserve"><tspan fill="${p.dot}">- </tspan><tspan fill="${p.head}" font-weight="700">GitHub Stats</tspan><tspan fill="${p.dot}"> ${"—".repeat(IW - 15)}</tspan></text>`,
    `<text class="i" x="${PADX}" y="${y(2)}" xml:space="preserve">${col(p, "Repos", `${stat.repos} (+${stat.contrib} contrib)`, leftW)}<tspan fill="${p.dot}"> | </tspan>${col(p, "Stars", fmt(stat.stars), rightW, "")}</text>`,
    `<text class="i" x="${PADX}" y="${y(3)}" xml:space="preserve">${col(p, "Commits", fmt(stat.commits), leftW)}<tspan fill="${p.dot}"> | </tspan>${col(p, "Followers", fmt(stat.followers), rightW, "")}</text>`,
    `<text class="i" x="${PADX}" y="${y(4)}" xml:space="preserve"><tspan fill="${p.dot}">. </tspan><tspan fill="${p.key}">Lines of Code:</tspan><tspan fill="${p.dot}"> ${".".repeat(locDots)} </tspan><tspan fill="${p.val}">${locVal}</tspan><tspan fill="${p.dot}"> (</tspan><tspan fill="${p.add}">${fmt(stat.add)}++</tspan><tspan fill="${p.dot}">, </tspan><tspan fill="${p.del}">${fmt(stat.del)}--</tspan><tspan fill="${p.dot}">)</tspan></text>`,
  ];
  const W = Math.ceil(IW * ICW + PADX * 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub Stats"><style>text{font-family:'Fira Code','JetBrains Mono',Consolas,'DejaVu Sans Mono',monospace;white-space:pre}.i{font-size:${IFS}px}</style>\n${rows.join("\n")}\n</svg>\n`;
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(`${OUT}/stats-${theme}.svg`, svg);
}
console.log(stat, calls);
