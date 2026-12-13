# DSH 像素主题 · 深海字符水母

[快速安装](#快速安装) · [水母设置](#水母设置) · [开发指南](CONTRIBUTING.md) · [English](README.md#english)

让字符水母在整个 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 窗口里游动。侧边栏、对话和输入框依然可以照常使用。下图是 **水母 2.0 · 流光** 搭配 **梦幻水族馆** 的实录。

![DSH 新对话中的流光水母 / Luminous jellyfish in a new DSH conversation](plugins/jellyfish/assets/demo.gif)

[1.0 经典动图](plugins/jellyfish/assets/classic.gif) · [2.0 高清截图](plugins/jellyfish/assets/screenshot.jpg) · [设置界面](plugins/jellyfish/assets/settings.jpg)

## 快速安装

在 macOS、Linux 或 Windows 的任意目录运行这一行即可安装或升级 Web 插件，无需克隆仓库。

```sh
dsh plugin --profile web add https://raw.githubusercontent.com/yudaxia1/dsh-jellyfish-background/main/dist/dsh-background-style-plugin-0.2.0.tgz
```

**先停止原来的 Web 进程，再运行 `dsh web`。** 安装与启动请使用同一个 `dsh` 可执行文件和同一个 `DSH_HOME`。

- 插件包 `0.2.0` 支持 DSH `0.2.1-rc.2`、`0.2.1-rc.3`、`0.2.2-rc.5`、`0.3.0-rc.1`。可用 `dsh --version` 核对。
- 如果提示找不到 pnpm，请先确认 `pnpm --version` 可用。通过 npm 安装 DSH 的用户可用 `npm install -g pnpm` 补装。

<details>
<summary>也可以从 DSH 的「发现」页安装</summary>

在 **插件 → 实验性插件** 启用 **自定义插件索引**。打开 **发现 → 添加索引源**，粘贴下面的地址，找到「深海字符水母」并安装。DSH 所在机器需要能运行 Git 并访问 GitHub。

```text
https://raw.githubusercontent.com/yudaxia1/dsh-jellyfish-background/main/index.json
```

这是本项目维护的第三方索引。通过索引安装时，pnpm 可能会下载包含演示动图的完整 GitHub 归档。如果下载超时，请使用上方的[快速安装](#快速安装)命令，它只下载约 15 KB 的插件包。

</details>

<details>
<summary>Desktop 与卸载说明</summary>

本次验证覆盖 Web。若使用 Desktop，先启动一次以初始化配置，再完全退出。用应用附带的 `dsh` 运行安装命令，把 `--profile web` 换为 `--profile desktop`，然后重新打开应用。Desktop 尚未实测。

暂时关闭背景可以直接使用设置开关。如需卸载 Web 插件，运行 `dsh plugin --profile web remove dsh-background-style-plugin` 后重启 Web。

</details>

## 水母设置

打开 **设置 → 通用设置 → 深海字符水母**。同一个插件内可随时切换两种形态，无需重复安装。

| 水母形态 | 画面特点 | 预览 |
| --- | --- | --- |
| **1.0 · 经典** | 保留原版字符方格、伞体和触手的画法 | [查看经典版](plugins/jellyfish/assets/screenshot.png) |
| **2.0 · 流光** | 弧形金色光带随伞体明暗起伏，细长触手向后飘动 | [查看流光版](plugins/jellyfish/assets/screenshot.jpg) |

新安装默认使用 2.0。当前浏览器保留了旧版设置时，升级会沿用 1.0，保留开关和数量，并把原来的动效强度换算成游速与亮度。没有保存过设置的老用户也会看到 2.0，可手动切回经典。

- **静谧深海**有 4 只慢游的水母，**梦幻水族馆**有 9 只更亮的水母，**极简星空**只保留星点。切换预设会开启背景，保留选中的形态。
- 水母数量可调至 **0–12 只**，默认 6 只。还可以分别调节游速、亮度、大小、星点密度和面板透明度。点「重置参数」会保留形态和开关。
- 设游速为 0 或开启系统「减少动态效果」可显示静态画面。切到后台时动画暂停，关闭背景会恢复原先选择的 DSH 外观。

动画由本地 Canvas 实时绘制，无需下载图像或视频。偏好保存在当前浏览器，自动同步到同源标签页。

[插件说明与参数](plugins/jellyfish/README.md) · [添加其他像素主题](CONTRIBUTING.md) · [MIT 许可证](LICENSE)
