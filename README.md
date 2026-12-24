# YYC3-Game-Online — YYC3-Game-Online

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Game-Online/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Game-Online/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-80%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

印尼语游戏充值商店（Top-up Store）高保真原型：首页、游戏目录、游戏详情与结账四页流程，内置 Mobile Legends / Free Fire / PUBG Mobile / Valorant / Genshin Impact / Roblox 六款游戏的钻石/UC/VP 等充值套餐模拟下单。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **四页充值流程**：`beranda`（首页）→ `katalog`（目录）→ `detail`（游戏详情）→ `checkout`（结账），URL hash 同步导航
- **六款游戏数据**：Mobile Legends、Free Fire、PUBG Mobile、Valorant、Genshin Impact、Roblox，含厂商、分类（Mobile / PC / Voucher）、货币单位与四档充值套餐
- **印尼盾定价**：`rupiah()` 按 id-ID 本地化格式渲染 Rp 价格，套餐价格按 1/2/4/7 倍率计算
- **结账表单**：玩家 ID、区服（zone）、套餐选择、支付方式（默认 QRIS）与收据（receipt）展示
- **目录搜索与分类**：关键词搜索 + `Semua Game / Mobile / PC / Voucher` 分类过滤
- **零依赖自绘图标**：pad / sword / flame / target / wallet 等 SVG path 表驱动图标与 HeroArt 插画

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["main.tsx"] --> B["App.tsx<br/>Page 状态机"]
    B --> C["games 数据表<br/>六款游戏 + 套餐"]
    B --> D["Icon / HeroArt<br/>SVG 资产"]
    B --> E["四页视图<br/>beranda → checkout"]
```

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 `#root` |
| `src/App.tsx` | 单文件原型：Page 状态机、games 数据、GameTile 卡片、结账表单、收据页 |
| `src/index.css` | Tailwind CSS 4 全局样式与设计令牌 |
| `tests/smoke.test.ts` | 基线冒烟测试：入口挂载点与包名校验 |

## Security / Privacy

- 纯前端静态原型：无后端、无真实支付、无网络上传，所有充值流程均为界面模拟
- 玩家 ID / 区服等输入仅存在于浏览器内存
- 见 [SECURITY.md](SECURITY.md) 了解安全政策

## Documentation

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-game-online/README.md) · [架构说明](./docs/yyc3-game-online/yyc3-game-online-架构说明.md) · [快速开始与构建测试](./docs/yyc3-game-online/yyc3-game-online-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-game-online/yyc3-game-online-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| Document | Description |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

## 中文

# YYC3-Game-Online

印尼语游戏充值商店高保真原型（YYC³ Family 成员）：以 React 19 + Vite 8 + Tailwind CSS 4 构建的移动端商城原型，完整模拟游戏点数充值的选择与结账旅程。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **四页流程**：Beranda（首页轮播与热门游戏）→ Katalog（可搜索/分类的游戏目录）→ Detail Game（玩家 ID / 区服 / 套餐选择）→ Checkout（支付方式与收据）
- **六款游戏数据表**：Mobile Legends（Moonton）、Free Fire（Garena）、PUBG Mobile、Valorant（Riot Games）、Genshin Impact（HoYoverse）、Roblox（Voucher 类），各含四档充值套餐与 TERLARIS / POPULER 推荐标签
- **印尼盾计价**：`rupiah()` 以 id-ID 本地化输出 Rp 金额；`packPrice()` 按 1/2/4/7 倍率生成套餐价
- **支付模拟**：QRIS 等支付方式选择与订单收据展示
- **设计系统**：accent 紫色主按钮、panel 卡片、input 样式常量与自绘 SVG 图标表

## 快速开始

```bash
pnpm install        # 安装依赖
pnpm run dev        # 本地开发服务器
pnpm exec tsc --noEmit  # 类型检查
pnpm run test       # Vitest 冒烟测试
pnpm run build      # 生产构建
```

## 架构

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 index.html 的 `#root` |
| `src/App.tsx` | 原型核心：Page 状态机、games 数据、四页视图 |
| `src/index.css` | Tailwind CSS 4 全局样式 |
| `tests/smoke.test.ts` | 基线冒烟测试 |

## 安全与隐私

- 纯前端静态原型，无后端服务、无真实支付、无账号体系
- 所有输入数据仅存在于浏览器内存，不上传、不追踪
- 安全问题请遵循 [SECURITY.md](SECURITY.md) 私下报告，勿公开提 issue

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

<a id="english"></a>

## English

# YYC3-Game-Online

High-fidelity Indonesian-language game top-up store prototype (YYC³ Family member): a mobile storefront prototype built with React 19 + Vite 8 + Tailwind CSS 4, simulating the full game-currency top-up journey.

## Features

- **Four-page flow**: beranda (home) → katalog (catalog) → detail (game detail) → checkout, with URL-hash navigation
- **Six games**: Mobile Legends, Free Fire, PUBG Mobile, Valorant, Genshin Impact and Roblox, each with studio, category (Mobile / PC / Voucher), currency and four top-up packs
- **Rupiah pricing**: `rupiah()` renders Rp amounts in id-ID locale; `packPrice()` computes pack prices at 1/2/4/7 multipliers
- **Checkout form**: player ID, zone, pack selection, payment method (QRIS default) and receipt display
- **Catalog search & filters**: keyword search plus `Semua Game / Mobile / PC / Voucher` category filter
- **Hand-drawn SVG assets**: pad / sword / flame / target / wallet path-table icons and HeroArt illustration

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

| Module | Responsibility |
| --- | --- |
| `src/main.tsx` | React entry, mounts to `#root` in index.html |
| `src/App.tsx` | Prototype core: Page state machine, games data, four page views |
| `src/index.css` | Tailwind CSS 4 global styles |
| `tests/smoke.test.ts` | Baseline smoke test |

## Security / Privacy

- Static front-end prototype: no backend, no real payments, no network uploads
- All inputs live in browser memory only
- Follow [SECURITY.md](SECURITY.md) to report issues privately

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
