// 情境感知模拟器 —— 按系统时间从预置数据包挑选场景
// TODO: 后续替换为 LLM 调用 (POST /api/ai/diagnose)
//        入参 = { hour, weather, batteryLevel, swipeMins }
//        出参 = Scenario

import type { Scenario } from '@/types/scenario'
import defaultScenario from '@/data/scenarios/default.json'

const SCENARIOS: Scenario[] = [defaultScenario as Scenario]

export function useScenarioPicker() {
  function pick(hour: number = new Date().getHours()): Scenario {
    const matched = SCENARIOS.filter((s) => s.matchHours.includes(hour))
    const pool = matched.length > 0 ? matched : SCENARIOS
    return pool[Math.floor(Math.random() * pool.length)]
  }

  return { pick }
}
