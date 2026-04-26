# 背景图片

## 提交清单

| 文件名 | 用途 | 规格建议 |
|---|---|---|
| `background.png` | 全局背景图（四张卡片共用） | 竖屏 9:16，建议 1242×2208 或更高；< 500KB |

代码中通过 `url('/images/background.png')` 引用（见 `src/App.vue` 的 `.bg-image`）。

> 如果你后续需要每页一张不同背景，按 `background-1.png` ~ `background-4.png` 命名，并告诉我，我会改成按 `pageIdx` 切图。
