// 英語 1 上素養閱讀專用原創 SVG 圖表
export function getEnglishExamSvg(type) {
  const map = {
    "room-map": `
      <svg viewBox="0 0 360 120" style="max-width:360px;width:100%;display:block;margin:8px 0;" aria-label="房間物品位置圖">
        <rect width="360" height="120" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <rect x="40" y="50" width="90" height="40" rx="4" fill="#fde68a" stroke="#d97706" />
        <text x="85" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">Desk (書桌)</text>
        <circle cx="85" cy="36" r="10" fill="#0284c7" />
        <text x="85" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">Watch (on)</text>
        <rect x="190" y="34" width="120" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7" />
        <text x="250" y="67" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">Box (next to desk)</text>
      </svg>`,
  };
  return map[type] || "";
}
