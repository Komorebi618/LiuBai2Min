# 留白2Min — 架构文档

> 配套文件：[requirements.md](requirements.md)
> 文档目的：本文是「留白2Min」黑客松 MVP 的工程纲领，回答"用什么技术、如何分层、目录怎么组织、四页卡片如何拆分、AI 接口如何预留"。后续所有实现任务都应能在本文档中找到对应位置。

---

## 1. 项目概览

### 1.1 一句话定位
一个让深夜过载的大学生在 **2 分钟内主动从信息流脱离** 的极简移动端 H5 卡片应用——四页 Swiper 卡片，深色克制基调，伴随白噪音与呼吸引导。

### 1.2 核心约束
| 维度 | 约束 |
|---|---|
| 周期 | 黑客松级别（短周期、可演示优先） |
| 平台 | **移动端 H5**，扫码即开，游园会演示场景 |
| AI | **不接真实 LLM**，仅做接口占位 + 视觉欺骗 |
| 网络 | 演示环境网络可能不稳，**全部资源本地化** |
| 体验 | "克制反差" — 深色极简 vs 抖音绚烂；本地确定性 vs 伪 AI 流式感 |

### 1.3 设计哲学
> **"克制反差是钩子，确定性是骨架，伪 AI 是装饰。"**

- **钩子层（视觉）**：深色背景 + 单色光圈 + 极简排版，与短视频信息流形成强对比，第一秒就抓住注意力。
- **骨架层（逻辑）**：所有 4 页内容由一个 `Scenario` 数据包驱动，按系统时间从 3-5 套预置场景中确定性挑选——不靠 AI 也保证演示稳定。
- **装饰层（伪 AI）**：打字机动效、计数器跳动、热力图脉冲——给游客"系统在感知我"的暗示。

---

## 2. 技术栈决策表

| 关注点 | 选型 | 理由 |
|---|---|---|
| 框架 | **Vue 3** + `<script setup>` + TypeScript | 组合式 API + SFC 适合卡片状态管理；TS 让 `Scenario` schema 受约束 |
| 构建 | **Vite** | 启动秒级、HMR 顺滑、移动端调试快 |
| 滑动 | **Swiper.js**（`swiper/element` Web Components 形式） | PRD 直接点名；Web Components 模式无 Vue 适配层版本风险 |
| 样式 | **Tailwind CSS** + 少量原生 CSS / SCSS | Tailwind 快速搭页；呼吸光圈、扫描线等 keyframes 动效手写更可控 |
| 状态 | **Pinia** | 黑客松规模够用，跨卡片共享 `currentScenario` / `currentPageIdx` / `dimLevel` / `currentTrack` |
| 路由 | **不引入** | 单页 Swiper 切换即所有"路由"，避免过度工程 |
| 音频 | 原生 `<audio>` 起步，必要时升级 `Howler.js` | 雨声/篝火/蝉鸣多轨 cross-fade 时 Howler 更稳 |
| 字体/图标 | 系统字体 + iconify SVG | 减少首屏体积，深色主题下 SVG 描边动画更精致 |
| 部署 | 静态托管（Vercel / GitHub Pages / 本机内网） | 演示用二维码扫入即可 |

---

## 3. 目录结构

