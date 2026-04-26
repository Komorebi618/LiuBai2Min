<script setup lang="ts">
// 第 3 页 · 专业修复·回血指南
// 包含：标题区 / 深夜自愈指南卡（3 行带图标条目） / 4-7-8 呼吸校准卡（可点击启停） / 急救通道入口

import { onUnmounted, ref } from 'vue'

const guides = [
  { label: '环境准备', body: '灯光调至 20%，室温保持在 18-20°C。', icon: '/icons/bed.svg' },
  { label: '听觉屏蔽', body: '开启低频褐噪音或保持绝对安静。',     icon: '/icons/headphones.svg' },
  { label: '电子脱离', body: '将电子设备屏幕朝下放置在另一个房间。', icon: '/icons/phone-off.svg' }
]

// 4-7-8 三段：每个 phase 同时控制对应圆点 + 同一行进度条
const phases = [
  { label: '吸气', seconds: 4, color: 'lav'  },
  { label: '屏息', seconds: 7, color: 'gold' },
  { label: '呼气', seconds: 8, color: 'lav'  }
] as const

// 三个圆点在 dot-track 内的水平百分比
const dotPositions = [22, 50, 78] as const

// —— 呼吸状态机 ——
//   isRunning=false / phaseIdx=-1 → 静止
//   isRunning=true  / phaseIdx∈0..2 → 当前进行的阶段
//   phaseProgress: 0..1，由 rAF 按真实时间推进
const isRunning = ref(false)
const phaseIdx = ref<-1 | 0 | 1 | 2>(-1)
const phaseProgress = ref(0)

let rafId: number | null = null
let phaseStartTs = 0

function tick(now: number) {
  if (!isRunning.value || phaseIdx.value < 0) return
  const phase = phases[phaseIdx.value]
  const elapsed = (now - phaseStartTs) / 1000
  const p = Math.min(elapsed / phase.seconds, 1)
  phaseProgress.value = p

  if (p >= 1) {
    // 阶段结束：进入下一阶段；末段走完后回到 0（一并清零所有进度条）
    const next = ((phaseIdx.value + 1) % phases.length) as 0 | 1 | 2
    phaseIdx.value = next
    phaseStartTs = now
    phaseProgress.value = 0
  }

  rafId = requestAnimationFrame(tick)
}

function startBreathing() {
  isRunning.value = true
  phaseIdx.value = 0
  phaseProgress.value = 0
  phaseStartTs = performance.now()
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(tick)
}

function stopBreathing() {
  isRunning.value = false
  phaseIdx.value = -1
  phaseProgress.value = 0
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
}

function toggleBreathing() {
  if (isRunning.value) stopBreathing()
  else startBreathing()
}

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})

// —— 派生视觉值 ——
function isActive(i: number): boolean {
  return isRunning.value && i === phaseIdx.value
}

// 进度条宽度：当前阶段按 progress 增长；已完成阶段保持 100%；未到的阶段为 0
// 末段走完时 phaseIdx wrap 回 0，前两条自动归零，对应"一起回到原状"
function barWidth(i: number): number {
  if (!isRunning.value) return 0
  if (i < phaseIdx.value) return 100
  if (i === phaseIdx.value) return phaseProgress.value * 100
  return 0
}

// 圆点缩放：吸气 1→1.6（扩张），屏息 1.5（保持），呼气 1.6→1（收缩）
function dotScale(i: number): number {
  if (!isActive(i)) return 1
  const p = phaseProgress.value
  if (i === 0) return 1 + p * 0.6
  if (i === 1) return 1.5
  return 1.6 - p * 0.6
}

function dotOpacity(i: number): number {
  if (!isRunning.value) return 0.7
  if (i === phaseIdx.value) return 1
  return 0.32
}

function onRescue() {
  // TODO: 弹出心理咨询热线 / 校园资源（PRD §第三页·急救通道）
}
</script>

