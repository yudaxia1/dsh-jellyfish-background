# 开发像素主题 · Contributing

这个仓库使用 npm workspaces。每个插件都有独立的包名、源码、测试、说明和版本。水母 1.0 与 2.0 共享设置和渲染生命周期，作为同一插件的可选形态维护。

| 路径 | 用途 |
| --- | --- |
| [plugins/jellyfish](plugins/jellyfish) | 水母插件、两种形态、设置、测试与预览 |
| [scripts](scripts) | 所有主题共用的构建、打包和索引脚本 |
| `dist/<slug>/` | DSH 自定义索引安装的可运行包 |
| `dist/<包名>-<版本>.tgz` | 命令行在线安装包，保留已经公开的版本 |
| `index.json` | 自定义索引，指向每个版本对应的 Git 提交 |

## 本地开发

使用 Node.js 22.19+（22.x）或 24+、npm 和 pnpm。根目录执行 `npm test` 可直接运行所有插件的单元测试。只测水母可使用 `npm test --workspace dsh-background-style-plugin`。

水母当前使用官方 DSH `dsh-v0.2.1-rc.3` 的客户端构建工具作为兼容基线。在本仓库根目录准备一个相邻的专用构建目录。

```sh
git clone --depth 1 --branch dsh-v0.2.1-rc.3 https://github.com/deepseek-ai/deepseek-harness.git ../deepseek-harness
npm run build -- jellyfish ../deepseek-harness --stage
```

在 **DSH 源码根目录** 安装依赖并编译 Host。首次准备或更换 DSH 基线时执行。

```sh
cd ../deepseek-harness
pnpm install --no-frozen-lockfile
node --max-old-space-size=4096 ./node_modules/typescript/bin/tsc -b tsconfig.host.json
pnpm exec tsdown --config-loader native --env.DSH_BUILD_FACE host
```

回到 **本仓库根目录**，执行测试、类型检查、客户端构建和打包。

```sh
npm test
npm run build -- jellyfish ../deepseek-harness
```

脚本将 `plugins/<slug>/` 中的源码和配置复制到 DSH 的 `packages/client/<包名>/`，仅在该目录合并 `dsh-workspace.json` 的开发依赖。该目录由脚本管理，每次构建都会替换其中的 `src/`。请在本仓库修改代码。脚本拒绝覆盖没有匹配标记的目录。最终安装包只包含清单、许可、Cordis 补丁和两个 JS 入口。

## 新增独立插件

1. 在 `plugins/<slug>/` 下建立目录，可参考 [jellyfish](plugins/jellyfish)。使用独立的 npm 包名、Cordis 补丁 ID、主题 ID、样式选择器、翻译命名空间和浏览器存储键。
2. 在 `package.json` 中填写版本、DSH 入口、仓库子目录与已验证的 `engines.dsh`。在 `dsh-workspace.json` 中声明编译所需的工作区依赖。
3. 添加 `tests/*.test.ts`、中英文 README、双语 `market.json` 以及不超过 32 KiB 的 `assets/icon.svg`。同一个分类或标签 ID 使用一致的中英文名称。
4. 用新目录名替换上方的 `jellyfish`，运行暂存、依赖安装和构建。用临时 `DSH_HOME` 安装新包，检查启动、开关、设置保存、主题恢复和浏览器控制台。只把已核实的 DSH 版本写入兼容范围。

## 发布索引

先提交源码、说明、预览、`dist/<slug>/` 和带版本的 `.tgz`。再用这次提交的完整 SHA 生成索引。生成器从 Git 快照读取元数据，保留历史版本，拒绝以相同版本号替换已发布的构建。

```sh
node scripts/market-index.mjs "$(git rev-parse HEAD)" > index.json
git add index.json
git commit -m "Update the DSH theme index"
```

使用 UTF-8 输出（Windows 推荐 PowerShell 7）。推送两次提交后，在全新 Web 配置下分别验证 [README](README.md) 的安装命令和索引解析出的安装地址。公开安装链接继续使用原仓库地址。

## English

Each `plugins/<slug>` workspace owns its package version, tests, UI, storage and market metadata. Use the build commands above with a dedicated DSH checkout. Run the first and third blocks in this repository and the second in the DSH checkout. Only edit source under `plugins/`. The generated source directory in the DSH checkout is replaced on every build.

To add a theme, choose independent package, patch, theme, locale and storage IDs. Provide bilingual metadata, an SVG icon, tests and a README. Test every supported DSH version with a fresh profile. Commit the distribution before generating the index from that commit’s full SHA. Commit the index separately and verify both install routes. Keep existing package URLs and published versions intact.