```
demo1/
├── architecture.md              # 本文档
├── requirements.md              # PRD
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── public/
│   ├── audio/
│   │   ├── rain.mp3
│   │   ├── campfire.mp3
│   │   ├── cicada.mp3
│   │   └── tide.mp3             # 第 3 页呼吸法配套潮汐
│   ├── icons/                   # 全量 SVG 图标（mask-image 染色方案）
│   │   ├── nav-*.svg            # 底栏 4 枚
│   │   ├── bed / headphones / phone-off / wind.svg   # 第 3 页
│   │   ├── water-drop / stretch / screen-warm / sun.svg  # 第 4 页
│   │   └── ...                  # location / cloud / clock / battery / warning / power 等
│   └── images/
│       ├── background.png       # 全局背景图（深色山水）
│       ├── logo.png             # 品牌毛笔字 logo（第 1 页右上角装饰）
│       └── comment-1/2/3.png    # 第 2 页树洞评论头像
└── src/
    ├── main.ts
    ├── App.vue                  # 根容器：Swiper + 全局 DimOverlay + AmbientPlayer
    │
    ├── styles/
    │   ├── tailwind.css         # @tailwind base/components/utilities
    │   └── animations.scss      # 呼吸光圈、扫描线、打字机、脉冲点
    │
    ├── components/
    │   ├── cards/               # 四张主卡片，一一对应 PRD 四页
    │   │   ├── CardDiagnosis.vue       # 第 1 页 · 精神诊断·断电建议
    │   │   ├── CardEmpathy.vue         # 第 2 页 · 同类互助·情绪出口
    │   │   ├── CardRecovery.vue        # 第 3 页 · 专业修复·回血指南
    │   │   └── CardCompanion.vue       # 第 4 页 · 长夜陪伴·留白选择
    │   │
    │   ├── shared/              # 跨卡片复用的功能性组件
    │   │   ├── BreathingCircle.vue     # 4-7-8 呼吸校准器（CSS keyframes 缩放）
    │   │   ├── HeatmapDots.vue         # 共振涟漪
    │   │   ├── TypewriterText.vue      # 伪 AI 打字机动效
    │   │   ├── DimOverlay.vue          # 全局亮度降低遮罩
    │   │   ├── AmbientPlayer.vue       # 白噪音播放与多轨 cross-fade
    │   │   └── LiveCounter.vue         # "1,245 人正一起断电"抖动计数器
    │   │
    │   └── ui/                  # 纯展示原子单元
    │       ├── MetricCell.vue          # 时间/气温/建议/回血度通用指标格
    │       ├── BreathingHalo.vue       # 第 1 页中央呼吸光圈（纯视觉）
    │       └── EmergencyEntry.vue      # 第 3 页底部"需要专业帮助？"图标
    │
    ├── composables/             # 可组合逻辑
    │   ├── useScenarioPicker.ts        # 情境感知：按系统时间挑数据包
    │   ├── useAmbientAudio.ts          # 白噪音淡入淡出 / cross-fade
    │   ├── useFakeAICounter.ts         # 计数器随时间 ±1~3 抖动
    │   └── useReducedMotion.ts         # prefers-reduced-motion 检测
    │
    ├── stores/
    │   └── session.ts                  # Pinia: scenario / pageIdx / dim / track
    │
    ├── data/                    # 全部本地静态数据
    │   ├── scenarios/
    │   │   ├── exam.json               # 期末考试焦虑
    │   │   ├── grad.json               # 读研/保研焦虑
    │   │   ├── breakup.json            # 失恋 emo
    │   │   ├── workOverload.json       # 论文/项目 ddl
    │   │   └── default.json            # 兜底
    │   ├── treeholeQuotes.json         # 深夜树洞评论池
    │   └── tips.json                   # 助眠建议 + 熬夜补救
    │
    ├── api/
    │   └── placeholders.ts             # AI / 天气 / 定位 / 情绪分析的 TODO 占位
    │
    └── types/
        └── scenario.d.ts               # Scenario / EnvSnapshot / MoodScore 类型
```

---

## 4. 核心模块设计

### 4.1 数据包 Schema（驱动整个 App 的单一事实源）

```ts
// src/types/scenario.d.ts
export interface Scenario {
  id: 'exam' | 'grad' | 'breakup' | 'workOverload' | 'default'
  matchHours: number[]          // 命中的小时段，例如 [23, 0, 1, 2]
  env: {
    city: string                // "西安"
    weather: string             // "阴 · 7°C"
    timeLabel: string           // 由当前时间动态生成或预置
  }
  state: {
    swipeMins: number           // "已持续滑动 45Min"
    battery: number             // 25
  }
  hookQuote: string             // 第 1 页主标题（设问句，直击当下心境）
  hookSubtitle: string          // 第 1 页副标题（共情确认 + 轻安抚）
  ctaHint: string               // 第 1 页 CTA「让今晚留白」下方的"留白"释义
  treeholeRefs: number[]        // 第 2 页：treeholeQuotes.json 索引
  sleepTip: string              // 第 3 页：今晚助眠建议
  companionTips: string[]       // 第 4 页：熬夜应对 + 补救
}
```

> **设计要点：** 一个 `Scenario` 实例对象贯穿四张卡片，确保整次体验"语义一致"——第 1 页提到失恋，第 4 页就不会跳出考试相关文案。

### 4.2 情境感知模拟器 `composables/useScenarioPicker.ts`

```ts
/**
 * 情境感知：按系统时间从预置数据包挑选场景
 * TODO: 后续替换为 LLM 调用：POST /api/ai/diagnose
 *       入参 = { hour, weather, batteryLevel, swipeMins }
 *       出参 = Scenario
 */
export function useScenarioPicker(): {
  currentScenario: Ref<Scenario>
  reroll: () => void           // 演示用，手动切换场景
}
```

**逻辑：**
1. 读取 `new Date().getHours()`
2. 从 `scenarios/*.json` 中筛选 `matchHours` 命中当前小时的场景
3. 命中多个时按权重随机一个；命中 0 个时 fallback 到 `default.json`
4. 暴露 `reroll()` 给演示用——评委想看其它场景时按一下

### 4.3 Swiper 容器与跨页联动（`App.vue`）

