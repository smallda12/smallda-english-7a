// 英語 1 上互動模擬器與素養配圖路由
import { mountEnglishSim } from "./sims-english.js";
import { mountKitSim } from "./sims-kit.js";
import { getEnglishExamSvg } from "./exam-figs.js";

export function mountSimulator(container, type) {
  if (!container) return;
  if (mountEnglishSim(container, type)) return;
  mountKitSim(container, type);
}

export function getExamSvg(type) {
  return getEnglishExamSvg(type);
}
