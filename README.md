# SHELDON — Photography Portfolio

纯静态摄影作品集网站：暖调画册浅纸骨架（`#F4F0E8`）+ 深炭暗房 3D 轨道展台（`#161412`）+ 全屏暗房投影灯箱。基于 **HTML + Tailwind CSS (CDN) + 原生 JavaScript**，零构建依赖，双击 `index.html` 即可打开浏览。

## 已配置真实联系信息
- **WhatsApp**：`+60 11-6102 1138` (`https://wa.me/601161021138?text=...`)
- **Email**：`xiaokweel@gmail.com`
- **Instagram**：`@xiao_odennn`
- **Behance**：`behance.net/xiaokweelee`

## 目录结构

```text
photograph web/
├── index.html                 # 主页面（建筑网格画册、暗房 3D 轨道、瀑布流网格、灯箱、内容管理抽屉）
├── config.js                  # 全站文字、拍摄范围、预约流程、联系方式与 14 张高清作品配置
├── README.md                  # 本说明文件
└── images/
    ├── about/
    │   └── sheldon-about.jpg  # About 区域个人照
    ├── portrait/              # 人像 (04 张 · 已高清修复)
    ├── street/                # 街景 (04 张 · 含高清修复与原图)
    ├── still-life/            # 产品与静物 (03 张 · 已高清修复)
    └── live-night/            # 夜拍与现场 (03 张 · 已高清修复)
```

## 快速修改与部署
1. 修改文字、器材、联系方式或作品列表：直接编辑 `config.js`，或在打开网页后 **连续点击页脚 `SHELDON` 5 下**（或访问 `?edit=1`）唤出隐藏的「内容管理」抽屉，修改后点击 **一键导出 config.js** 覆盖原文件。
2. 免费上线：已通过 GitHub Pages 部署于 `https://xioo-odon.github.io/sheldon-photography/`，推送更新后约 30 秒自动生效。