```html
<swiper-container :speed="600" direction="horizontal">
  <swiper-slide><CardDiagnosis /></swiper-slide>
  <swiper-slide><CardEmpathy /></swiper-slide>
  <swiper-slide><CardRecovery /></swiper-slide>
  <swiper-slide><CardCompanion /></swiper-slide>
</swiper-container>
<DimOverlay />
<AmbientPlayer />
```

**Pinia `session` store 字段：**
- `currentScenario: Scenario`
- `pageIdx: 0 | 1 | 2 | 3`
- `dimLevel: 0..1`（当前遮罩透明度）
- `currentTrack: 'rain' | 'campfire' | 'cicada' | 'tide' | null`
- `entered: boolean`（用户是否已点过"让今晚留白"，用于 iOS 音频解锁）

**Swiper 监听 `slidechange` → 写 `pageIdx` → 各组件订阅做差异化反应。**

### 4.4 视觉欺骗层（让"无 AI"看起来像"有 AI"）

| 组件 | 作用 | 实现要点 |
|---|---|---|
| `TypewriterText` | 切页时短暂显示"AI 正根据气温生成方案…" 800ms 后替换为真实文案 | `setInterval` 逐字、CSS 闪烁光标 |
| `LiveCounter` | "12,456 位同类一起留白" | 初值 + 每 3-5s 增减 1~3，整体单调上扬 |
| 共振涟漪 + 同伴光点 | 中央核心 + 3 圈错峰扩散；涟漪过后浮现大小不一的发光点（"其他人也在一起留白"） | 单核心 5.4s 呼吸 / 3 圈 cubic-bezier 扩散 / 12 颗点静态坐标 + 错峰 twinkle |
| `BreathingHalo` | 第 1 页中央光圈 | 单色径向渐变 + 8s 缩放呼吸循环 |

---

## 5. 关键交互时序

```
首屏加载
  ├─ useScenarioPicker() → 选中 Scenario 写入 store
  ├─ TypewriterText "AI 正在感知你的精神电量…" 800ms
  └─ 第 1 页渲染：金句 + 指标格 + 中央呼吸光圈

用户点击"让今晚留白"或右滑
  ├─ session.entered = true（解锁 iOS 音频策略）
  ├─ DimOverlay opacity 0 → 0.5（500ms ease-in）
  ├─ AmbientPlayer.play('rain')，volume 0 → 0.6（淡入 1500ms）
  └─ Swiper.next() → 进入第 2 页

进入第 2 页
  ├─ 共振涟漪 + 同伴光点循环
  └─ LiveCounter 开始抖动

进入第 3 页（默认静止：dot-track 中央圆点缓慢呼吸暗示可点）
  └─ 用户点击 dot-track
       ├─ 状态机：phaseIdx 0 → 1 → 2 → wrap → 0…，由 requestAnimationFrame 按真实时间推进
       ├─ 圆点：激活点按 phase 形变（4s 吸气 1→1.6 / 7s 屏息 1.5 / 8s 呼气 1.6→1）
       ├─ 进度条：当前 phase 0→100% 同步生长；末段走完 wrap 时三条一起归零，开启下一轮
       └─ 再次点击 → 立即停止并复位（取消 rAF）

进入第 4 页
  └─ 显示陪伴 tips + 温情结语
```

---

## 6. 移动端 & 性能

| 项 | 策略 |
|---|---|
| 视口 | `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">` |
| 触摸 | 禁用双击缩放、长按选择；Swiper 接管手势 |
| 首屏 JS | 控制在 **< 150KB gzip**，Tailwind 走 JIT，按需 tree-shake Swiper 模块 |
| 音频 | 每个 `< 200KB`，`preload="metadata"`，第一次播放走用户手势触发 |
| 动画降级 | `useReducedMotion()` 命中时关闭呼吸缩放 / 脉冲 / 打字机 |
| 字体 | 系统字体栈，避免下载；正文 `Inter / system-ui / PingFang SC`；**页标题（h1.title / 第 2 页 resonance-count）走 Heavy Title 栈：`PingFang SC, HarmonyOS Sans SC, Hiragino Sans GB, Source Han Sans CN, Microsoft YaHei, system-ui` + `font-weight: 800` + `letter-spacing: -0.02em`，对齐黑体短视频信息流的视觉重量** |
| 图片 | 全量 SVG，无栅格图 |

---

## 7. AI / 真实数据预留接口（P2，仅占位）

集中在 `src/api/placeholders.ts`，**所有调用点目前返回 mock，注释中写清替换方式**。

