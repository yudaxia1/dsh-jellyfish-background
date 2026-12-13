# 深海字符水母 · Deep-sea ASCII jellyfish

[快速安装](../../README.md#快速安装) · [English](#english) · [开发指南](../../CONTRIBUTING.md)

在 DSH Web 的侧边栏、对话区和输入框后面绘制实时字符动画。插件包为 `dsh-background-style-plugin@0.2.0`。水母 1.0 和 2.0 是同一插件里的两种画法，可以直接在 **设置 → 通用设置 → 深海字符水母** 中切换。

| 1.0 · 经典 | 2.0 · 流光 |
| --- | --- |
| ![经典水母](assets/classic.gif) | ![流光水母](assets/demo.gif) |
| 原版方格与短触手 | 弧形金带与细长触手 |

## 调整画面

从「静谧深海」「梦幻水族馆」「极简星空」挑一个起点，再按喜好调整。要复现右侧动图，请选 **水母 2.0 → 梦幻水族馆**。喜欢原来的效果，可选 **水母 1.0 → 重置参数**。

![水母形态、氛围预设和六项独立参数](assets/settings.jpg)

| 参数 / Control | 可选范围 / Range | 默认值 / Default |
| --- | ---: | ---: |
| 数量 / Count | 0–12 | 6 |
| 游速 / Speed | 0–200% | 100% |
| 亮度 / Brightness | 0–100% | 80% |
| 大小 / Size | 50–150% | 100% |
| 星点密度 / Star density | 0–100% | 60% |
| 面板透明度 / Panel transparency | 0–100% | 70% |

数量设为 0 可以只看星空。游速设为 0 可以定格画面。页面隐藏时动画暂停，系统开启「减少动态效果」时显示静态画面。透明度越高，背景越清晰。

偏好保存在浏览器的 `localStorage`，同源标签页之间同步。升级时检测到旧设置会选中 1.0，没保存过设置时默认 2.0。重置保留开关和形态。关闭背景会恢复 DSH 外观。

### 新对话里的像素鲸鱼从哪里来？

在 DSH `0.2.2-rc.5` 和 `0.3.0-rc.1` 中，单击新对话首页空白处会触发[官方像素鲸鱼动画](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-brand-official/src/client/home-whale/PixelWhale.tsx#L51-L56)。它由 DSH 单独绘制。想录制纯水母画面时，打开新对话后让页面静置即可。

水母动效的灵感来自[小红书的 ASCII 水母动效分享](https://www.xiaohongshu.com/discovery/item/6ad97ec4000000002c0263ef)。本插件使用 Canvas 独立绘制。

## English

[Install the Web plugin](../../README.md#quick-install), then open **Settings → General → Deep-sea ASCII jellyfish**. The same package includes both models. Pick **Classic 1.0** for the original cells or **Luminous 2.0 → Dream aquarium** to reproduce the right-hand preview.

Start with **Quiet ocean**, **Dream aquarium** or **Minimal stars**, then fine-tune the six controls listed above. Zero count leaves the stars. Zero speed freezes the scene. A higher panel transparency reveals more of the background.

The animation runs locally, pauses in hidden tabs and respects reduced motion. Saved legacy preferences open in Classic. A browser without saved settings starts in Luminous. Resetting controls keeps the current model and toggle. Disabling the background restores your DSH appearance.

In DSH `0.2.2-rc.5` and `0.3.0-rc.1`, clicking blank space on the new conversation page plays the [built-in pixel whale animation](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-brand-official/src/client/home-whale/PixelWhale.tsx#L51-L56). Leave the page idle to record just the jellyfish.
