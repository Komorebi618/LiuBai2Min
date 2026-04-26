// 场景数据包：贯穿四张卡片的单一事实源（详见 architecture.md §4.1）

export type ScenarioId = 'exam' | 'grad' | 'breakup' | 'workOverload' | 'default'

export interface Scenario {
  id: ScenarioId
  matchHours: number[]              // 命中的小时段，例如 [23, 0, 1, 2]
  env: {
    city: string                    // "西安"
    weather: string                 // "阴 · 7°C" 或 "Cloudy"
    timeLabel: string               // "01:40"
  }
  state: {
    swipeMins: number               // 已持续滑动分钟数
    battery: number                 // 0-100
    moodLabel: string               // "精神过载"
    suggestionMode: string          // "温和断电"
  }
  hookQuote: string                 // 第 1 页主标题（设问句，直击当下心境）
  hookSubtitle: string              // 第 1 页副标题（共情确认 + 轻安抚）
  ctaHint: string                   // 第 1 页 CTA「让今晚留白」下方的"留白"释义
  treeholeRefs: number[]            // 第 2 页评论池索引
  sleepTip: string                  // 第 3 页助眠建议
  companionTips: string[]           // 第 4 页低刺激陪伴 tips
}

export interface EnvSnapshot {
  city: string
  weather: string
  tempC: number
  hour: number
}

export interface MoodScore {
  score: number                     // 0-100
  label: 'overstim' | 'tired' | 'anxious' | 'sad' | 'neutral'
}

export interface SwipeEvent {
  ts: number
  velocity: number
  pageIdx: number
  dwellMs: number
}