```ts
// src/api/placeholders.ts

/** TODO: LLM 文案生成
 *  POST /api/ai/greeting  body: { scenarioId, env }
 *  resp: { text: string }
 */
export async function aiGenerateGreeting(ctx: ScenarioCtx): Promise<string> {
  return ctx.scenario.hookQuote  // 现阶段直接回 mock
}

/** TODO: 天气 + 定位
 *  GET https://api.openweathermap.org/...
 *  接入时在 .env 里维护 VITE_WEATHER_KEY
 */
export async function fetchEnvSnapshot(): Promise<EnvSnapshot> {
  return MOCK_ENV
}

/** TODO: 情绪分析
 *  入参：滑动事件序列（速度、停留时长）
 *  出参：MoodScore 0-100 + 标签
 */
export async function analyzeMoodSignal(events: SwipeEvent[]): Promise<MoodScore> {
  return { score: 42, label: 'overstim' }
}
```

> **替换原则：** 调用方代码不变，只把 placeholder 内部从 `return mock` 改为真实 fetch。Schema 必须先固定。

---

## 8. 开发与运行

### 8.1 初始化
```bash
npm create vite@latest demo1 -- --template vue-ts
cd demo1
npm i swiper pinia
npm i -D tailwindcss postcss autoprefixer sass
npx tailwindcss init -p
```

### 8.2 开发
```bash
npm run dev -- --host        # 开局域网访问
# 终端会输出 http://192.168.x.x:5173 → 用手机扫该 URL 的二维码
```

### 8.3 构建 & 部署
```bash
npm run build                # 产物 dist/，纯静态
# 选项 A: vercel --prod
# 选项 B: 推到 GitHub Pages
# 选项 C: 本机起 http-server 通过路由器内网分享
```

---

## 9. 风险与权衡

| 风险 | 影响 | 缓解 |
|---|---|---|
| **iOS Safari 音频自动播放限制** | 雨声无法在首屏自动响 | 必须在用户首次触摸（"让今晚留白"按钮）时再 `play()`；store 里 `entered` 字段做开关 |
| **游园会户外强光下深色失真** | 评委看不清文字 | 预留隐藏的"展会模式"切换，整体亮度 +10~15%；通过 URL 参数 `?demo=1` 触发 |
| **Swiper Vue 适配版本** | 升级踩坑 | 直接用官方 `swiper/element` Web Components，不依赖 `swiper/vue` |
| **演示时网络抽风** | 资源加载慢/失败 | 全部资源本地化（音频放 `public/audio/`，地图 SVG 内联），不依赖 CDN |
| **场景命中错误** | 评委体验到的场景与现场氛围不符 | `reroll()` 暴露给隐藏手势（如三指点击），可手动切换 |
| **呼吸法引导节奏不准** | 4-7-8 节拍偏差影响效果 | 用 `requestAnimationFrame` + 时间戳，不用 `setInterval` |

---

## 10. 与 PRD 的映射检查

| PRD 项 | 实现位置 |
|---|---|
| 第 1 页：精神诊断·断电建议 | `components/cards/CardDiagnosis.vue` + `MetricCell` + `BreathingHalo` |
| 第 2 页：同类互助·情绪出口 | `CardEmpathy.vue`（标题「与你在一起」+ 共鸣计数 + 共振涟漪 + 同伴光点 + 树洞评论列表，每条带昵称） |
| 第 3 页：专业修复·回血指南 | `CardRecovery.vue`（自愈指南卡 + 4-7-8 呼吸校准卡：dot-track 点击启停，rAF 状态机驱动 3 圆点 × 3 进度条同步循环） + 急救通道入口 |
| 第 4 页：长夜陪伴·留白选择 | `CardCompanion.vue` + `tips.json` |
| P0 静态数据驱动 | `data/scenarios/*.json` |
| P0 滑动 + 亮度遮罩 + 雨声淡入 | Swiper + `DimOverlay` + `AmbientPlayer` + `useAmbientAudio` |
| P0 情境感知模拟器 | `composables/useScenarioPicker.ts` |
| P1 伪 AI 打字机动效 | `components/shared/TypewriterText.vue` |
| P1 多轨白噪音 | `public/audio/*.mp3` + `AmbientPlayer` 多轨切换 |
| P1 互动计数器 | `components/shared/LiveCounter.vue` + `useFakeAICounter` |
| P2 LLM / 天气 / 情绪分析占位 | `src/api/placeholders.ts` |

---

## 11. 后续可演进方向（不在 MVP 范围）

- 接入真实 LLM：替换 `placeholders.ts` 内部即可，调用方不动
- 接入真实天气 / 定位
- 增加微信小程序版本（用 Taro 复用现有 SFC，主要改 Swiper）
- 用户匿名打卡数据上报（替换 `LiveCounter` 的伪数据为真实计数）
- A/B 测试不同金句的"留白"完成率
