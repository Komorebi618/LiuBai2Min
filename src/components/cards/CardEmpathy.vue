<script setup lang="ts">
// 第 2 页 · 同类互助·情绪出口
// 包含：共鸣计数 + 共振涟漪 / 分隔小标题 / 3 条紧凑评论卡

import { computed, onMounted, onUnmounted, ref } from 'vue'

// 共鸣计数器（PRD §P1 互动计数器）
// 70% 概率 +1~3，30% 概率 -1，整体缓慢上扬，营造"实时"感
const count = ref(12456)
let timer: number | undefined

onMounted(() => {
  timer = window.setInterval(() => {
    const delta = Math.random() < 0.3 ? -1 : Math.floor(Math.random() * 3) + 1
    count.value += delta
  }, 3500)
})
onUnmounted(() => { if (timer) window.clearInterval(timer) })

const countLabel = computed(() => count.value.toLocaleString('en-US'))

// 评论池（深夜树洞，PRD §第 2 页）
// comment-3.png 暂无 → onerror 兜底为渐变方块
const comments = [
  {
    text: '刚才在阳台站了两分钟，风是凉的，心是静的。',
    nick: '阳台听风',
    img: '/images/comment-1.png'
  },
  {
    text: '别熬了，明天早上的包子很好吃。',
    nick: '明天的包子',
    img: '/images/comment-2.png'
  },
  {
    text: '今晚的月亮真的不错，拍下来明天分享给朋友。',
    nick: '月亮收藏家',
    img: '/images/comment-3.png'
  }
]

function onImgError(e: Event) {
  ;(e.target as HTMLImageElement).style.display = 'none'
}

// 涟漪过后的"伴随点"：散落在涟漪舞台中、大小不一的发光点
// 视觉故事：涟漪从你而起，触达其他正在静默的同类 → 他们以光点形式浮现
// 位置避开正中心（涟漪核心区），尺寸与延迟错开，整体呈低频呼吸
const companionDots = [
  { x: 16, y: 24, size: 5,   delay: 0.6, duration: 4.6 },
  { x: 80, y: 18, size: 6,   delay: 1.2, duration: 5.2 },
  { x: 30, y: 74, size: 4,   delay: 2.0, duration: 4.4 },
  { x: 88, y: 60, size: 8,   delay: 2.6, duration: 5.4 },
  { x: 8,  y: 56, size: 5,   delay: 3.4, duration: 4.8 },
  { x: 70, y: 36, size: 3.5, delay: 1.6, duration: 4.0 },
  { x: 92, y: 84, size: 5.5, delay: 4.0, duration: 5.0 },
  { x: 22, y: 88, size: 7,   delay: 0.2, duration: 5.6 },
  { x: 60, y: 12, size: 4,   delay: 3.0, duration: 4.6 },
  { x: 38, y: 84, size: 5,   delay: 1.8, duration: 5.2 },
  { x: 74, y: 76, size: 3.5, delay: 4.4, duration: 4.4 },
  { x: 12, y: 72, size: 6.5, delay: 2.4, duration: 5.0 }
]
</script>

<template>
  <section class="page anim-fade-in-up">
    <div class="page-inner">
      <!-- ───── 标题 ───── -->
      <header class="hero">
        <h1 class="title">与你在一起</h1>
      </header>

      <!-- ───── 共鸣指标卡 ───── -->
      <section class="glass-card resonance">
        <p class="resonance-label">有多少人正在一起留白</p>
        <h1 class="resonance-count">
          {{ countLabel }}<span class="resonance-unit"> 位同类</span>
        </h1>
        <p class="resonance-hint">AI 正在聚合这个夜晚的安静时刻</p>

        <!-- 共振涟漪：单核心 + 3 圈错峰扩散 + 涟漪过后浮现的同伴光点 -->
        <div class="ripple-stage" aria-hidden="true">
          <span class="ripple-core" />
          <span class="ripple-ring" />
          <span class="ripple-ring" />
          <span class="ripple-ring" />
          <span
            v-for="(d, i) in companionDots"
            :key="i"
            class="companion-dot"
            :style="{
              left: d.x + '%',
              top: d.y + '%',
              width: d.size + 'px',
              height: d.size + 'px',
              animationDelay: d.delay + 's',
              animationDuration: d.duration + 's'
            }"
          />
        </div>
      </section>

      <!-- ───── 分隔小标题 ───── -->
      <h2 class="section-title">今晚，不止你一个人醒着</h2>

      <!-- ───── 评论列表 ───── -->
      <ul class="comment-list">
        <li v-for="c in comments" :key="c.img" class="comment">
          <div class="comment-body">
            <p class="comment-text">{{ c.text }}</p>
            <span class="comment-nick">@{{ c.nick }}</span>
          </div>
          <div class="comment-img" aria-hidden="true">
            <img :src="c.img" alt="" loading="lazy" @error="onImgError" />
          </div>
        </li>
      </ul>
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
  padding: 18px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

