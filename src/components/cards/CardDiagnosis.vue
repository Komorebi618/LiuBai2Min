<script setup lang="ts">
// 第 1 页 · 精神诊断·断电建议
import { computed } from 'vue'
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const emit = defineEmits<{ (e: 'cta'): void }>()

const env = computed(() => session.currentScenario?.env)
const state = computed(() => session.currentScenario?.state)
const quote    = computed(() => session.currentScenario?.hookQuote    ?? '')
const subtitle = computed(() => session.currentScenario?.hookSubtitle ?? '')
const ctaHint  = computed(() => session.currentScenario?.ctaHint      ?? '')

function onCta() { emit('cta') }
</script>

<template>
  <section class="page anim-fade-in-up">
    <div class="page-inner">
      <!-- 品牌 logo（毛笔字「留白 2Min」+ 底线星芒） -->
      <img
        src="/images/logo.png"
        alt="留白 2Min"
        class="brand-logo"
        draggable="false"
      />

      <!-- 标题 + 副标题 -->
      <div class="hero">
        <h1 class="title">{{ quote }}</h1>
        <p class="subtitle">{{ subtitle }}</p>
      </div>

      <!-- ENVIRONMENT 卡片 -->
      <div class="glass-card env-card">
        <div class="label-caps">Environment</div>
        <div class="env-row">
          <div class="env-item">
            <img src="/icons/location.svg" alt="" class="env-ico" draggable="false" />
            <span>{{ env?.city || '——' }}</span>
          </div>
          <span class="env-dot">·</span>
          <div class="env-item">
            <img src="/icons/cloud.svg" alt="" class="env-ico" draggable="false" />
            <span>{{ (env?.weather || '').toUpperCase() }}</span>
          </div>
          <span class="env-dot">·</span>
          <div class="env-item">
            <img src="/icons/clock.svg" alt="" class="env-ico" draggable="false" />
            <span>{{ env?.timeLabel || '--:--' }}</span>
          </div>
        </div>
      </div>

      <!-- 状态卡 -->
      <div class="glass-card status-card">
        <div class="row">
          <div class="row-left">
            <img src="/icons/clock.svg" alt="" class="row-ico" draggable="false" />
            <span class="row-label">平均视频停留时长</span>
          </div>
          <span class="row-value">{{ state?.swipeMins ?? 0 }}s</span>
        </div>
        <div class="divider" />

        <div class="row">
          <div class="row-left">
            <img src="/icons/battery.svg" alt="" class="row-ico" draggable="false" />
            <span class="row-label">手机剩余电量</span>
          </div>
          <span class="row-value">{{ state?.battery ?? 0 }}%</span>
        </div>
        <div class="divider" />

        <div class="row">
          <div class="row-left">
            <img src="/icons/warning.svg" alt="" class="row-ico" draggable="false" />
            <span class="row-label">当前状态</span>
          </div>
          <span class="row-value alert">{{ state?.moodLabel || '——' }}</span>
        </div>
        <div class="divider" />

        <div class="row">
          <div class="row-left">
            <img src="/icons/power.svg" alt="" class="row-ico" draggable="false" />
            <span class="row-label">建议模式</span>
          </div>
          <span class="row-value">{{ state?.suggestionMode || '——' }}</span>
        </div>
      </div>

      <!-- CTA + 释义 hint -->
      <div class="cta-wrap">
        <button type="button" class="cta glass-pill" @click="onCta">
          <span>让今晚留白</span>
          <img src="/icons/arrow-right.svg" alt="" class="cta-arrow" draggable="false" />
        </button>
        <p v-if="ctaHint" class="cta-hint">— {{ ctaHint }}</p>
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
  position: relative;
  min-height: 100%;
  padding: 24px 24px 48px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* —— 品牌 logo（绝对定位至右上角，不挤压标题流） —— */
.brand-logo {
  position: absolute;
  top: 8px;
  right: 20px;
  width: 64px;
  height: 64px;
  object-fit: contain;
  opacity: 0.78;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  z-index: 1;
}

/* —— 标题 —— */
.hero {
  margin-top: 8px;
  /* 给右上角 logo 预留视觉空间，避免长标题压到 logo */
  padding-right: 76px;
}
.title {
  margin: 0;
  font-family: 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB',
    'Source Han Sans CN', 'Microsoft YaHei', system-ui, sans-serif;
  font-size: 32px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: #e6e1e7;
  white-space: pre-line;
}
.subtitle {
  margin: 16px 0 0;
  font-size: 15px;
  line-height: 1.6;
  color: rgba(202, 196, 208, 0.78);
}

/* —— ENVIRONMENT 卡 —— */
.env-card {
  padding: 18px 20px;
}
.env-row {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #e6e1e7;
  font-size: 14px;
  letter-spacing: 0.04em;
}
.env-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.env-ico {
  width: 14px;
  height: 14px;
  opacity: 0.85;
}
.env-dot {
  color: rgba(202, 196, 208, 0.4);
  font-size: 12px;
}

/* —— 状态卡 —— */
.status-card {
  padding: 4px 20px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  min-height: 28px;
}
.row-left {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.row-ico {
  width: 16px;
  height: 16px;
  opacity: 0.85;
}
.row-label {
  font-size: 15px;
  color: rgba(230, 225, 231, 0.92);
}
.row-value {
  font-size: 15px;
  font-weight: 500;
  color: #e6e1e7;
  font-feature-settings: 'tnum';
}
.row-value.alert {
  color: #ffb4ab;
}
.divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.06);
}

/* —— CTA —— */
.cta-wrap {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}
.cta {
  align-self: stretch;
  height: 56px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #e6e1e7;
  font-size: 16px;
  letter-spacing: 0.04em;
  cursor: pointer;
}
.cta-arrow {
  width: 14px;
  height: 14px;
  opacity: 0.85;
}
/* CTA 左下方释义：解释什么叫"留白" */
.cta-hint {
  margin: 0 0 0 6px;
  align-self: flex-start;
  font-size: 12px;
  font-weight: 300;
  letter-spacing: 0.02em;
  color: rgba(202, 196, 208, 0.55);
}
</style>
