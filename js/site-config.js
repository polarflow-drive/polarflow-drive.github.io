/*
 * Single source of truth for the official PolarFlow project homepage.
 * Contains paper metadata, benchmark tables (Tables 1-3), closed-loop
 * rollout catalog (HUGSIM & WorldEngine), and BibTeX citation.
 */
window.SITE_CONFIG = {
  shortName: "PolarFlow",
  year: "2026",
  links: {
    paper: "https://arxiv.org/abs/2612.50734",
    code: "https://github.com/wyh-autonomy/PolarFlow",
    codeSoon: false,
    huggingface: "https://huggingface.co/wyhatm/PolarFlow",
    huggingfaceSoon: false,
    bibtex: "#bibtex"
  },

  authors: [
    { name: "Yuhao Wei", marks: ["1", "*"] },
    { name: "Ze Xu", marks: ["1", "*"] },
    { name: "Delin Ouyang", marks: ["1"] },
    { name: "Chen Yang", marks: ["1"] },
    { name: "Rende Cheng", marks: ["1"] },
    { name: "Yingchen Wang", marks: ["1"] },
    { name: "Jie Li", marks: ["1", "†"] },
    { name: "Gang He", marks: ["2", "3", "†"] },
    { name: "Zhanhua Zhang", marks: ["4"] },
    { name: "Guofa Li", marks: ["1"] }
  ],
  authorNote: {
    en: "* Equal contribution   ·   † Corresponding authors   ·   Preprint, December 2026",
    zh: "* 共同第一作者   ·   † 通讯作者   ·   预印本，2026 年 12 月"
  },
  institution: {
    labUrl: "https://github.com/AutomotiveIntelligenceLab",
    univUrl: "https://www.cqu.edu.cn/",
    cquLogo: "assets/logos/cqu-emblem.png",
    labLogo: "assets/logos/autoilab-logo.png"
  },

  // Zero-ablation Tables 1, 2, and 3
  tables: {
    // Table 1 (NAVSIM v1 · PDMS)
    navsimV1: {
      id: "navsimV1",
      rankPrimaryOnly: true,
      splitNote: {
        en: "navtest · 12,146 scenes",
        zh: "表 1 · NAVSIM v1 navtest（12,146 场）· C：相机，L：LiDAR · 加粗最优，下划线组内次优"
      },
      columns: [
        { key: "venue", label: "Venue", align: "left" },
        { key: "input", label: "Input", align: "center" },
        { key: "nc", label: "NC", digits: 2 },
        { key: "dac", label: "DAC", digits: 2 },
        { key: "ttc", label: "TTC", digits: 2 },
        { key: "comf", label: "Comf.", digits: 2 },
        { key: "ep", label: "EP", digits: 2 },
        { key: "pdms", label: "PDMS", digits: 2, isPrimary: true }
      ],
      groups: [
        {
          id: "ref",
          label: null,
          rank: false,
          rows: [
            { name: "Human driver", venue: "NeurIPS'24", input: "—", nc: 100.00, dac: 100.00, ttc: 100.00, comf: 99.90, ep: 87.50, pdms: 94.80, rowClass: "is-ref" }
          ]
        },
        {
          id: "single",
          label: { en: "Single-Plan Methods", zh: "单轨方法（Single-Plan）" },
          rank: true,
          rows: [
            { name: "TransFuser", venue: "TPAMI'23", input: "3C+L", nc: 97.70, dac: 92.80, ttc: 92.80, comf: 100.00, ep: 79.20, pdms: 84.00 },
            { name: "Epona", venue: "ICCV'25", input: "1C", nc: 97.90, dac: 95.10, ttc: 93.80, comf: 99.90, ep: 80.40, pdms: 86.20 },
            { name: "DiffusionDrive", venue: "CVPR'25", input: "3C+L", nc: 98.20, dac: 96.20, ttc: 94.70, comf: 100.00, ep: 82.20, pdms: 88.10 },
            { name: "MeanFuser", venue: "CVPR'26", input: "1C", nc: 98.60, dac: 97.00, ttc: 95.00, comf: 100.00, ep: 82.80, pdms: 89.00 },
            { name: "ReCogDrive", venue: "ICLR'26", input: "3C", nc: 97.90, dac: 97.30, ttc: 94.90, comf: 100.00, ep: 87.30, pdms: 90.80 },
            { name: "DriveVA", venue: "ECCV'26", input: "1C", nc: 99.20, dac: 97.50, ttc: 98.70, comf: 100.00, ep: 83.50, pdms: 90.90 },
            { name: "WA-JEPA", venue: "arXiv'26", input: "4C", nc: 99.50, dac: 98.30, ttc: 97.70, comf: 100.00, ep: 85.00, pdms: 91.80 },
            { name: "SimWAM", venue: "arXiv'26", input: "1C", nc: 98.50, dac: 99.10, ttc: 96.10, comf: 99.80, ep: 86.50, pdms: 91.90 },
            { name: "PolarFlow (SFT)", venue: "—", input: "3C", nc: 99.17, dac: 98.46, ttc: 96.49, comf: 100.00, ep: 85.06, pdms: 91.33, rowClass: "is-ours-sft" },
            { name: "PolarFlow (RL)", venue: "—", input: "3C", nc: 98.96, dac: 99.00, ttc: 95.73, comf: 100.00, ep: 91.03, pdms: 93.76, rowClass: "is-ours", deltas: { pdms: "+2.43" } }
          ]
        },
        {
          id: "multi",
          label: { en: "Multi-Plan Methods", zh: "多候选重排方法（Multi-Plan）" },
          rank: true,
          rows: [
            { name: "ManeuverFlow-TF", venue: "arXiv'26", input: "3C+L", nc: 98.42, dac: 98.01, ttc: 95.19, comf: 99.99, ep: 85.36, pdms: 90.58 },
            { name: "LWDrive", venue: "arXiv'26", input: "4C", nc: 98.80, dac: 98.40, ttc: 96.20, comf: 99.80, ep: 87.30, pdms: 92.00 },
            { name: "DrivoR", venue: "CVPR'26", input: "3C", nc: 99.00, dac: 98.90, ttc: 96.70, comf: 100.00, ep: 90.00, pdms: 93.70 },
            { name: "Drive-JEPA", venue: "RA-L'27", input: "1C", nc: 99.10, dac: 98.20, ttc: 96.20, comf: 99.90, ep: 91.40, pdms: 93.70 },
            { name: "FPD-Drive-Pro", venue: "arXiv'26", input: "4C", nc: 99.30, dac: 99.30, ttc: 97.40, comf: 100.00, ep: 93.10, pdms: 95.50 },
            { name: "PolarFlow + FPD-Pro", venue: "—", input: "4C", nc: 99.34, dac: 99.74, ttc: 97.55, comf: 100.00, ep: 94.79, pdms: 96.55, rowClass: "is-ours", deltas: { pdms: "+1.05" } }
          ]
        }
      ]
    },

    // Table 1 (NAVSIM v2 · EPDMS)
    navsimV2: {
      id: "navsimV2",
      rankPrimaryOnly: true,
      splitNote: {
        en: "navtest · 12,146 scenes",
        zh: "表 1 · NAVSIM v2 单阶段 EPDMS（12,146 场）· 加粗最优，下划线组内次优"
      },
      columns: [
        { key: "venue", label: "Venue", align: "left" },
        { key: "input", label: "Input", align: "center" },
        { key: "nc", label: "NC", digits: 2 },
        { key: "dac", label: "DAC", digits: 2 },
        { key: "ddc", label: "DDC", digits: 2 },
        { key: "tlc", label: "TLC", digits: 2 },
        { key: "ep", label: "EP", digits: 2 },
        { key: "ttc", label: "TTC", digits: 2 },
        { key: "lk", label: "LK", digits: 2 },
        { key: "hc", label: "HC", digits: 2 },
        { key: "ec", label: "EC", digits: 2 },
        { key: "epdms", label: "EPDMS", digits: 2, isPrimary: true }
      ],
      groups: [
        {
          id: "ref",
          label: null,
          rank: false,
          rows: [
            { name: "Human driver", venue: "NeurIPS'24", input: "—", nc: 100.00, dac: 100.00, ddc: 99.80, tlc: 100.00, ep: 87.40, ttc: 100.00, lk: 100.00, hc: 98.10, ec: 100.00, epdms: 95.50, rowClass: "is-ref" }
          ]
        },
        {
          id: "single",
          label: { en: "Single-Plan Methods", zh: "单轨方法（Single-Plan）" },
          rank: true,
          rows: [
            { name: "TransFuser", venue: "TPAMI'23", input: "3C+L", nc: 97.80, dac: 92.10, ddc: 99.20, tlc: 99.80, ep: 87.50, ttc: 96.60, lk: 95.70, hc: 98.30, ec: 88.70, epdms: 83.90 },
            { name: "Epona", venue: "ICCV'25", input: "1C", nc: 97.20, dac: 95.60, ddc: 99.30, tlc: 99.70, ep: 88.40, ttc: 96.40, lk: 96.90, hc: 97.90, ec: 67.60, epdms: 85.00 },
            { name: "DiffusionDrive", venue: "CVPR'25", input: "3C+L", nc: 98.20, dac: 96.20, ddc: 99.50, tlc: 99.80, ep: 87.40, ttc: 97.30, lk: 97.00, hc: 98.30, ec: 87.40, epdms: 88.20 },
            { name: "MeanFuser", venue: "CVPR'26", input: "1C", nc: 98.30, dac: 97.20, ddc: 99.60, tlc: 99.80, ep: 87.60, ttc: 97.40, lk: 97.30, hc: 98.30, ec: 88.20, epdms: 89.50 },
            { name: "ReCogDrive", venue: "ICLR'26", input: "3C", nc: 98.30, dac: 97.70, ddc: 98.40, tlc: 99.80, ep: 89.90, ttc: 97.40, lk: 90.90, hc: 97.80, ec: 27.60, epdms: 82.70 },
            { name: "DriveVA", venue: "ECCV'26", input: "1C", nc: 99.07, dac: 97.63, ddc: 99.72, tlc: 99.85, ep: 86.90, ttc: 98.70, lk: 97.79, hc: 97.92, ec: 49.15, epdms: 86.51 },
            { name: "WA-JEPA", venue: "arXiv'26", input: "4C", nc: 99.40, dac: 98.20, ddc: 99.70, tlc: 99.90, ep: 87.80, ttc: 98.90, lk: 98.30, hc: 98.30, ec: 88.10, epdms: 91.70 },
            { name: "SimWAM", venue: "arXiv'26", input: "1C", nc: 98.60, dac: 98.00, ddc: 99.70, tlc: 99.90, ep: 87.50, ttc: 98.40, lk: 97.90, hc: 98.30, ec: 84.40, epdms: 90.20 },
            { name: "PolarFlow (SFT)", venue: "—", input: "3C", nc: 99.17, dac: 98.46, ddc: 99.65, tlc: 99.87, ep: 87.59, ttc: 98.58, lk: 97.97, hc: 98.38, ec: 89.40, epdms: 91.66, rowClass: "is-ours-sft" },
            { name: "PolarFlow (RL)", venue: "—", input: "3C", nc: 98.96, dac: 99.00, ddc: 99.36, tlc: 99.57, ep: 93.13, ttc: 98.55, lk: 97.14, hc: 98.35, ec: 88.20, epdms: 93.00, rowClass: "is-ours", deltas: { epdms: "+1.34" } }
          ]
        },
        {
          id: "multi",
          label: { en: "Multi-Plan Methods", zh: "多候选重排方法（Multi-Plan）" },
          rank: true,
          rows: [
            { name: "ManeuverFlow-TF", venue: "arXiv'26", input: "3C+L", nc: 98.38, dac: 97.94, ddc: 99.41, tlc: 99.76, ep: 88.75, ttc: 97.75, lk: 96.86, hc: 98.32, ec: 86.54, epdms: 90.14 },
            { name: "LWDrive", venue: "arXiv'26", input: "4C", nc: 98.80, dac: 98.40, ddc: 99.00, tlc: 99.70, ep: 90.30, ttc: 98.60, lk: 96.30, hc: 97.90, ec: 73.30, epdms: 89.60 },
            { name: "DrivoR", venue: "CVPR'26", input: "3C", nc: 99.30, dac: 99.20, ddc: 99.70, tlc: 99.80, ep: 87.40, ttc: 98.80, lk: 95.80, hc: 98.00, ec: 75.50, epdms: 90.70 },
            { name: "Drive-JEPA", venue: "RA-L'27", input: "1C", nc: 98.40, dac: 98.60, ddc: 99.70, tlc: 99.80, ep: 91.40, ttc: 97.80, lk: 97.60, hc: 97.90, ec: 76.90, epdms: 90.80 },
            { name: "FPD-Drive-Pro", venue: "arXiv'26", input: "4C", nc: 99.68, dac: 99.46, ddc: 99.89, tlc: 99.84, ep: 87.70, ttc: 99.22, lk: 96.06, hc: 98.20, ec: 69.03, epdms: 90.94 }
          ]
        }
      ]
    },

    // Table 2 (Zero-Shot Open-Loop nuScenes)
    nuscenes: {
      id: "nuscenes",
      splitNote: {
        en: "Table 2 · 150 scenes · 4,519 samples · Lower is better (↓)",
        zh: "表 2 · nuScenes 开环评测（4,519 样本，150 场景）· 越低越好（↓）· 仅在零样本组内排名"
      },
      columnGroups: [
        { span: 1, label: "" },
        { span: 4, label: { en: "L₂ Displacement Error (m) ↓", zh: "L₂ 位移误差 (m) ↓" } },
        { span: 4, label: { en: "Collision Rate (%) ↓", zh: "碰撞率 (%) ↓" } }
      ],
      columns: [
        { key: "ft", label: "FT", align: "center" },
        { key: "l1", label: "L₂ 1s↓", digits: 2, lower: true },
        { key: "l2", label: "L₂ 2s↓", digits: 2, lower: true },
        { key: "l3", label: "L₂ 3s↓", digits: 2, lower: true },
        { key: "lavg", label: "L₂ Avg↓", digits: 2, lower: true, isPrimary: true },
        { key: "c1", label: "Col 1s↓", digits: 2, lower: true },
        { key: "c2", label: "Col 2s↓", digits: 2, lower: true },
        { key: "c3", label: "Col 3s↓", digits: 2, lower: true },
        { key: "cavg", label: "Col Avg↓", digits: 2, lower: true, isPrimary: true }
      ],
      groups: [
        {
          id: "ft",
          label: { en: "Fine-Tuned on nuScenes (Reference)", zh: "nuScenes 微调参考（✓）" },
          rank: false,
          rows: [
            { name: "ST-P3", ft: "✓", l1: 1.33, l2: 2.11, l3: 2.90, lavg: 2.11, c1: 0.23, c2: 0.62, c3: 1.27, cavg: 0.71 },
            { name: "UniAD", ft: "✓", l1: 0.48, l2: 0.96, l3: 1.65, lavg: 1.03, c1: 0.05, c2: 0.17, c3: 0.71, cavg: 0.31 },
            { name: "VAD-Base", ft: "✓", l1: 0.54, l2: 1.15, l3: 1.98, lavg: 1.22, c1: 0.04, c2: 0.39, c3: 1.17, cavg: 0.53 },
            { name: "GenAD", ft: "✓", l1: 0.36, l2: 0.83, l3: 1.55, lavg: 0.91, c1: 0.06, c2: 0.23, c3: 1.00, cavg: 0.43 },
            { name: "Epona", ft: "✓", l1: 0.61, l2: 1.17, l3: 1.98, lavg: 1.25, c1: 0.01, c2: 0.22, c3: 0.85, cavg: 0.36 }
          ]
        },
        {
          id: "zs",
          label: { en: "Zero-Shot (Trained Solely on NAVSIM)", zh: "零样本迁移（仅在 NAVSIM 上训练，×）" },
          rank: true,
          rows: [
            { name: "DriveVLA-W0", ft: "×", l1: 0.43, l2: 1.26, l3: 2.60, lavg: 1.43, c1: 0.22, c2: 0.66, c3: 1.42, cavg: 0.77 },
            { name: "GeoWAM", ft: "×", l1: 0.39, l2: 1.16, l3: 2.22, lavg: 1.26, c1: 0.03, c2: 0.06, c3: 0.19, cavg: 0.09 },
            { name: "DriveVA", ft: "×", l1: 0.33, l2: 0.76, l3: 1.43, lavg: 0.84, c1: 0.00, c2: 0.07, c3: 0.12, cavg: 0.06 },
            { name: "DriveWAM", ft: "×", l1: 0.28, l2: 0.81, l3: 1.80, lavg: 0.96, c1: 0.00, c2: 0.05, c3: 0.14, cavg: 0.06 },
            { name: "SimWAM", ft: "×", l1: 0.29, l2: 0.82, l3: 1.77, lavg: 0.96, c1: 0.00, c2: 0.03, c3: 0.11, cavg: 0.05 },
            { name: "DriveMoT-DINO", ft: "×", l1: 0.28, l2: 0.81, l3: 1.62, lavg: 0.90, c1: 0.04, c2: 0.01, c3: 0.06, cavg: 0.04 },
            { name: "PolarFlow (DINO)", ft: "×", l1: 0.20, l2: 0.71, l3: 1.61, lavg: 0.84, c1: 0.05, c2: 0.04, c3: 0.12, cavg: 0.07, rowClass: "is-ours-sft" },
            { name: "PolarFlow (V-JEPA)", ft: "×", l1: 0.19, l2: 0.67, l3: 1.55, lavg: 0.80, c1: 0.03, c2: 0.02, c3: 0.04, cavg: 0.03, rowClass: "is-ours" }
          ]
        }
      ]
    },

    // Table 3 (Zero-Shot Closed-Loop HUGSIM & WorldEngine)
    closedLoop: {
      id: "closedLoop",
      splitNote: {
        en: "Table 3 · HUGSIM (345 scenes, prechallenge345, 4 Hz tracker) & WorldEngine (288 scenes, navtest_failures) · Higher is better (↑)",
        zh: "表 3 · HUGSIM（345 场，prechallenge345，4 Hz 跟踪）与 WorldEngine（288 场，navtest_failures）· 越高越好（↑）"
      },
      columnGroups: [
        { span: 5, label: { en: "HUGSIM · 3DGS Closed-Loop (345 Scenes) ↑", zh: "HUGSIM · 3DGS 闭环评测 (345 场) ↑" } },
        { span: 4, label: { en: "WorldEngine · Reactive & Non-Reactive (288 Scenes) ↑", zh: "WorldEngine · 反应式与非反应式闭环 (288 场) ↑" } }
      ],
      columns: [
        { key: "he", label: "H-E", digits: 2, noRank: true },
        { key: "hm", label: "H-M", digits: 2, noRank: true },
        { key: "hh", label: "H-H", digits: 2, noRank: true },
        { key: "hx", label: "H-X", digits: 2, noRank: true },
        { key: "havg", label: "HD Avg↑", digits: 2, isPrimary: true },
        { key: "wr", label: "Score_R↑", digits: 2 },
        { key: "srr", label: "SR_R%↑", digits: 2 },
        { key: "wnr", label: "Score_NR↑", digits: 2 },
        { key: "srnr", label: "SR_NR%↑", digits: 2 }
      ],
      groups: [
        {
          id: "cl",
          label: null,
          rank: true,
          rows: [
            { name: "DrivoR†", he: 73.3, hm: 34.6, hh: 18.8, hx: 32.5, havg: 35.7, wr: 79.54, srr: 88.54, wnr: 79.68, srnr: 88.54 },
            { name: "FPD-Drive-Pro", he: 68.38, hm: 51.85, hh: 19.23, hx: 29.27, havg: 40.57, wr: 77.24, srr: 85.76, wnr: 78.31, srnr: 86.11 },
            { name: "WA-JEPA", he: 76.11, hm: 60.12, hh: 22.41, hx: 23.32, havg: 44.03, wr: 76.41, srr: 88.54, wnr: 76.02, srnr: 88.89 },
            { name: "PolarFlow (SFT)", he: 82.51, hm: 60.96, hh: 22.50, hx: 26.87, havg: 46.13, wr: 85.88, srr: 95.49, wnr: 86.60, srnr: 96.18, rowClass: "is-ours-sft" },
            { name: "PolarFlow (RL)", he: 78.20, hm: 54.42, hh: 24.92, hx: 32.48, havg: 45.10, wr: 88.79, srr: 94.79, wnr: 90.27, srnr: 96.18, rowClass: "is-ours", deltas: { wr: "+2.91", wnr: "+3.67" } }
          ]
        }
      ]
    }
  },

  // Real closed-loop demos: HUGSIM (12 curated scenes) & WorldEngine (16 reactive IDM scenes)
  closedLoopDemos: {
    hugsim: {
      filters: ["all", "KITTI-360", "nuScenes", "PandaSet", "Waymo"],
      clips: [
        {
          id: "I",
          group: "KITTI-360",
          videoSrc: "assets/videos/hugsim/I.mp4",
          poster: "assets/videos/hugsim/I.jpg",
          thumb: "assets/videos/hugsim/I-tile.jpg",
          duration: 12,
          tag: "KITTI-360 · MED",
          idxMeta: "01 · HD 93.30 · 12s",
          kicker: { en: "KITTI-360 · kitti360/scene-770_970-medium-02", zh: "KITTI-360 · kitti360/scene-770_970-medium-02" },
          title: { en: "Right Turn at a Junction", zh: "路口右转" },
          caption: {
            en: "The lead car continues ahead as the ego vehicle decelerates and turns right into a side street (source 17–29 s).",
            zh: "前车继续直行，自车减速右转进入支路（源回合 17–29 s）。"
          },
          metrics: [{ k: "HD", v: "93.30" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "N",
          group: "nuScenes",
          videoSrc: "assets/videos/hugsim/N.mp4",
          poster: "assets/videos/hugsim/N.jpg",
          thumb: "assets/videos/hugsim/N-tile.jpg",
          duration: 9,
          tag: "nuScenes · HARD",
          idxMeta: "02 · HD 93.62 · 9s",
          kicker: { en: "nuScenes · nuscenes/scene-0166-hard-00", zh: "nuScenes · nuscenes/scene-0166-hard-00" },
          title: { en: "Oncoming Traffic", zh: "迎面会车" },
          caption: {
            en: "The ego vehicle passes a parked white car on the right, then meets an oncoming vehicle on the left (source 1–10 s).",
            zh: "自车先经过右侧白车，随后与左侧来车交会（源回合 1–10 s）。"
          },
          metrics: [{ k: "HD", v: "93.62" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "E",
          group: "PandaSet",
          videoSrc: "assets/videos/hugsim/E.mp4",
          poster: "assets/videos/hugsim/E.jpg",
          thumb: "assets/videos/hugsim/E-tile.jpg",
          duration: 7,
          tag: "PandaSet · EXT",
          idxMeta: "03 · HD 100.0 · 7s",
          kicker: { en: "PandaSet · pandaset/scene-039-extreme-01", zh: "PandaSet · pandaset/scene-039-extreme-01" },
          title: { en: "Uphill on a Narrow Street", zh: "坡道上行" },
          caption: {
            en: "Parked vehicles line both sides of the uphill street; full-episode HD-Score, Realized HD, and RC are all 100.00 (source 0–7 s).",
            zh: "自车沿两侧停满车辆的坡道平稳上行，整场 HD-Score、Realized HD 与 RC 均为 100.00（源回合 0–7 s）。"
          },
          metrics: [{ k: "HD", v: "100.00" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "A",
          group: "Waymo",
          videoSrc: "assets/videos/hugsim/A.mp4",
          poster: "assets/videos/hugsim/A.jpg",
          thumb: "assets/videos/hugsim/A-tile.jpg",
          duration: 12,
          tag: "Waymo · MED",
          idxMeta: "04 · HD 100.0 · 12s",
          kicker: { en: "Waymo · waymo/scene-102751446607-medium-01", zh: "Waymo · waymo/scene-102751446607-medium-01" },
          title: { en: "Slowing for a Left Turn", zh: "减速左转" },
          caption: {
            en: "The ego vehicle slows smoothly from ~8.7 to ~2.3 m/s before executing a residential left turn (source 12–24 s).",
            zh: "自车在左转前由约 8.7 m/s 平顺减速至约 2.3 m/s，随后驶入住宅街（源回合 12–24 s）。"
          },
          metrics: [{ k: "HD", v: "100.00" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "G",
          group: "KITTI-360",
          videoSrc: "assets/videos/hugsim/G.mp4",
          poster: "assets/videos/hugsim/G.jpg",
          thumb: "assets/videos/hugsim/G-tile.jpg",
          duration: 12,
          tag: "KITTI-360 · MED",
          idxMeta: "05 · HD 91.14 · 12s",
          kicker: { en: "KITTI-360 · kitti360/scene-5980_6180-medium-02", zh: "KITTI-360 · kitti360/scene-5980_6180-medium-02" },
          title: { en: "Left Turn at a Junction", zh: "路口分流左转" },
          caption: {
            en: "The lead car goes straight as the ego vehicle turns left. Full-episode realized DAC is 98.73 (source 7–19 s).",
            zh: "前车直行，自车左转。整场实际轨迹的 DAC 为 98.73（源回合 7–19 s）。"
          },
          metrics: [{ k: "HD", v: "91.14" }, { k: "Realized HD", v: "98.73" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "O",
          group: "Waymo",
          videoSrc: "assets/videos/hugsim/O.mp4",
          poster: "assets/videos/hugsim/O.jpg",
          thumb: "assets/videos/hugsim/O-tile.jpg",
          duration: 12,
          tag: "Waymo · MED",
          idxMeta: "06 · HD 87.02 · 12s",
          kicker: { en: "Waymo · waymo/scene-144248042870-medium-02", zh: "Waymo · waymo/scene-144248042870-medium-02" },
          title: { en: "Passing a Bus", zh: "左侧通过大巴" },
          caption: {
            en: "The ego vehicle moves left and passes the bus. Full-episode realized DAC is 89.09 (source 12–24 s).",
            zh: "自车从大巴左侧通过。整场实际轨迹的 DAC 为 89.09（源回合 12–24 s）。"
          },
          metrics: [{ k: "HD", v: "87.02" }, { k: "Realized HD", v: "89.09" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "H",
          group: "Waymo",
          videoSrc: "assets/videos/hugsim/H.mp4",
          poster: "assets/videos/hugsim/H.jpg",
          thumb: "assets/videos/hugsim/H-tile.jpg",
          duration: 10,
          tag: "Waymo · EXT",
          idxMeta: "07 · HD 100.0 · 10s",
          kicker: { en: "Waymo · waymo/scene-322492347634-extreme-01", zh: "Waymo · waymo/scene-322492347634-extreme-01" },
          title: { en: "Uphill Residential Climb", zh: "住宅坡道上行" },
          caption: {
            en: "Clean front-camera rollout climbing a residential street alongside parked vehicles (source 0–10 s).",
            zh: "纯净前视回放：沿住宅坡道平稳上行并经过路侧停放车辆（源回合 0–10 s）。"
          },
          metrics: [{ k: "HD", v: "100.00" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "K",
          group: "Waymo",
          videoSrc: "assets/videos/hugsim/K.mp4",
          poster: "assets/videos/hugsim/K.jpg",
          thumb: "assets/videos/hugsim/K-tile.jpg",
          duration: 12.25,
          tag: "Waymo · EXT",
          idxMeta: "08 · HD 95.77 · 12s",
          kicker: { en: "Waymo · waymo/scene-102751446607-extreme-01", zh: "Waymo · waymo/scene-102751446607-extreme-01" },
          title: { en: "Extreme-Traffic Junction Turn", zh: "高难交通路口转弯" },
          caption: {
            en: "Alternate high-difficulty traffic configuration at the residential Waymo junction (source 8–20.25 s).",
            zh: "同街区更高难度交通条件下的路口转弯回放（源回合 8–20.25 s）。"
          },
          metrics: [{ k: "HD", v: "95.77" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "F",
          group: "nuScenes",
          videoSrc: "assets/videos/hugsim/F.mp4",
          poster: "assets/videos/hugsim/F.jpg",
          thumb: "assets/videos/hugsim/F-tile.jpg",
          duration: 10,
          tag: "nuScenes · HARD",
          idxMeta: "09 · HD 91.39 · 10s",
          kicker: { en: "nuScenes · nuscenes/scene-0167-hard-01", zh: "nuScenes · nuscenes/scene-0167-hard-01" },
          title: { en: "Industrial Roadside Passing", zh: "工业区路侧通行" },
          caption: {
            en: "Clears a parked dark SUV on the right along an open industrial corridor with full Realized HD and RC (source 0–10 s).",
            zh: "沿开阔工业区路段平稳通过右侧停放 SUV，整场 Realized HD 与 RC 均为 100.00（源回合 0–10 s）。"
          },
          metrics: [{ k: "HD", v: "91.39" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "B",
          group: "KITTI-360",
          videoSrc: "assets/videos/hugsim/B.mp4",
          poster: "assets/videos/hugsim/B.jpg",
          thumb: "assets/videos/hugsim/B-tile.jpg",
          duration: 11,
          tag: "KITTI-360 · MED",
          idxMeta: "10 · HD 88.39 · 11s",
          kicker: { en: "KITTI-360 · kitti360/scene-3600_3800-medium-02", zh: "KITTI-360 · kitti360/scene-3600_3800-medium-02" },
          title: { en: "Wide Left Turn After Lead Car", zh: "跟车后大角度左转" },
          caption: {
            en: "Lead vehicle proceeds straight while ego executes a wide residential left turn. Full-episode realized DAC is 95.83 (source 18–29 s).",
            zh: "前车继续直行，自车完成大角度住宅路口左转。整场实际轨迹 DAC 为 95.83（源回合 18–29 s）。"
          },
          metrics: [{ k: "HD", v: "88.39" }, { k: "Realized HD", v: "95.83" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "L",
          group: "PandaSet",
          videoSrc: "assets/videos/hugsim/L.mp4",
          poster: "assets/videos/hugsim/L.jpg",
          thumb: "assets/videos/hugsim/L-tile.jpg",
          duration: 10.75,
          tag: "PandaSet · HARD",
          idxMeta: "11 · HD 87.38 · 11s",
          kicker: { en: "PandaSet · pandaset/scene-028-hard-00", zh: "PandaSet · pandaset/scene-028-hard-00" },
          title: { en: "Narrow Street Oncoming Pass", zh: "窄街迎面交会" },
          caption: {
            en: "Traverses a steep narrow urban street past parked rows and an oncoming sedan (source 0–10.75 s).",
            zh: "沿两侧停车的城市坡道窄街与迎面轿车有序交会（源回合 0–10.75 s）。"
          },
          metrics: [{ k: "HD", v: "87.38" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        },
        {
          id: "C",
          group: "nuScenes",
          videoSrc: "assets/videos/hugsim/C.mp4",
          poster: "assets/videos/hugsim/C.jpg",
          thumb: "assets/videos/hugsim/C-tile.jpg",
          duration: 9,
          tag: "nuScenes · EXT",
          idxMeta: "12 · HD 84.52 · 9s",
          kicker: { en: "nuScenes · nuscenes/scene-0010-extreme-01", zh: "nuScenes · nuscenes/scene-0010-extreme-01" },
          title: { en: "Tree-Lined Avenue Corridor", zh: "林荫道双侧通行" },
          caption: {
            en: "Proceeds down a tree-lined avenue between a parked sedan on the right and an adjacent truck on the left (source 1–10 s).",
            zh: "沿林荫大道平稳穿过右侧轿车与左侧货车之间的通行走廊（源回合 1–10 s）。"
          },
          metrics: [{ k: "HD", v: "84.52" }, { k: "Realized HD", v: "100.00" }, { k: "RC", v: "100.00" }]
        }
      ]
    },
    worldengine: {
      filters: ["all", "Long", "Boston", "Pittsburgh", "Singapore", "Las Vegas"],
      clips: [
        {
          id: "long_01",
          groups: ["Long", "Boston"],
          videoSrc: "assets/videos/worldengine/long_01.mp4",
          poster: "assets/videos/worldengine/long_01.jpg",
          thumb: "assets/videos/worldengine/long_01-tile.jpg",
          duration: 9.5,
          tag: "BOSTON · 9.5s",
          idxMeta: "01 · 85.6 m · 9.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Boston · 9.5 s", zh: "WorldEngine · 反应式 IDM · 波士顿 · 9.5 s" },
          title: { en: "Oncoming Pass on Straight", zh: "直路会车加速" },
          caption: {
            en: "White box truck passes in the oncoming lane as ego accelerates cleanly along the right of the double yellow line (18 consecutive replans, 85.6 m).",
            zh: "白色货车从对向经过，自车沿双黄线右侧平稳加速（连续 18 步重规划，累计行驶 85.6 m）。"
          },
          metrics: [{ k: "Horizon", v: "9.5 s" }, { k: "Dist", v: "85.6 m" }, { k: "Plans", v: "18×0.5s" }]
        },
        {
          id: "long_02",
          groups: ["Long", "Pittsburgh"],
          videoSrc: "assets/videos/worldengine/long_02.mp4",
          poster: "assets/videos/worldengine/long_02.jpg",
          thumb: "assets/videos/worldengine/long_02-tile.jpg",
          duration: 8.5,
          tag: "PITTSBURGH · 8.5s",
          idxMeta: "02 · 67.4 m · 8.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Pittsburgh · 8.5 s", zh: "WorldEngine · 反应式 IDM · 匹兹堡 · 8.5 s" },
          title: { en: "Open-Road Acceleration Under Overpass", zh: "空旷路段提速" },
          caption: {
            en: "Light traffic leading toward an overpass; speed climbs steadily across 16 consecutive replanning steps (67.4 m traveled).",
            zh: "前方车流稀疏、车道延伸向桥下，连续 16 步重规划持续平顺提速（累计行驶 67.4 m）。"
          },
          metrics: [{ k: "Horizon", v: "8.5 s" }, { k: "Dist", v: "67.4 m" }, { k: "Plans", v: "16×0.5s" }]
        },
        {
          id: "long_03",
          groups: ["Long", "Pittsburgh"],
          videoSrc: "assets/videos/worldengine/long_03.mp4",
          poster: "assets/videos/worldengine/long_03.jpg",
          thumb: "assets/videos/worldengine/long_03-tile.jpg",
          duration: 10.5,
          tag: "PITTSBURGH · 10.5s",
          idxMeta: "03 · 50.7 m · 24.1°",
          kicker: { en: "WorldEngine · Reactive IDM · Pittsburgh · 10.5 s", zh: "WorldEngine · 反应式 IDM · 匹兹堡 · 10.5 s" },
          title: { en: "Urban Turn Past Bike Station", zh: "单车站旁转向" },
          caption: {
            en: "Clears the intersection and navigates along the curb past a row of parked shared bikes (20 replans, 50.7 m, 24.1° heading change).",
            zh: "通过路口后沿街前行，平稳驶过右侧一排共享单车（连续 20 步重规划，行驶 50.7 m，航向变化 24.1°）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "50.7 m" }, { k: "Turn", v: "24.1°" }]
        },
        {
          id: "long_04",
          groups: ["Long", "Pittsburgh"],
          videoSrc: "assets/videos/worldengine/long_04.mp4",
          poster: "assets/videos/worldengine/long_04.jpg",
          thumb: "assets/videos/worldengine/long_04-tile.jpg",
          duration: 8.5,
          tag: "PITTSBURGH · 8.5s",
          idxMeta: "04 · 27.6 m · 8.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Pittsburgh · 8.5 s", zh: "WorldEngine · 反应式 IDM · 匹兹堡 · 8.5 s" },
          title: { en: "Following Van with Oncoming Traffic", zh: "跟随厢式车" },
          caption: {
            en: "Follows a white van along the double yellow line while oncoming traffic passes, modulating speed smoothly (16 replans, 27.6 m).",
            zh: "跟随白色厢式车沿双黄线右侧前行并应对对向来车，先降速后轻微提速（16 步重规划，27.6 m）。"
          },
          metrics: [{ k: "Horizon", v: "8.5 s" }, { k: "Dist", v: "27.6 m" }, { k: "Plans", v: "16×0.5s" }]
        },
        {
          id: "long_05",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_05.mp4",
          poster: "assets/videos/worldengine/long_05.jpg",
          thumb: "assets/videos/worldengine/long_05-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "05 · 26.5 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Multi-Lane Dense Traffic Flow", zh: "车流中缓行" },
          caption: {
            en: "Follows a white sedan smoothly through multi-lane traffic as vehicles pass on the left (20 replans, 26.5 m).",
            zh: "跟随白色轿车在多车道车流中慢行，车速先降后升并兼顾左侧通过车辆（20 步重规划，26.5 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "26.5 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_06",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_06.mp4",
          poster: "assets/videos/worldengine/long_06.jpg",
          thumb: "assets/videos/worldengine/long_06-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "06 · 41.6° · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Curved Creeping Under Glass Canopy", zh: "雨棚下弯道缓行" },
          caption: {
            en: "Enters beneath a large glass canopy with strong grid shadows, following the lead vehicle through a tight 41.6° curve (20 replans, 13.8 m).",
            zh: "进入大面积玻璃顶棚下方，在明显网格阴影下跟随前车完成 41.6° 缓行转弯（20 步重规划，13.8 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "13.8 m" }, { k: "Turn", v: "41.6°" }]
        },
        {
          id: "long_07",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_07.mp4",
          poster: "assets/videos/worldengine/long_07.jpg",
          thumb: "assets/videos/worldengine/long_07-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "07 · 13.4 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Smooth Braking in Multi-Lane Traffic", zh: "跟车刹停" },
          caption: {
            en: "Decelerates smoothly to a stop behind a white lead vehicle inside dense multi-lane traffic (20 replans, 13.4 m).",
            zh: "白色前车逐渐占满视野，自车在多车道车流中平稳减速直至刹停（20 步重规划，13.4 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "13.4 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_08",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_08.mp4",
          poster: "assets/videos/worldengine/long_08.jpg",
          thumb: "assets/videos/worldengine/long_08-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "08 · 13.3 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Barrier-Side Traffic Stop", zh: "隔离墙旁刹停" },
          caption: {
            en: "Tracks a white lead vehicle to a gentle stop alongside the curb barrier while left-lane traffic continues flowing (20 replans, 13.3 m).",
            zh: "跟随白色前车沿隔离墙平稳停下，左侧车道车流持续通行（20 步重规划，13.3 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "13.3 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_09",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_09.mp4",
          poster: "assets/videos/worldengine/long_09.jpg",
          thumb: "assets/videos/worldengine/long_09-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "09 · 9.0 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Queue Speed-Up & Deceleration", zh: "队列中跟车" },
          caption: {
            en: "Accelerates behind a black sedan before smoothly slowing again with the downstream queue (20 replans, 9.0 m).",
            zh: "跟随黑色前车在车流中先提速，后半段随前方车队平稳减速（20 步重规划，9.0 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "9.0 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_10",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_10.mp4",
          poster: "assets/videos/worldengine/long_10.jpg",
          thumb: "assets/videos/worldengine/long_10-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "10 · 8.9 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Guardrail-Lane Slowdown", zh: "车队中降速" },
          caption: {
            en: "Slows steadily behind a white lead vehicle along a right-side guardrail beside dense left-lane traffic (20 replans, 8.9 m).",
            zh: "右侧紧邻连续护栏、左侧车流较密，在白色前车后方平稳降速（20 步重规划，8.9 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "8.9 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_11",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_11.mp4",
          poster: "assets/videos/worldengine/long_11.jpg",
          thumb: "assets/videos/worldengine/long_11-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "11 · 8.5 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Signalized Intersection Cross-Traffic", zh: "信号灯前跟进" },
          caption: {
            en: "Follows a dark sedan briefly while cross traffic traverses a wide intersection, easing down smoothly behind the queue (20 replans, 8.5 m).",
            zh: "跟随前方深色轿车短暂前移，远处车辆横向穿过宽阔路口，接近队列后自然减速（20 步重规划，8.5 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "8.5 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "long_12",
          groups: ["Long", "Las Vegas"],
          videoSrc: "assets/videos/worldengine/long_12.mp4",
          poster: "assets/videos/worldengine/long_12.jpg",
          thumb: "assets/videos/worldengine/long_12-tile.jpg",
          duration: 10.5,
          tag: "LAS VEGAS · 10.5s",
          idxMeta: "12 · 7.6 m · 10.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Las Vegas · 10.5 s", zh: "WorldEngine · 反应式 IDM · 拉斯维加斯 · 10.5 s" },
          title: { en: "Multi-Lane Queue Braking", zh: "队列中刹停" },
          caption: {
            en: "Creeps behind a white car flanked by adjacent moving lanes and shortens the planned horizon smoothly as it stops (20 replans, 7.6 m).",
            zh: "在白色车辆后方低速移动并兼顾左右车道通行车辆，接近停车时规划长度平稳收敛（20 步重规划，7.6 m）。"
          },
          metrics: [{ k: "Horizon", v: "10.5 s" }, { k: "Dist", v: "7.6 m" }, { k: "Plans", v: "20×0.5s" }]
        },
        {
          id: "we_03",
          groups: ["Singapore"],
          videoSrc: "assets/videos/worldengine/we_03.mp4",
          poster: "assets/videos/worldengine/we_03.jpg",
          thumb: "assets/videos/worldengine/we_03-tile.jpg",
          duration: 4.5,
          tag: "SINGAPORE · 4.5s",
          idxMeta: "13 · 66.6° · 4.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Singapore · 4.5 s", zh: "WorldEngine · 反应式 IDM · 新加坡 · 4.5 s" },
          title: { en: "Island-Bypass Left Turn", zh: "草坪旁左转" },
          caption: {
            en: "Sweeps smoothly around a triangular median island into a tree-lined avenue with 3D-projected cyan planning ribbon (17.9 m, 66.6° yaw).",
            zh: "绕过三角形分隔岛平稳左转进入林荫道路，含前视 3D 青色规划带投影（行驶 17.9 m，航向 66.6°）。"
          },
          metrics: [{ k: "Horizon", v: "4.5 s" }, { k: "Dist", v: "17.9 m" }, { k: "Turn", v: "66.6°" }]
        },
        {
          id: "we_07",
          groups: ["Singapore"],
          videoSrc: "assets/videos/worldengine/we_07.mp4",
          poster: "assets/videos/worldengine/we_07.jpg",
          thumb: "assets/videos/worldengine/we_07-tile.jpg",
          duration: 4.5,
          tag: "SINGAPORE · 4.5s",
          idxMeta: "14 · 30.3° · 4.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Singapore · 4.5 s", zh: "WorldEngine · 反应式 IDM · 新加坡 · 4.5 s" },
          title: { en: "Left Turn Behind Truck", zh: "随货车左转" },
          caption: {
            en: "Enters the left-turn slip lane behind a truck while monitoring cross traffic from the right (14.5 m, 30.3° yaw).",
            zh: "跟随前方货车进入左转分支，兼顾右侧横向车流，经过让行标志后平稳提速（行驶 14.5 m，航向 30.3°）。"
          },
          metrics: [{ k: "Horizon", v: "4.5 s" }, { k: "Dist", v: "14.5 m" }, { k: "Turn", v: "30.3°" }]
        },
        {
          id: "we_01",
          groups: ["Pittsburgh"],
          videoSrc: "assets/videos/worldengine/we_01.mp4",
          poster: "assets/videos/worldengine/we_01.jpg",
          thumb: "assets/videos/worldengine/we_01-tile.jpg",
          duration: 4.5,
          tag: "PITTSBURGH · 4.5s",
          idxMeta: "15 · 78.7° · 4.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Pittsburgh · 4.5 s", zh: "WorldEngine · 反应式 IDM · 匹兹堡 · 4.5 s" },
          title: { en: "Sharp Intersection Left Turn", zh: "街口大角度左转" },
          caption: {
            en: "Turns sharply left onto a two-way street with 3D-projected cyan planning ribbon (16.0 m traveled, 78.7° yaw).",
            zh: "从路口大角度左转进入双向街道，含前视 3D 青色规划带投影（行驶 16.0 m，航向 78.7°）。"
          },
          metrics: [{ k: "Horizon", v: "4.5 s" }, { k: "Dist", v: "16.0 m" }, { k: "Turn", v: "78.7°" }]
        },
        {
          id: "we_10",
          groups: ["Boston"],
          videoSrc: "assets/videos/worldengine/we_10.mp4",
          poster: "assets/videos/worldengine/we_10.jpg",
          thumb: "assets/videos/worldengine/we_10-tile.jpg",
          duration: 4.5,
          tag: "BOSTON · 4.5s",
          idxMeta: "16 · 41.4 m · 4.5s",
          kicker: { en: "WorldEngine · Reactive IDM · Boston · 4.5 s", zh: "WorldEngine · 反应式 IDM · 波士顿 · 4.5 s" },
          title: { en: "Open Bridge High-Speed Cruise", zh: "桥面高速巡航" },
          caption: {
            en: "Maintains high-speed lane centering along white lane markings across an open urban bridge (41.4 m in 4 s).",
            zh: "桥面视野开阔，沿白色分隔线保持高速居中稳定巡航（4 秒行驶 41.4 m）。"
          },
          metrics: [{ k: "Horizon", v: "4.5 s" }, { k: "Dist", v: "41.4 m" }, { k: "Turn", v: "6.5°" }]
        }
      ]
    }
  },

  bibtex: `@misc{wei2026polarflowworldguidedreinforcementlearning,
  title         = {PolarFlow: World-Guided Reinforcement Learning via Attraction and Repulsion for One-Step Driving Policies},
  author        = {Yuhao Wei and Ze Xu and Delin Ouyang and Chen Yang and
                   Rende Cheng and Yingchen Wang and Jie Li and Gang He and
                   Zhanhua Zhang and Guofa Li},
  year          = {2026},
  eprint        = {2612.50734},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2612.50734}
}`
};
