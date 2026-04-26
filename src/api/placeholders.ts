// 真实接口占位（PRD §P2）。所有调用方目前拿到 mock 数据，未来替换内部实现即可。
import type { Scenario, EnvSnapshot, MoodScore, SwipeEvent } from '@/types/scenario'

/**
 * TODO: LLM 文案生成
 * 替换方式：
 *   POST /api/ai/greeting
 *   body: { scenarioId, env, state }
 *   resp: { text: string }
 */
export async function aiGenerateGreeting(scenario: Scenario): Promise<string> {
  return scenario.hookQuote
}

/**
 * TODO: 天气 + 定位
 * 替换方式：调用 OpenWeatherMap / 高德 / 心知天气
 *   - 在 .env 配置 VITE_WEATHER_KEY
 *   - 通过 navigator.geolocation 获取经纬度
 */
export async function fetchEnvSnapshot(): Promise<EnvSnapshot> {
  const now = new Date()
  return {
    city: '西安',
    weather: '阴',
    tempC: 22,
    hour: now.getHours()
  }
}

/**
 * TODO: 情绪分析
 * 入参：用户在四张卡片间的滑动事件序列
 * 出参：MoodScore
 * 替换方式：上传到后端做时序模型推理；或直接前端 LSTM tflite
 */
export async function analyzeMoodSignal(_events: SwipeEvent[]): Promise<MoodScore> {
  return { score: 42, label: 'overstim' }
}
