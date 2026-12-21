# 邹世敏 · 个人网站

静态个人作品集，无构建步骤，可直接部署到 GitHub Pages。

## 页面

- `index.html`：首页
- `work/chishui.html`：《赤水王子》
- `work/service-fair.html`：服贸会企业专场直播
- `work/ai-content.html`：企业 AI 内容矩阵调研
- `work/bacao.html`：嘉兴船文化馆线上展厅
- `work/douyin.html`：短视频自媒体经历

## 本地预览

在当前目录打开终端：

```bash
python -m http.server 8000
```

然后访问 `http://127.0.0.1:8000/`。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库，建议仓库名为 `personal-website`。
2. 把本文件夹里的**全部内容**上传到仓库根目录，确保 `index.html` 在根目录。
3. 打开仓库 `Settings` → `Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. 分支选择 `main`，目录选择 `/ (root)`，保存。
6. 部署完成后访问：
   - 仓库名为 `personal-website`：`https://<你的用户名>.github.io/personal-website/`
   - 仓库名为 `<你的用户名>.github.io`：`https://<你的用户名>.github.io/`

如果使用 GitHub 网页上传，直接拖入本文件夹内的文件和子目录即可；`assets`、`work` 不要拆开。

## 目录

- `index.html`：首页
- `work/`：项目内页
- `assets/css/`：样式
- `assets/js/`：交互、图集查看、生活照轮播
- `assets/img/`：照片、项目图、证书、封面
- `assets/media/`：项目视频与拍摄花絮
- `assets/docs/`：策划案、剧本及可编辑原件
- `assets/pdf/`：调研 PDF

## 说明

- 本目录是当前最终版本的发布副本，已经移除本地编辑入口和本地编辑服务。
- 页面没有构建依赖；不要为了部署再运行旧版 `build_personal_site.py`，它会覆盖当前手工修改过的 HTML。
- 页面中的项目视频、文档和图片都使用相对路径，因此部署在仓库子路径下也能正常访问。
