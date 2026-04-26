# 图标资源

## 通用约定

- **格式：** SVG（线性、light weight、rounded 风格 — 见 DESIGN.md §Shapes）
- **viewBox：** 24×24（推荐统一）
- **stroke：** `currentColor`，宽度 1.5px（让 CSS `color` 控制图标颜色）
- **fill：** 一律 `none`（除特殊情况）
- **导出方式：** Figma 选中图标 → Export → SVG → 取消勾选 `Include "id" attribute`
- **引用方式：** `<img src="/icons/clock.svg" />` 或在 Vue 组件里用 `<img>`，需要染色时改成内联 SVG

> 如果你的 SVG 用了 `fill="#xxx"` 写死颜色，记得在文本编辑器里手动改成 `currentColor`，否则深色主题切换会失效。

---

## 第 1 页（精神诊断）需要的图标

| 文件名 | 出现位置 | 形象 |
|---|---|---|
| `location.svg` | ENVIRONMENT 行 — XI'AN 前 | 📍 定位针（线性） |
| `cloud.svg` | ENVIRONMENT 行 — CLOUDY 前 | ☁️ 云朵（线性） |
| `clock.svg` | ENVIRONMENT 行 — 01:40 前 + 状态卡"已持续滑动"前 | 🕐 圆形时钟（线性） |
| `battery.svg` | 状态卡 — "手机剩余电量"前 | 🔋 电池（线性、横置） |
| `warning.svg` | 状态卡 — "当前状态"前 | ⚠️ 三角警告 |
| `power.svg` | 状态卡 — "建议模式"前 | ⏻ 电源开关 |
| `arrow-right.svg` | "让今晚留白" 按钮内 | → 细箭头 |

## 底部 Tab 导航（4 项）

| 文件名 | 对应卡片 | 形象 |
|---|---|---|
| `nav-moon.svg` | 第 1 页 · 精神诊断 | 🌙 月亮（线性） |
| `nav-edit.svg` | 第 2 页 · 同类互助 | ✏️ 笔/便签（图中激活态有光晕） |
| `nav-leaf.svg` | 第 3 页 · 专业修复 | 🌿 叶子 |
| `nav-person.svg` | 第 4 页 · 长夜陪伴 | 👤 人形轮廓 |

> ⚠️ Figma 截图里激活态的"光晕"不需要做进 SVG；那是 CSS 实现，激活时给 `<button>` 加一层 `radial-gradient` 即可。

## 后续页面（先占位、需要时再补）

第 2、3、4 页的图标我等你交付对应 Figma 截图后再更新本清单。
文件名	用途	形象提示
bed.svg	「环境准备」行左侧	单人床
headphones.svg	「听觉屏蔽」行左侧	头戴耳机
phone-off.svg	「电子脱离」行左侧	手机带斜杠 / 关闭
wind.svg	「呼吸校准」卡片头	风/气流的波浪线（你设计稿里呈金黄色）
---

## 检查清单（提交前自查）

- [ ] 所有文件都用 **小写 + 连字符** 命名（`arrow-right.svg`，不是 `arrowRight.svg`）
- [ ] 所有 SVG 的 `stroke="currentColor"`，无写死颜色
- [ ] 文件大小 < 5KB / 个
- [ ] 命名严格匹配上面表格中的字段
