# PolarFlow — Official Academic Project Page

Static, zero-framework GitHub Pages project site for **PolarFlow: World-Guided Reinforcement Learning via Attraction and Repulsion for One-Step Driving Policies** (Yuhao Wei\*, Ze Xu\*, Delin Ouyang, Chen Yang, Rende Cheng, Yingchen Wang, Jie Li†, Gang He†, Zhanhua Zhang, Guofa Li · **Chongqing University, Tsinghua University, Chongqing Changan Automobile Co., Ltd., Geely Automobile Research Institute (Ningbo) Co., Ltd.** · Preprint, 2026).

Designed in the **Stream 2 Cool Slate-Mist Layered Academic Style** (`DESIGN.md`, modeled after **RAD**, **VGGT**, **HUGSIM**, and **WorldEngine**), combining a centered `1160px` CVPR/NeurIPS masthead, layered cool-mist surfaces (`#f6f8fb` / `#edf1f7`), unboxed crisp white figure cards (`#ffffff`), academic royal-blue (`#1a56db`) highlights harmonized with the **Chongqing University** emblem and **AutoILab** logo, and `taste-skill` anti-slop typography.

## Page Sections (Sticky Anchor Navigation)

| Section | Anchor | Contents |
|---|---|---|
| **Hero** | `#hero` | Centered title, royal-blue author block, Chongqing University emblem + AutoILab wordmark, dark rounded pill buttons (`Paper`, `Code`, `Hugging Face`, `Benchmarks`, `Closed-Loop`) |
| **Abstract** | `#abstract` | Centered `1000px` abstract card on a cool-mist band (`#edf1f7`) |
| **Framework** | `#framework` | Figure 1 (`fig2_architecture.png`, shared scene registers & Signed A²D distillation) mounted seamlessly on a crisp white card with full-resolution Lightbox |
| **Benchmarks** | `#benchmarks` | Interactive LaTeX Booktabs tables (`NAVSIM v1 PDMS`, `NAVSIM v2 EPDMS`, `Zero-Shot nuScenes`, `Closed-Loop HUGSIM & WorldEngine`) with `\cmidrule` super-headers |
| **Closed-Loop** | `#closed-loop` | White rounded showcase card on `#f6f8fb` + simulator/city switcher (`HUGSIM · 3DGS` 12 scenes \| `WorldEngine · Reactive IDM` 16 scenes) + 16:9 player + VGGT-style horizontal interactive thumbnail filmstrip with active blue selection ring |
| **SFT vs. RL** | `#qualitative` | Figure 2 (`fig3_navtest.jpg`, BEV trajectories before/after RL and front-view register attention heatmaps) on a cool-mist band (`#edf1f7`) with Lightbox |
| **BibTeX** | `#bibtex` | One-click BibTeX citation copy block and institutional footer |

## Directory Structure

```text
PolarFlow-site/
├── .nojekyll
├── DESIGN.md                    # Stream 2 (RAD / VGGT / HUGSIM) design system specification
├── index.html                   # Single-page academic project site
├── css/styles.css               # Cool slate-mist layered academic stylesheet
├── js/
│   ├── site-config.js           # Paper metadata, affiliations, Tables 1–3, video catalog, BibTeX
│   └── app.js                   # Scroll-spy nav, VGGT filmstrip, Booktabs, Lightbox
├── assets/
│   ├── logos/
│   │   ├── cqu-emblem.png       # Chongqing University emblem (de-fringed retina RGBA)
│   │   └── autoilab-logo.png    # AutoILab wordmark logo (tight-cropped de-fringed RGBA)
│   ├── figures/
│   │   ├── fig2_architecture.png# PolarFlow architecture & Signed A²D distillation
│   │   └── fig3_navtest.jpg     # SFT vs. RL trajectories & register attention
│   └── videos/
│       ├── hugsim/              # 12 3DGS closed-loop clips + posters & thumbnails
│       └── worldengine/         # 16 reactive-traffic clips across 4 cities
└── README.md
```

## Local Preview & GitHub Pages Deployment

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory .
# Visit http://127.0.0.1:8765/
```

- **arXiv Link**: `links.paper` (`https://arxiv.org/abs/2612.50734`), `#action-paper` / `#footer-paper`, and the BibTeX entry in both `js/site-config.js` and `index.html` are wired to `arXiv:2612.50734`.
- **Code & Model Links**: `links.code` (`https://github.com/wyh-autonomy/PolarFlow`) and `links.huggingface` (`https://huggingface.co/wyhatm/PolarFlow`) are active in `js/site-config.js` with `codeSoon: false` and `huggingfaceSoon: false`. Live site: `https://polarflow-drive.github.io/`.
- **Cache Busting**: Bump the `?v=...` query parameter in `index.html` after updating CSS, JS, or figure assets.
