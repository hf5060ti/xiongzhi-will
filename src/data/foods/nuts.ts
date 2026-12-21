// 雄性意志（XiongZhi Will）· Copyright (c) 2026 hf5060ti · Licensed under Apache License 2.0
// See LICENSE / NOTICE for details.
// EXPORTS: NUTS
// 坚果 / 种子 / 油脂，每 100g 参考值
import type { IFood } from './types';

export const NUTS: IFood[] = [
  // ---- 坚果 ----
  { id: 'walnut-nuts', name: '核桃', cat: 'nuts', kcal: 654, protein: 15, fat: 65, carb: 14, fiber: 7, sodium: 2, vitFat: ['E'], vitWater: ['B1', 'B6'], minerals: ['镁'], note: '欧米伽3丰富，每日一小把' },
  { id: 'almond-nuts', name: '巴旦木（杏仁）', cat: 'nuts', kcal: 579, protein: 21, fat: 50, carb: 22, fiber: 12.5, sodium: 1, vitFat: ['E'], vitWater: ['B2'], minerals: ['镁', '钙'] },
  { id: 'cashew', name: '腰果', cat: 'nuts', kcal: 553, protein: 18, fat: 44, carb: 30, fiber: 3.3, sodium: 12, vitFat: ['E', 'K'], vitWater: ['B6', '叶酸'], minerals: ['镁', '锌'] },
  { id: 'hazelnut', name: '榛子', cat: 'nuts', kcal: 628, protein: 15, fat: 61, carb: 17, fiber: 9.7, sodium: 0, vitFat: ['E'], vitWater: ['B1', 'B6'], minerals: ['镁'] },
  { id: 'pistachio', name: '开心果', cat: 'nuts', kcal: 562, protein: 20, fat: 45, carb: 28, fiber: 10, sodium: 1, vitFat: ['E', 'K'], vitWater: ['B6'], minerals: ['钾', '镁'] },
  { id: 'macadamia', name: '夏威夷果', cat: 'nuts', kcal: 718, protein: 8, fat: 76, carb: 14, fiber: 8.6, sodium: 5, vitFat: ['E'], vitWater: ['B1'], minerals: ['锰'], note: '高脂高热量，少量' },
  { id: 'brazil-nut', name: '巴西坚果', cat: 'nuts', kcal: 659, protein: 14, fat: 66, carb: 12, fiber: 7.5, sodium: 3, vitFat: ['E'], vitWater: ['B1'], minerals: ['硒'], note: '硒含量极高，每天1-2颗即可' },
  { id: 'peanut', name: '花生', cat: 'nuts', kcal: 567, protein: 26, fat: 49, carb: 16, fiber: 8.5, sodium: 18, vitFat: ['E'], vitWater: ['B3', '叶酸'], minerals: ['镁'], note: '蛋白质在坚果中较高' },
  { id: 'pecan', name: '碧根果', cat: 'nuts', kcal: 691, protein: 9, fat: 72, carb: 14, fiber: 9.6, sodium: 0, vitFat: ['E', 'K'], vitWater: ['B1'], minerals: ['锰'] },
  { id: 'pine-nut', name: '松子', cat: 'nuts', kcal: 673, protein: 14, fat: 68, carb: 13, fiber: 3.7, sodium: 3, vitFat: ['E', 'K'], vitWater: ['B1'], minerals: ['镁'] },
  { id: 'chestnut', name: '栗子', cat: 'nuts', kcal: 213, protein: 2.4, fat: 1.3, carb: 45.5, fiber: 8.1, sodium: 3, vitFat: [], vitWater: ['B1', 'C'], minerals: ['钾'], note: '淀粉类坚果，接近主食' },

  // ---- 种子 ----
  { id: 'pumpkin-seed', name: '南瓜籽', cat: 'nuts', kcal: 559, protein: 30, fat: 49, carb: 11, fiber: 6, sodium: 7, vitFat: ['E', 'K'], vitWater: ['B3', '叶酸'], minerals: ['锌', '镁'] },
  { id: 'sunflower-seed', name: '葵花籽', cat: 'nuts', kcal: 584, protein: 21, fat: 51, carb: 20, fiber: 8.6, sodium: 9, vitFat: ['E'], vitWater: ['B1', 'B6', '叶酸'], minerals: ['镁', '硒'] },
  { id: 'chia-seed', name: '奇亚籽', cat: 'nuts', kcal: 486, protein: 17, fat: 31, carb: 42, fiber: 34, sodium: 16, vitFat: ['E', 'K'], vitWater: ['B1', 'B3'], minerals: ['钙', '镁', '磷'], note: '膳食纤维极高，泡水膨胀' },
  { id: 'flaxseed', name: '亚麻籽', cat: 'nuts', kcal: 534, protein: 18, fat: 42, carb: 29, fiber: 27, sodium: 30, vitFat: ['E', 'K'], vitWater: ['B1'], minerals: ['镁'], note: '富含欧米伽3，需研磨吸收' },
  { id: 'sesame', name: '白芝麻', cat: 'nuts', kcal: 573, protein: 18, fat: 50, carb: 23, fiber: 12, sodium: 11, vitFat: ['E', 'K'], vitWater: ['B1', '叶酸'], minerals: ['钙', '镁'] },
  { id: 'hemp-seed', name: '火麻仁', cat: 'nuts', kcal: 553, protein: 32, fat: 49, carb: 9, fiber: 4, sodium: 5, vitFat: ['E'], vitWater: ['B1', 'B3'], minerals: ['镁'], note: '植物蛋白含量高' },

  // ---- 油脂 ----
  { id: 'olive-oil', name: '橄榄油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 2, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: '1 汤匙约 10g，120kcal' },
  { id: 'flaxseed-oil', name: '亚麻籽油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: '欧米伽3丰富，不宜高温' },
  { id: 'coconut-oil-nuts', name: '椰子油', cat: 'nuts', kcal: 862, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['K'], vitWater: [], minerals: [], note: '饱和脂肪为主，适量' },
  { id: 'peanut-oil', name: '花生油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [] },
  { id: 'grape-seed-oil', name: '葡萄籽油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: '烟点高，适合高温烹饪' },

  // ---- 公开食物成分数据扩充（19 条）：每 100g 参考值 ----
  { id: 'almond-butter', name: '杏仁酱', cat: 'nuts', kcal: 614, protein: 21, fat: 56, carb: 19, fiber: 10, sodium: 180, vitFat: ['E'], vitWater: ['B2', 'B3'], minerals: ['镁', '钙'] },
  { id: 'cashew-butter', name: '腰果酱', cat: 'nuts', kcal: 590, protein: 18, fat: 50, carb: 30, fiber: 6, sodium: 200, vitFat: ['E'], vitWater: ['B1'], minerals: ['镁', '锌'] },
  { id: 'peanut-butter', name: '花生酱', cat: 'nuts', kcal: 588, protein: 25, fat: 50, carb: 20, fiber: 6, sodium: 400, vitFat: ['E'], vitWater: ['B3', 'B6'], minerals: ['镁', '钾'], note: '建议选无糖无氢化油款' },
  { id: 'tahini', name: '芝麻酱', cat: 'nuts', kcal: 618, protein: 20, fat: 53, carb: 17, fiber: 9, sodium: 50, vitFat: ['E'], vitWater: ['B1', 'B2'], minerals: ['钙', '铁', '镁'] },
  { id: 'dark-sesame', name: '黑芝麻', cat: 'nuts', kcal: 559, protein: 19.1, fat: 46.1, carb: 24, fiber: 14, sodium: 8.3, vitFat: ['E'], vitWater: ['B1', 'B2'], minerals: ['钙', '铁'], note: '钙含量高' },
  { id: 'mixed-nuts', name: '混合坚果', cat: 'nuts', kcal: 607, protein: 20, fat: 54, carb: 21, fiber: 7, sodium: 8, vitFat: ['E'], vitWater: ['B1', 'B3'], minerals: ['镁', '锌'] },
  { id: 'watermelon-seed', name: '西瓜子', cat: 'nuts', kcal: 573, protein: 30, fat: 46, carb: 13, fiber: 5, sodium: 120, vitFat: ['E'], vitWater: ['B1', 'B3'], minerals: ['镁', '锌'] },
  { id: 'coconut-dry', name: '椰蓉', cat: 'nuts', kcal: 660, protein: 6.9, fat: 64.5, carb: 24, fiber: 16.3, sodium: 37, vitFat: ['E'], vitWater: ['B3'], minerals: ['钾'], note: '高脂高热量' },
  { id: 'roasted-chestnut', name: '板栗（熟）', cat: 'nuts', kcal: 214, protein: 4.8, fat: 1.5, carb: 46, fiber: 5, sodium: 3, vitFat: [], vitWater: ['B1', 'C'], minerals: ['钾', '镁'] },
  { id: 'sesame-oil', name: '芝麻油', cat: 'nuts', kcal: 898, protein: 0, fat: 99.9, carb: 0.2, fiber: 0, sodium: 5, vitFat: ['E'], vitWater: [], minerals: [] },
  { id: 'canola-oil', name: '菜籽油', cat: 'nuts', kcal: 899, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: 'ω-3 比例较高' },
  { id: 'sunflower-oil', name: '葵花籽油', cat: 'nuts', kcal: 899, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E'], vitWater: [], minerals: [] },
  { id: 'corn-oil', name: '玉米油', cat: 'nuts', kcal: 895, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E'], vitWater: [], minerals: [] },
  { id: 'walnut-oil', name: '核桃油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: 'ω-3 含量高，适合凉拌' },
  { id: 'hemp-oil', name: '火麻油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], note: 'ω-3/ω-6 比例接近 1:3' },
  { id: 'ghee-nuts', name: '酥油', cat: 'nuts', kcal: 900, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 2, vitFat: ['A', 'D', 'E', 'K'], vitWater: [], minerals: [], note: '高脂，含共轭亚油酸' },
  { id: 'lard', name: '猪油', cat: 'nuts', kcal: 897, protein: 0, fat: 99.6, carb: 0.2, fiber: 0, sodium: 10, vitFat: ['D'], vitWater: [], minerals: [], note: '饱和脂肪比例高' },

  // ---- 用户点名补充油脂 / 芝麻制品 ----
  { id: 'sea-buckthorn-oil', name: '沙棘籽油', cat: 'nuts', kcal: 898, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], phytochem: ['Omega-7（棕榈油酸）', '沙棘黄酮', '类胡萝卜素'], note: 'Omega-7 少见来源，日常凉拌/少量直接服用，高温破坏活性' },
  { id: 'perilla-oil', name: '紫苏油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E'], vitWater: [], minerals: [], phytochem: ['α-亚麻酸（Omega-3）'], note: 'α-亚麻酸含量约60%，Omega-3植物来源；烟点低，只凉拌不爆炒' },
  { id: 'avocado-oil', name: '牛油果油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E'], vitWater: [], minerals: [], phytochem: ['单不饱和脂肪酸（油酸）', '植物甾醇'], note: '烟点高（约270℃），适合高温烹饪；单不饱和脂肪为主' },
  { id: 'blacksesame-oil', name: '黑芝麻油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E'], vitWater: [], minerals: ['铁'], phytochem: ['芝麻木脂素（sesamin）'], note: '小磨香油类，凉拌/出锅前滴；高温会损失芝麻香' },
  { id: 'soybean-oil', name: '大豆油', cat: 'nuts', kcal: 884, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['E', 'K'], vitWater: [], minerals: [], phytochem: ['亚油酸（Omega-6）'], note: '国内最常见烹饪油；Omega-6偏高，建议与橄榄油/紫苏油搭配' },
  { id: 'blacksesame-paste', name: '黑芝麻酱', cat: 'nuts', kcal: 600, protein: 20, fat: 50, carb: 20, fiber: 14, sodium: 20, vitFat: ['E'], vitWater: ['B1', 'B2'], minerals: ['钙', '铁'], phytochem: ['芝麻木脂素', '花青素（黑芝麻皮）'], note: '钙铁丰富；选无添加糖/盐款；抹面包或拌菜一勺约15g' },
  { id: 'sesame-paste', name: '芝麻酱（白芝麻酱）', cat: 'nuts', kcal: 630, protein: 20, fat: 53, carb: 22, fiber: 6, sodium: 20, vitFat: ['E'], vitWater: ['B1'], minerals: ['钙', '铁'], phytochem: ['芝麻木脂素'], note: '北方涮肉/热干面核心调料；钙含量高但热量也高，一勺15g约95kcal' },
  { id: 'butter-nuts', name: '黄油（淡味）', cat: 'nuts', kcal: 717, protein: 0.9, fat: 81, carb: 0.1, fiber: 0, sodium: 11, vitFat: ['A', 'D', 'E'], vitWater: [], minerals: [], note: '乳脂肪提炼，饱和脂肪高；烘焙/煎牛排少量；国内常以淡味黄油替代酥油' },

  // ---- 用户点名补充 ----
  { id: 'palm-oil', name: '棕榈油', cat: 'nuts', kcal: 900, protein: 0, fat: 100, carb: 0, fiber: 0, sodium: 0, vitFat: ['A（胡萝卜素，红棕榈油）', 'E'], vitWater: [], minerals: [], phytochem: [], note: '热带植物油，饱和脂肪约50%（棕榈酸），常温半固态；便宜、烟点高、保质期长，广泛用于加工食品/方便面/薯片/外卖油炸；营养上不如橄榄油/菜籽油，饱和脂肪过高不利血脂；天然红棕榈油含β-胡萝卜素，但精炼后变黄无味；1汤匙（14g）=126kcal' },

  // ---- 用户点名第六批：炒制坚果 ----
  { id: 'cashew-roasted', name: '炒腰果（盐焗/清炒）', cat: 'nuts', kcal: 560, protein: 17, fat: 46, carb: 29, fiber: 3, sodium: 280, vitFat: ['E', 'K'], vitWater: ['B6', '叶酸'], minerals: ['镁', '锌'], note: '腰果炒制后水分减少、热量略升（生腰果553kcal/100g）；盐焗款钠高（280mg/100g）；不饱和脂肪为主但热量密度大，一小把20g≈112kcal，别整袋吃' },
  { id: 'chestnut-roasted', name: '炒栗子（糖炒栗子）', cat: 'nuts', kcal: 245, protein: 3, fat: 1.5, carb: 53, fiber: 6, sodium: 15, vitFat: [], vitWater: ['B1', 'C'], minerals: ['钾', '镁'], note: '糖炒栗子水分少于生栗子（213kcal），碳水密度更高；10颗约200g可食部≈490kcal；本质是淀粉类主食而非坚果，减脂期当主食计、别当零食；糖炒表层糖分另算' },
];