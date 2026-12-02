<div align="center">

# Hi, I'm Álisson Ferreira 👋

### AI & Computer Vision Engineer · Deep Learning · LLMs & RAG

I train computer vision models on aerial imagery and put them into production.<br/>
**1st author @ SIBGRAPI 2026** · Computer Engineer @ **UFSC** · AI Engineer @ **[Global Drones](https://globaldrones.com.br)**

<p>
  <a href="https://www.linkedin.com/in/alisson-pereira-ferreira/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://alissonpef.github.io"><img src="https://img.shields.io/badge/Portfolio-181717?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio" /></a>
  <a href="http://sibgrapi.sid.inpe.br/col/sid.inpe.br/sibgrapi/2026/08.31.19.25/doc/thisInformationItemHomePage.html"><img src="https://img.shields.io/badge/Paper-SIBGRAPI_2026-B31B1B?style=for-the-badge&logo=readthedocs&logoColor=white" alt="SIBGRAPI 2026 paper" /></a>
  <a href="mailto:alissonpef@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

</div>

---

## 💡 About me

I work at **Global Drones** on computer vision for aerial imagery. I train and evaluate detection and segmentation models (PyTorch, YOLO, U-Net, OpenCV) and build the Python and TypeScript APIs that run them in our products. I also build internal LLM tools with RAG and vector search (LangChain, ChromaDB).

- 🎓 B.Sc. in Computer Engineering, **UFSC** (2022–2026). Academic Excellence Award for a 10.00 semester index in 2024.2
- 📄 First author of *Optimizing UAV Spot Spraying via Adaptive Rectangular Decomposition* (**SIBGRAPI 2026**)
- 🌎 Portuguese (native), English (advanced)
- 📍 Araranguá, SC, Brazil

---

## 📈 Highlights

| Project | What it does | Result |
|---|---|---|
| 🐋 **Cetacean photo-ID** | Web app that matches a new aerial photo of an animal against a catalog of known individuals. YOLO and OpenCV detect and align, DINOv2 generates embeddings, ChromaDB searches them, and SuperPoint/LightGlue and SIFT re-rank the candidates. Used by marine biologists. | **95.2%** Top-10<br/>**81.3%** Rank-1 |
| 🌿 **Weed detection** | YOLO and U-Net models that detect and segment weeds in high-resolution drone imagery. | **90.1%** F1 on a blind test<br/>(87.1% precision, 92.8% recall) |
| 🚁 **UAV spot spraying** | Algorithm that turns weed detections into spraying polygons a drone can fly efficiently. Published at SIBGRAPI 2026. | **~50%** fewer return maneuvers than a fixed grid |
| 🌱 **Crop rows & planting gaps** | Maps planting rows and finds gaps with classical image processing and spatial analysis, without labeled data. | **>90%** coverage |
| 🤖 **Code-review bot** | Reviews pull requests in GitHub Actions with several LLM agents (LLM-as-a-Judge) and RAG. | **~5 h/week** of tech-lead review saved |
| 📊 **Weekly reports** | Collects what each team delivered and generates PDF reports with charts and an LLM-written summary. FastAPI, PostgreSQL and GitHub. | **~4 h/week** saved on management reporting |

<sub>The code for these projects belongs to Global Drones and is private, except the spot-spraying algorithm, which is open source below.</sub>

---

## 🚀 Featured projects

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🚁 <a href="https://github.com/alissonpef/spot_spraying_polygons">Spot Spraying Polygons</a></h3>
      <p>Code for my <b>SIBGRAPI 2026</b> paper. Turns weed detections into GeoJSON spraying polygons using an adaptive minimum-rotated-rectangle decomposition. Compared against 8 baselines and 4 human experts, it cut return maneuvers by about 50% versus a fixed grid. Comes with a CLI and an interactive dashboard.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" />
      <img src="https://img.shields.io/badge/GIS-139C5A?style=flat-square" />
    </td>
    <td width="50%" valign="top">
      <h3>📡 <a href="https://github.com/alissonpef/content_steering">DASH Content Steering</a></h3>
      <p>MPEG-DASH Content Steering server that decides, for each viewer session, which CDN node should deliver the video. Implements multi-armed bandits (ε-greedy, UCB1, LinUCB, Thompson sampling) and a PPO agent, plus a test environment with network emulation and automated experiment runs.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" />
      <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" />
      <img src="https://img.shields.io/badge/Reinforcement_Learning-8B5CF6?style=flat-square" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📰 <a href="https://github.com/alissonpef/newsletter_curator">Newsletter Curator</a></h3>
      <p>Reads my newsletters over IMAP, has a local LLM write a daily digest and stores every article in ChromaDB for semantic search. Each edition is exported as PDF and MP3 and can be sent to a Kindle. Runs on my own machine, with no cloud APIs.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" />
      <img src="https://img.shields.io/badge/LLMs-1E293B?style=flat-square" />
      <img src="https://img.shields.io/badge/ChromaDB-FF6B35?style=flat-square" />
      <img src="https://img.shields.io/badge/RAG-1E293B?style=flat-square" />
      <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" />
    </td>
    <td width="50%" valign="top">
      <h3>🎙️ <a href="https://github.com/alissonpef/whisper_transcriber">Whisper Transcriber</a></h3>
      <p>Dictation popup for Linux: press a global hotkey, speak, and the text lands in your clipboard. Transcription runs locally, and a small local LLM can remove filler words and fix punctuation.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" />
      <img src="https://img.shields.io/badge/LLMs-1E293B?style=flat-square" />
      <img src="https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🗺️ <a href="https://github.com/alissonpef/geotiff_project">GeoTIFF Tile Server</a></h3>
      <p>TypeScript API that serves map tiles straight from drone orthomosaics (GeoTIFF). Besides RGB, it renders VARI and custom spectral indices written as formulas and evaluated per request. Opened rasters stay cached in memory.</p>
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/Express.js-000?style=flat-square&logo=express&logoColor=white" />
      <img src="https://img.shields.io/badge/GIS-139C5A?style=flat-square" />
    </td>
    <td width="50%" valign="top">
      <h3>💼 <a href="https://github.com/alissonpef/portfolio_investment">Portfolio Investment Tracker</a></h3>
      <p>Tracks several investment portfolios against target allocations and calculates how many whole shares to buy with each new contribution. Pulls Brazilian stock quotes and the Selic rate. Clean Architecture in TypeScript with PostgreSQL.</p>
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" />
    </td>
  </tr>
</table>

---

## 🛠️ Tech stack

**Languages**<br/>
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SQL](https://img.shields.io/badge/SQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)

**AI & Computer Vision**<br/>
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![YOLO](https://img.shields.io/badge/YOLO-111F68?style=for-the-badge&logo=ultralytics&logoColor=white)
![U-Net](https://img.shields.io/badge/U--Net-1E293B?style=for-the-badge)
![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)
![LLMs](https://img.shields.io/badge/LLMs-1E293B?style=for-the-badge)
![RAG](https://img.shields.io/badge/RAG-1E293B?style=for-the-badge)
![Agents](https://img.shields.io/badge/Agents_(LLM--as--a--Judge)-1E293B?style=for-the-badge)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)

**Backend**<br/>
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=for-the-badge&logo=pydantic&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![pytest](https://img.shields.io/badge/pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white)

**Databases**<br/>
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![ChromaDB](https://img.shields.io/badge/ChromaDB-FF6B35?style=for-the-badge)

**Tools & Technologies**<br/>
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)

---

## 💼 Experience

**AI & Computer Vision Engineer** · Global Drones · *May 2026 – present*
> Lead developer of the cetacean photo-ID platform and of the crop-row and planting-gap detection system. I also train and evaluate the weed detection and segmentation models.

**AI & Backend Intern** · Global Drones · *Sep 2025 – May 2026*
> Built REST APIs in FastAPI and Pydantic, tested with pytest, and Node.js/TypeScript services on PostgreSQL and Docker. Wrote the aerial-image and GIS processing that generates agricultural application maps, the spot-spraying algorithm later published at SIBGRAPI 2026, and internal LLM tools such as the code-review bot.

**Content Creator (freelance)** · Quizlet · *Jun 2024 – Jul 2025*
> Wrote study material in English on Computer Science and Mathematics for a platform with millions of users.

**Research Intern** · LabTeC – UFSC · *Feb 2023 – Jun 2024*
> Built augmented-reality apps for teaching math and chemistry in public schools, in a project funded by MCTI.

---

<div align="center">

<img src="https://streak-stats.demolab.com/?user=alissonpef&theme=tokyonight&hide_border=true&background=0d1117&ring=58a6ff&fire=ff6b6b&currStreakLabel=c9d1d9" alt="GitHub streak" />

<img src="https://raw.githubusercontent.com/alissonpef/alissonpef/output/snake.svg" alt="Contribution snake" />

<sub>Open to conversations about computer vision, LLM systems and AI for agriculture & the environment — feel free to reach out. 🤝</sub>

</div>
