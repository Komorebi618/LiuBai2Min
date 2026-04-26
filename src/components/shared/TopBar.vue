<script setup lang="ts">
// 顶部状态栏：品牌字 + 实时温度时间
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const now = ref(new Date())
let timer: number | undefined

function tick() { now.value = new Date() }

onMounted(() => {
  tick()
  timer = window.setInterval(tick, 30 * 1000)
})
onUnmounted(() => { if (timer) window.clearInterval(timer) })

const timeLabel = computed(() => {
  const d = now.value
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
})

// 温度 / 城市来自当前场景，演示前可手动调整 default.json
const tempLabel = computed(() => {
  const w = session.currentScenario?.env.weather
  // 简单 mock：默认温度 22°C；可在 default.json 里扩字段
  return `22°C · ${timeLabel.value}`
})
</script>

<template>
  <header class="top-bar env-bar">
    <div class="bar-inner">
      <div class="brand">
        <span class="brand-main">留白</span>
        <span class="brand-sub">2MIN</span>
      </div>
      <div class="meta">{{ tempLabel }}</div>
    </div>
    <div class="hairline" />
  </header>
</template>

<style scoped>
.top-bar {
  position: relative;
  padding-top: env(safe-area-inset-top);
}
.bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
}
.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: #e6e1e7;
}
.brand-main {
  font-size: 17px;
  font-weight: 400;
  letter-spacing: 0.04em;
}
.brand-sub {
  font-size: 13px;
  font-style: italic;
  font-weight: 400;
  color: rgba(230, 225, 231, 0.85);
  letter-spacing: 0.08em;
}
.meta {
  font-size: 13px;
  color: rgba(230, 225, 231, 0.85);
  letter-spacing: 0.04em;
  font-feature-settings: 'tnum';
}
.hairline {
  height: 1px;
  margin: 0 24px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.10) 12%,
    rgba(255, 255, 255, 0.10) 88%,
    rgba(255, 255, 255, 0) 100%
  );
}
</style>
