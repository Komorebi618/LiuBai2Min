import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Scenario } from '@/types/scenario'

export type AmbientTrack = 'rain' | 'campfire' | 'cicada' | 'tide' | null

export const useSessionStore = defineStore('session', () => {
  // 当前命中的场景数据包（由 useScenarioPicker 写入）
  const currentScenario = ref<Scenario | null>(null)

  // Swiper 当前页索引：0=诊断 1=共鸣 2=修复 3=陪伴
  const pageIdx = ref<0 | 1 | 2 | 3>(0)

  // DimOverlay 透明度 0~1，"让今晚留白"按钮触发后渐入
  const dimLevel = ref(0)

  // 当前白噪音音轨；null = 静音
  const currentTrack = ref<AmbientTrack>(null)

  // 用户是否已首次交互（用于解锁 iOS Safari 音频自动播放策略）
  const entered = ref(false)

  function setScenario(s: Scenario) { currentScenario.value = s }
  function setPage(i: 0 | 1 | 2 | 3) { pageIdx.value = i }
  function setDim(v: number) { dimLevel.value = Math.max(0, Math.min(1, v)) }
  function setTrack(t: AmbientTrack) { currentTrack.value = t }
  function markEntered() { entered.value = true }

  return {
    currentScenario,
    pageIdx,
    dimLevel,
    currentTrack,
    entered,
    setScenario,
    setPage,
    setDim,
    setTrack,
    markEntered
  }
})