<template>
  <section class="page anim-fade-in-up">
    <div class="page-inner">
      <!-- ───── 标题区 ───── -->
      <header class="hero">
        <h1 class="title">先把呼吸找回来。</h1>
        <p class="subtitle">今晚不用解决所有事，先让身体知道：可以慢下来了。</p>
      </header>

      <!-- ───── Card 1 · 深夜自愈指南 ───── -->
      <section class="glass-card guide-card">
        <header class="card-head">
          <span class="chip chip-lav">
            <span class="chip-ico" style="--icon-url: url(/icons/nav-leaf.svg)" />
          </span>
          <h2 class="card-title">深夜自愈指南</h2>
        </header>

        <ul class="guide-list">
          <li v-for="g in guides" :key="g.label">
            <span class="row-ico" :style="`--icon-url: url(${g.icon})`" />
            <div class="row-text">
              <p class="row-label">{{ g.label }}</p>
              <p class="row-body">{{ g.body }}</p>
            </div>
          </li>
        </ul>
      </section>

      <!-- ───── Card 2 · 呼吸校准 ───── -->
      <section class="glass-card breath-card">
        <header class="card-head">
          <span class="chip chip-gold">
            <span class="chip-ico" style="--icon-url: url(/icons/wind.svg)" />
          </span>
          <h2 class="card-title">呼吸校准</h2>
          <span class="badge-478">4-7-8 呼吸法</span>
        </header>

        <!-- 圆点轨道：点击启停 4-7-8 呼吸循环 -->
        <div
          class="dot-track"
          :class="{ 'is-running': isRunning }"
          role="button"
          :tabindex="0"
          :aria-label="isRunning ? '停止呼吸校准' : '开始呼吸校准'"
          :aria-pressed="isRunning"
          @click="toggleBreathing"
          @keydown.enter.prevent="toggleBreathing"
          @keydown.space.prevent="toggleBreathing"
        >
          <span class="track-line" aria-hidden="true" />
          <span
            v-for="(p, i) in phases"
            :key="p.label"
            class="dot"
            :class="[`dot-${p.color}`, { 'is-active': isActive(i) }]"
            :style="{
              left: dotPositions[i] + '%',
              transform: `translate(-50%, -50%) scale(${dotScale(i)})`,
              opacity: dotOpacity(i)
            }"
            aria-hidden="true"
          />
        </div>

        <!-- 三段进度条：与圆点同源，依次跑 4s / 7s / 8s -->
        <ul class="phase-list">
          <li
            v-for="(p, i) in phases"
            :key="p.label"
            :class="{ 'is-active': isActive(i) }"
          >
            <div class="phase-head">
              <span class="phase-label">{{ p.label }}</span>
              <span class="phase-value">{{ p.seconds }}s</span>
            </div>
            <div class="phase-bar">
              <div
                class="phase-fill"
                :class="`fill-${p.color}`"
                :style="{ width: barWidth(i) + '%' }"
              />
            </div>
          </li>
        </ul>
      </section>

      <!-- ───── 急救通道 ───── -->
      <div class="rescue">
        <p class="rescue-q">需要更多支持？</p>
        <button class="rescue-link" type="button" @click="onRescue">
          查看校园心理资源与深夜自助建议
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
.page-inner {
  min-height: 100%;
  padding: 20px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

/* ───── Hero ───── */
.hero { margin-top: 4px; }
.title {
  margin: 0;
  font-family: 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB',
    'Source Han Sans CN', 'Microsoft YaHei', system-ui, sans-serif;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: #e6e1e7;
}
.subtitle {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(202, 196, 208, 0.7);
}

/* ───── 玻璃卡通用 ───── */
.glass-card { padding: 18px 20px; }

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.card-title {
  margin: 0;
  font-size: 17px;
  font-weight: 500;
  color: #e6e1e7;
  flex: 1;
  letter-spacing: 0.01em;
}

/* 圆形 chip + 图标（薰衣草 / 金色） */
.chip {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  flex-shrink: 0;
}
.chip-lav  { background: rgba(207, 188, 255, 0.16); }
.chip-gold { background: rgba(255, 223, 143, 0.14); }

.chip-ico {
  display: block;
  width: 18px;
  height: 18px;
  -webkit-mask-image: var(--icon-url);
          mask-image: var(--icon-url);
  -webkit-mask-position: center;
          mask-position: center;
  -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
  -webkit-mask-size: contain;
          mask-size: contain;
}
.chip-lav  .chip-ico { background-color: #cfbcff; }
.chip-gold .chip-ico { background-color: #ffdf8f; }

/* ───── Card 1 · 自愈指南 ───── */
.guide-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.guide-list li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.row-ico {
  display: block;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  flex-shrink: 0;
  background-color: rgba(202, 196, 208, 0.78);
  -webkit-mask-image: var(--icon-url);
          mask-image: var(--icon-url);
  -webkit-mask-position: center;
          mask-position: center;
  -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
  -webkit-mask-size: contain;
          mask-size: contain;
}
.row-text { flex: 1; min-width: 0; }
.row-label {
  margin: 0;
  font-size: 15px;
  color: rgba(230, 225, 231, 0.95);
}
.row-body {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.55;
  color: rgba(202, 196, 208, 0.6);
}

/* ───── Card 2 · 呼吸校准 ───── */
.badge-478 {
  font-size: 11px;
  letter-spacing: 0.04em;
  color: rgba(230, 225, 231, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.10);
  padding: 4px 10px;
  border-radius: 9999px;
  white-space: nowrap;
  flex-shrink: 0;
}

/* 圆点轨道：点击启停的可交互按钮 */
.dot-track {
  position: relative;
  height: 64px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.18);
  margin-bottom: 18px;
  overflow: hidden;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 250ms ease;
  user-select: none;
}
.dot-track:active {
  background: rgba(0, 0, 0, 0.26);
}
.dot-track:focus-visible {
  outline: 1px solid rgba(207, 188, 255, 0.5);
  outline-offset: 2px;
}
.dot-track.is-running {
  background: rgba(207, 188, 255, 0.06);
}

.track-line {
  position: absolute;
  top: 50%;
  left: 16%;
  right: 16%;
  height: 1px;
  background: rgba(255, 255, 255, 0.10);
}

.dot {
  position: absolute;
  top: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  /* 非激活态：返回 idle 时平滑回缩；激活态由 inline transform / rAF 驱动，不用 transition */
  transition: transform 350ms ease, opacity 250ms ease, box-shadow 250ms ease;
  will-change: transform, opacity;
}
.dot.is-active {
  transition: opacity 250ms ease, box-shadow 250ms ease;
}
.dot-lav  {
  background: #cfbcff;
  box-shadow: 0 0 12px rgba(207, 188, 255, 0.55);
}
.dot-gold {
  background: #e7c365;
  box-shadow: 0 0 12px rgba(231, 195, 101, 0.55);
}
.dot.is-active.dot-lav  { box-shadow: 0 0 18px rgba(207, 188, 255, 0.85); }
.dot.is-active.dot-gold { box-shadow: 0 0 18px rgba(231, 195, 101, 0.85); }

/* idle 提示：中央圆点缓慢呼吸，暗示"轻触可启动" */
.dot-track:not(.is-running) .dot:nth-child(3) {
  animation: dot-idle-hint 4s ease-in-out infinite;
}
@keyframes dot-idle-hint {
  0%, 100% { transform: translate(-50%, -50%) scale(1);    opacity: 0.85; }
  50%      { transform: translate(-50%, -50%) scale(1.3);  opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .dot-track:not(.is-running) .dot:nth-child(3) { animation: none; }
}

/* 三段进度 */
.phase-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.phase-list li {
  transition: opacity 250ms ease;
}
.phase-list li.is-active .phase-label {
  color: #e6e1e7;
  font-weight: 500;
}
.phase-list li.is-active .phase-value {
  color: #e6e1e7;
}
.phase-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 14px;
}
.phase-label {
  color: rgba(230, 225, 231, 0.85);
  transition: color 250ms ease, font-weight 250ms ease;
}
.phase-value {
  color: rgba(230, 225, 231, 0.95);
  font-feature-settings: 'tnum';
  transition: color 250ms ease;
}
.phase-bar {
  margin-top: 8px;
  height: 4px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 9999px;
  overflow: hidden;
}
.phase-fill {
  height: 100%;
  border-radius: 9999px;
  /* 由 rAF 每帧推进 width，不再用 CSS transition（会拖尾） */
}
.fill-lav  { background: linear-gradient(90deg, rgba(207, 188, 255, 0.25), #cfbcff); }
.fill-gold { background: linear-gradient(90deg, rgba(231, 195, 101, 0.25), #e7c365); }

/* ───── 急救通道 ───── */
.rescue {
  margin-top: 4px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.rescue-q {
  margin: 0;
  font-size: 13px;
  color: rgba(202, 196, 208, 0.7);
}
.rescue-link {
  background: transparent;
  border: 0;
  font-size: 12px;
  color: rgba(230, 225, 231, 0.65);
  border-bottom: 1px dashed rgba(255, 255, 255, 0.20);
  padding: 0 0 2px;
  margin: 0;
  cursor: pointer;
  align-self: center;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease;
}
.rescue-link:active { color: #e6e1e7; }
</style>
