<script setup lang="ts">
// 底部 4 项 Tab：moon / edit / leaf / person，对应四张卡片
// 用 CSS mask-image 把 SVG 当遮罩，颜色由 CSS background-color 驱动
import { computed } from 'vue'
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()

const emit = defineEmits<{ (e: 'navigate', idx: 0 | 1 | 2 | 3): void }>()

const items = [
  { idx: 0 as const, icon: '/icons/nav-moon.svg',   label: '诊断' },
  { idx: 1 as const, icon: '/icons/nav-edit.svg',   label: '共鸣' },
  { idx: 2 as const, icon: '/icons/nav-leaf.svg',   label: '修复' },
  { idx: 3 as const, icon: '/icons/nav-person.svg', label: '陪伴' }
]

const activeIdx = computed(() => session.pageIdx)
</script>

<template>
  <nav class="bottom-nav env-bar" aria-label="主导航">
    <ul class="row">
      <li v-for="it in items" :key="it.idx">
        <button
          class="tab"
          :class="{ active: activeIdx === it.idx }"
          @click="emit('navigate', it.idx)"
          :aria-label="it.label"
          :aria-current="activeIdx === it.idx ? 'page' : undefined"
        >
          <span class="halo" aria-hidden="true" />
          <span
            class="icon"
            aria-hidden="true"
            :style="{
              '--icon-url': `url(${it.icon})`,
              maskImage: `var(--icon-url)`,
              WebkitMaskImage: `var(--icon-url)`
            }"
          />
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: relative;
  padding-bottom: env(safe-area-inset-bottom);
}
.row {
  display: flex;
  justify-content: space-around;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 14px 24px 14px;
}
.tab {
  position: relative;
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.icon {
  display: block;
  width: 24px;
  height: 24px;
  background-color: rgba(202, 196, 208, 0.55);  /* 非激活：统一柔灰 */
  -webkit-mask-position: center;
          mask-position: center;
  -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
  -webkit-mask-size: contain;
          mask-size: contain;
  transition: background-color 280ms ease, transform 280ms ease;
  pointer-events: none;
}
.tab.active .icon {
  background-color: #e8ddff;                    /* 激活：薰衣草 primary */
  transform: scale(1.05);
}

.halo {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background: radial-gradient(
    closest-side,
    rgba(207, 188, 255, 0.32) 0%,
    rgba(207, 188, 255, 0.10) 55%,
    rgba(207, 188, 255, 0) 78%
  );
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 320ms ease, transform 320ms ease;
  pointer-events: none;
}
.tab.active .halo {
  opacity: 1;
  transform: scale(1);
}
</style>
