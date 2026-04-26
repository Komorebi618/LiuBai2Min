<script setup lang="ts">
// 第 4 页 · 长夜陪伴·留白选择
// 包含：标题 / 深夜清醒指南卡（3 行 pill）/ 明早补救措施卡（3 行 pill）/ 温情结语

type ChipColor = 'lav' | 'gold'
interface Tip { color: ChipColor; icon: string; text: string }

const wakeGuides: Tip[] = [
  { color: 'lav',  icon: '/icons/water-drop.svg',  text: '补充水分，拒绝过量咖啡因导致的心慌' },
  { color: 'gold', icon: '/icons/stretch.svg',     text: '每 45 分钟站起来拉伸，改善大脑供氧' },
  { color: 'lav',  icon: '/icons/screen-warm.svg', text: '调亮屏幕暖色调，减少视觉疲劳' }
]

const morningRecovery: Tip[] = [
  { color: 'lav',  icon: '/icons/water-drop.svg', text: '早餐增加优质蛋白（鸡蛋/豆奶），唤醒代谢' },
  { color: 'gold', icon: '/icons/nav-moon.svg',   text: '午间进行 15 分钟强力午休（Power Nap）' },
  { color: 'lav',  icon: '/icons/sun.svg',        text: '增加当日户外光照，校准生物钟' }
]
</script>

<template>
  <section class="page anim-fade-in-up">
    <div class="page-inner">
      <!-- ───── 标题 ───── -->
      <header class="hero">
        <h1 class="title">如果真的要熬，那就清醒地熬。</h1>
        <p class="subtitle">我会一直陪着你，直到晨光亮起。</p>
      </header>

      <!-- ───── Card 1 · 深夜清醒指南 ───── -->
      <section class="glass-card section-card">
        <h2 class="card-title">
          深夜清醒指南<span class="card-title-tag"> (保持头脑高效)</span>
        </h2>
        <ul class="row-list">
          <li v-for="g in wakeGuides" :key="g.text" class="row-pill">
            <span class="row-accent" aria-hidden="true" />
            <span class="chip" :class="`chip-${g.color}`">
              <span class="chip-ico" :style="`--icon-url: url(${g.icon})`" />
            </span>
            <p class="row-text">{{ g.text }}</p>
          </li>
        </ul>
      </section>

      <!-- ───── Card 2 · 明早的精准补救措施 ───── -->
      <section class="glass-card section-card">
        <h2 class="card-title">明早的精准补救措施</h2>
        <ul class="row-list">
          <li v-for="g in morningRecovery" :key="g.text" class="row-pill">
            <span class="row-accent" aria-hidden="true" />
            <span class="chip" :class="`chip-${g.color}`">
              <span class="chip-ico" :style="`--icon-url: url(${g.icon})`" />
            </span>
            <p class="row-text">{{ g.text }}</p>
          </li>
        </ul>
      </section>

      <!-- ───── 温情结语 ───── -->
      <p class="closing">别担心，月亮一直都在。</p>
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

/* ───── 节段卡 ───── */
.section-card { padding: 18px 16px 16px; }
.card-title {
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 500;
  color: #e6e1e7;
  letter-spacing: 0.01em;
}
.card-title-tag {
  font-weight: 400;
  font-size: 14px;
  color: rgba(202, 196, 208, 0.55);
}

/* ───── 行 pill（带左侧薰衣草色竖条） ───── */
.row-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.row-pill {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.028);
  overflow: hidden;
}
.row-accent {
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 0;
  width: 2px;
  background: rgba(207, 188, 255, 0.6);
  border-radius: 0 2px 2px 0;
}

/* 圆形 chip + 图标（mask 染色，沿用第 3 页方案） */
.chip {
  display: inline-flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  flex-shrink: 0;
  margin-left: 4px;
}
.chip-lav  { background: rgba(207, 188, 255, 0.16); }
.chip-gold { background: rgba(255, 223, 143, 0.14); }

.chip-ico {
  display: block;
  width: 16px;
  height: 16px;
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

.row-text {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(230, 225, 231, 0.88);
  flex: 1;
  min-width: 0;
}

/* ───── 温情结语 ───── */
.closing {
  margin: 4px 0 0;
  text-align: center;
  font-size: 13px;
  color: rgba(202, 196, 208, 0.5);
  letter-spacing: 0.02em;
  font-weight: 300;
}
</style>
