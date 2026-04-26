<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useSessionStore } from '@/stores/session'
import { useScenarioPicker } from '@/composables/useScenarioPicker'

import TopBar from '@/components/shared/TopBar.vue'
import BottomNav from '@/components/shared/BottomNav.vue'
import CardDiagnosis from '@/components/cards/CardDiagnosis.vue'
import CardEmpathy   from '@/components/cards/CardEmpathy.vue'
import CardRecovery  from '@/components/cards/CardRecovery.vue'
import CardCompanion from '@/components/cards/CardCompanion.vue'

const session = useSessionStore()
const { pick } = useScenarioPicker()

const swiperEl = ref<HTMLElement | null>(null)

onMounted(() => {
  // 1) 选定场景数据包
  session.setScenario(pick())

  // 2) Swiper 自定义元素事件需要原生 addEventListener（不能用 @ 绑）
  swiperEl.value?.addEventListener('swiperslidechange', (e) => {
    const idx = (e as CustomEvent).detail?.[0]?.activeIndex ?? 0
    session.setPage(Math.min(3, Math.max(0, idx)) as 0 | 1 | 2 | 3)
  })
})

function go(idx: 0 | 1 | 2 | 3) {
  // @ts-expect-error swiper element exposes .swiper
  swiperEl.value?.swiper?.slideTo(idx)
}

function onCta() {
  session.markEntered()
  // TODO: DimOverlay 渐入 + 雨声淡入（后续接 AmbientPlayer）
  go(1)
}
</script>

<template>
  <div class="app-shell">
    <div class="bg-image" aria-hidden="true" />
    <div class="bg-veil"  aria-hidden="true" />

    <TopBar class="top-bar" />

    <div class="swiper-host">
      <swiper-container
        ref="swiperEl"
        class="swiper-el"
        slides-per-view="1"
        speed="500"
        resistance-ratio="0.65"
      >
        <swiper-slide><CardDiagnosis @cta="onCta" /></swiper-slide>
        <swiper-slide><CardEmpathy /></swiper-slide>
        <swiper-slide><CardRecovery /></swiper-slide>
        <swiper-slide><CardCompanion /></swiper-slide>
      </swiper-container>
    </div>

    <BottomNav class="bottom-nav" @navigate="go" />
  </div>
</template>

<style scoped>
.app-shell {
  position: relative;
  width: 100%;
  height: 100dvh;
  min-height: 100dvh;
  overflow: hidden;
}

/* —— 背景图层 —— */
.bg-image {
  position: fixed; inset: 0; z-index: 0;
  background: #141317 url('/images/background.png') center/cover no-repeat;
}
.bg-veil {
  position: fixed; inset: 0; z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(20, 19, 23, 0.55) 0%,
    rgba(20, 19, 23, 0.78) 60%,
    rgba(20, 19, 23, 0.92) 100%
  );
  pointer-events: none;
}

/* —— 顶栏 / 底栏 用绝对定位贴边，避免 swiper-container 撑高 —— */
.top-bar {
  position: absolute; top: 0; left: 0; right: 0;
  z-index: 10;
}
.bottom-nav {
  position: absolute; bottom: 0; left: 0; right: 0;
  z-index: 10;
}

/* —— Swiper 主体：填满中间，给 swiper-container 一个明确的容器 —— */
.swiper-host {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
  /* 用 padding 错开顶/底栏（含 safe-area） */
  padding-top: calc(env(safe-area-inset-top) + 56px);
  padding-bottom: calc(env(safe-area-inset-bottom) + 72px);
  box-sizing: border-box;
}
.swiper-el {
  display: block;
  width: 100%;
  height: 100%;
}
swiper-slide {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
