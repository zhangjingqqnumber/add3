export interface BodyColors {
  light: string;
  base: string;
  dark: string;
}

export interface Body {
  id: string;
  nameZh: string;
  nameEn: string;
  kind: "star" | "planet";
  colors: BodyColors;
  /** 顯示用軌道半徑（縮壓後單位） */
  orbitRadius: number;
  /** 顯示用球體半徑（像素） */
  size: number;
  /** 公轉週期（地球日） */
  periodDays: number;
  initialAngle: number;
  diameterKm: number;
  distanceMkm: number;
  distanceAU: number;
  rotation: string;
  moons: string;
  temperature: string;
  intro: string;
  fact: string;
  ring?: "saturn" | "uranus";
}

export const EARTH_DIAMETER = 12756;
export const NEPTUNE_AU = 30.05;

export const BODIES: Body[] = [
  {
    id: "sun",
    nameZh: "太陽",
    nameEn: "Sun",
    kind: "star",
    colors: { light: "#fff4c8", base: "#ffc24b", dark: "#f0761a" },
    orbitRadius: 0,
    size: 30,
    periodDays: 0,
    initialAngle: 0,
    diameterKm: 1392700,
    distanceMkm: 0,
    distanceAU: 0,
    rotation: "約 25.4 天（赤道）",
    moons: "—",
    temperature: "表面 5,505°C",
    intro:
      "太陽是太陽系中心的黃矮星，佔據整個太陽系 99.86% 的質量，其引力支配著所有行星的軌道運動。",
    fact: "太陽核心溫度約 1,500 萬°C，每秒將約 400 萬噸物質轉化為純能量。",
  },
  {
    id: "mercury",
    nameZh: "水星",
    nameEn: "Mercury",
    kind: "planet",
    colors: { light: "#e5d6c2", base: "#a2917e", dark: "#57493d" },
    orbitRadius: 78,
    size: 4.5,
    periodDays: 88,
    initialAngle: 0.9,
    diameterKm: 4879,
    distanceMkm: 57.9,
    distanceAU: 0.39,
    rotation: "58.6 天",
    moons: "0",
    temperature: "-173 ~ 427°C",
    intro: "距離太陽最近、體積最小的行星，表面佈滿與月球相似的隕石坑。",
    fact: "水星上的一個「太陽日」（日出到下一次日出）長達 176 個地球日——恰好是它一年的兩倍。",
  },
  {
    id: "venus",
    nameZh: "金星",
    nameEn: "Venus",
    kind: "planet",
    colors: { light: "#ffeec2", base: "#e5b269", dark: "#8f6428" },
    orbitRadius: 110,
    size: 7.5,
    periodDays: 224.7,
    initialAngle: 2.4,
    diameterKm: 12104,
    distanceMkm: 108.2,
    distanceAU: 0.72,
    rotation: "243 天（逆向）",
    moons: "0",
    temperature: "均溫 464°C",
    intro: "被濃厚的二氧化碳大氣與硫酸雲包裹，失控的溫室效應使它成為最熾熱的行星。",
    fact: "金星的自轉方向與多數行星相反——在金星上，太陽從西邊升起、東邊落下。",
  },
  {
    id: "earth",
    nameZh: "地球",
    nameEn: "Earth",
    kind: "planet",
    colors: { light: "#c3e7ff", base: "#4a90c9", dark: "#16375f" },
    orbitRadius: 142,
    size: 8,
    periodDays: 365.3,
    initialAngle: 4.0,
    diameterKm: 12756,
    distanceMkm: 149.6,
    distanceAU: 1.0,
    rotation: "23.9 小時",
    moons: "1（月球）",
    temperature: "均溫 15°C",
    intro: "我們的家園，目前唯一已知擁有液態水海洋與生命的星球。",
    fact: "地球並非完美球體——自轉離心力讓赤道直徑比兩極寬約 43 公里。",
  },
  {
    id: "mars",
    nameZh: "火星",
    nameEn: "Mars",
    kind: "planet",
    colors: { light: "#ffb893", base: "#d1603d", dark: "#6e2a16" },
    orbitRadius: 176,
    size: 6,
    periodDays: 687,
    initialAngle: 5.3,
    diameterKm: 6792,
    distanceMkm: 227.9,
    distanceAU: 1.52,
    rotation: "24.6 小時",
    moons: "2",
    temperature: "均溫 -63°C",
    intro: "紅色行星，擁有極地冰冠、巨型峽谷與太陽系最高的火山。",
    fact: "奧林帕斯山高約 21.9 公里，接近聖母峰的三倍，是太陽系已知最高的火山。",
  },
  {
    id: "jupiter",
    nameZh: "木星",
    nameEn: "Jupiter",
    kind: "planet",
    colors: { light: "#ffe0b3", base: "#d9a066", dark: "#7c5026" },
    orbitRadius: 232,
    size: 19,
    periodDays: 4332.6,
    initialAngle: 1.4,
    diameterKm: 142984,
    distanceMkm: 778.6,
    distanceAU: 5.2,
    rotation: "9.9 小時",
    moons: "95",
    temperature: "雲頂 -108°C",
    intro: "太陽系最大的行星，質量是其他七顆行星總和的 2.5 倍。",
    fact: "大紅斑是一場持續至少 350 年的反氣旋風暴，寬度足以容納整個地球。",
  },
  {
    id: "saturn",
    nameZh: "土星",
    nameEn: "Saturn",
    kind: "planet",
    colors: { light: "#ffedbe", base: "#e3c584", dark: "#8a6b3c" },
    orbitRadius: 288,
    size: 16,
    periodDays: 10759,
    initialAngle: 3.0,
    diameterKm: 120536,
    distanceMkm: 1433.5,
    distanceAU: 9.58,
    rotation: "10.7 小時",
    moons: "146",
    temperature: "雲頂 -139°C",
    intro: "以壯麗的冰與岩石環系統聞名的氣態巨行星。",
    fact: "土星的平均密度只有 0.69 g/cm³，比水還低——理論上可以浮在水面上。",
    ring: "saturn",
  },
  {
    id: "uranus",
    nameZh: "天王星",
    nameEn: "Uranus",
    kind: "planet",
    colors: { light: "#d8f7f3", base: "#7fd4cc", dark: "#2f7572" },
    orbitRadius: 336,
    size: 11,
    periodDays: 30687,
    initialAngle: 4.9,
    diameterKm: 51118,
    distanceMkm: 2872.5,
    distanceAU: 19.19,
    rotation: "17.2 小時（逆向）",
    moons: "28",
    temperature: "雲頂 -197°C",
    intro: "呈現淡青綠色的冰巨行星，大氣中的甲烷吸收紅光而形成獨特色澤。",
    fact: "天王星的自轉軸傾斜約 98°，幾乎「躺著」繞太陽公轉，極區會出現長達 42 年的白晝。",
    ring: "uranus",
  },
  {
    id: "neptune",
    nameZh: "海王星",
    nameEn: "Neptune",
    kind: "planet",
    colors: { light: "#a8c2ff", base: "#4a6fd4", dark: "#1c2f6e" },
    orbitRadius: 380,
    size: 10.5,
    periodDays: 60190,
    initialAngle: 0.3,
    diameterKm: 49528,
    distanceMkm: 4495.1,
    distanceAU: 30.05,
    rotation: "16.1 小時",
    moons: "16",
    temperature: "雲頂 -201°C",
    intro: "太陽系最外側的行星，深邃的藍色世界，先由數學預測、後經觀測證實。",
    fact: "海王星的風速可達每小時 2,100 公里，是太陽系中已知最強勁的風。",
  },
];

export function formatPeriod(days: number): string {
  if (days <= 0) return "—";
  if (days < 1000) return `${days.toLocaleString()} 地球日`;
  return `${Math.round(days).toLocaleString()} 日（${(days / 365.25).toFixed(1)} 年）`;
}