/* ───── 页标题 ───── */
.hero {
  margin-top: 4px;
}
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

/* ───── 共鸣指标卡 ───── */
.resonance {
  padding: 22px 22px 18px;
  position: relative;
  overflow: hidden;
}
.resonance-label {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: rgba(202, 196, 208, 0.65);
}
.resonance-count {
  margin: 10px 0 0;
  font-family: 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB',
    'Source Han Sans CN', 'Microsoft YaHei', system-ui, sans-serif;
  font-size: 32px;
  font-weight: 800;
  line-height: 1.18;
  color: #e6e1e7;
  letter-spacing: -0.02em;
  font-feature-settings: 'tnum';
  font-variant-numeric: tabular-nums;
}
.resonance-unit {
  font-size: 22px;
  font-weight: 600;
  color: rgba(230, 225, 231, 0.88);
  letter-spacing: -0.01em;
}
.resonance-hint {
  margin: 8px 0 0;
  font-size: 13px;
  color: rgba(202, 196, 208, 0.6);
}

/* ───── 共振涟漪舞台 ───── */
.ripple-stage {
  position: relative;
  height: 140px;
  margin: 14px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ripple-core,
.ripple-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.ripple-core {
  background: radial-gradient(
    closest-side,
    rgba(207, 188, 255, 0.85) 0%,
    rgba(207, 188, 255, 0.25) 60%,
    rgba(207, 188, 255, 0) 100%
  );
  box-shadow: 0 0 24px rgba(207, 188, 255, 0.45);
  animation: core-breath 5.4s ease-in-out infinite;
}
.ripple-ring {
  border: 1.5px solid rgba(207, 188, 255, 0.55);
  background: transparent;
  animation: ripple 5.4s cubic-bezier(0.18, 0.78, 0.36, 1) infinite;
  opacity: 0;
}
.ripple-ring:nth-child(2) { animation-delay: 0s; }
.ripple-ring:nth-child(3) { animation-delay: 1.8s; }
.ripple-ring:nth-child(4) { animation-delay: 3.6s; }

@keyframes ripple {
  0%   { transform: translate(-50%, -50%) scale(1);   opacity: 0.7; border-width: 1.5px; }
  60%  { opacity: 0.18; }
  100% { transform: translate(-50%, -50%) scale(7);   opacity: 0;   border-width: 0.5px; }
}
@keyframes core-breath {
  0%, 100% { transform: translate(-50%, -50%) scale(1);    opacity: 0.9; }
  50%      { transform: translate(-50%, -50%) scale(1.18); opacity: 1; }
}

/* ───── 涟漪过后的同伴光点 ───── */
.companion-dot {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(0.5);
  background: radial-gradient(
    closest-side,
    rgba(207, 188, 255, 0.95) 0%,
    rgba(207, 188, 255, 0.4)  55%,
    rgba(207, 188, 255, 0)    100%
  );
  box-shadow: 0 0 8px rgba(207, 188, 255, 0.5);
  opacity: 0;
  animation-name: companion-twinkle;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
}
@keyframes companion-twinkle {
  0%   { opacity: 0;    transform: translate(-50%, -50%) scale(0.5); }
  35%  { opacity: 0.85; transform: translate(-50%, -50%) scale(1);   }
  65%  { opacity: 0.55; transform: translate(-50%, -50%) scale(0.9); }
  100% { opacity: 0;    transform: translate(-50%, -50%) scale(0.5); }
}

@media (prefers-reduced-motion: reduce) {
  .ripple-ring   { animation: none; opacity: 0.25; }
  .ripple-core   { animation: none; }
  .companion-dot { animation: none; opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
}

/* ───── 分隔小标题 ───── */
.section-title {
  margin: 4px 0 -4px;
  text-align: center;
  font-size: 16px;
  font-weight: 300;
  color: rgba(230, 225, 231, 0.88);
  letter-spacing: 0.02em;
}

/* ───── 评论卡片 ───── */
.comment-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.comment {
  display: flex;
  align-items: stretch;
  gap: 14px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 14px;
}
.comment-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}
.comment-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: rgba(230, 225, 231, 0.88);
}
.comment-nick {
  align-self: flex-start;
  font-size: 11.5px;
  font-weight: 300;
  letter-spacing: 0.02em;
  color: rgba(207, 188, 255, 0.55);
}
.comment-img {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  flex-shrink: 0;
  overflow: hidden;
  /* 图片加载失败时的兜底渐变（comment-3 暂用） */
  background: linear-gradient(
    135deg,
    rgba(207, 188, 255, 0.22) 0%,
    rgba(255, 223, 143, 0.14) 100%
  );
}
.comment-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
