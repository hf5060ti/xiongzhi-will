// 雄性意志（XiongZhi Will）· Copyright (c) 2026 hf5060ti · Licensed under Apache License 2.0
// See LICENSE / NOTICE for details.
// 食物营养库数据契约：把「数字看起来精确但没人校验」变成构建期可证伪的命题。
// 已知问题用快照锁定，不允许恶化；新增数据必须过闸门。
import { describe, expect, it } from 'vitest';
import { FOODS } from './index';
import { SERVING_ANCHORS } from './servings';

const MACRO_KCAL = (f: { protein: number; fat: number; carb: number }) =>
  f.protein * 4 + f.fat * 9 + f.carb * 4;

/** 已知偏差白名单：key = food.id，value = 可解释原因（必填）。新增偏差必须先写理由。 */
const KNOWN_DEVIATION: Record<string, string> = {
  // 酒精热量来自乙醇（7 kcal/g），不计入蛋白/脂肪/碳水。
  'alcohol-baijiu': '乙醇热量，不计入宏量',
  'alcohol-zhiyuan': '乙醇热量，不计入宏量',
  'alcohol-beer': '乙醇热量，不计入宏量',
  'alcohol-wine-red': '乙醇热量，不计入宏量',
  'alcohol-pure': '纯乙醇 7kcal/g，不计入宏量',
  baijiu: '乙醇热量，不计入宏量',
  beer: '乙醇热量，不计入宏量',
  'red-wine': '乙醇热量，不计入宏量',
  huangjiu: '乙醇热量，不计入宏量',
  jingjiu: '乙醇热量，不计入宏量',
  // 近零卡代糖/冲泡饮料，四舍五入差异。
  'sprite-zero': '代糖近零卡，四舍五入差异',
  'coke-zero': '代糖近零卡，四舍五入差异',
  'cola-zero': '代糖近零卡，四舍五入差异',
  'redbull-sugarfree': '代糖近零卡，四舍五入差异',
  'coffee-black': '近零卡，四舍五入差异',
  'green-tea': '近零卡，四舍五入差异',
  'apple-vinegar': '醋酸热量口径与宏量粗算差异',
  // 高膳食纤维/灰分/水分：实测热量常低于宏量粗算。
  douchi: '豆豉高纤维高钠，实测低于粗算',
  'sichuan-pepper': '香辛料纤维与挥发油占比高',
  cinnamon: '香辛料纤维占比高',
  tabasco: '低热量辣酱，水分占比高',
  'nori-dry': '干紫菜膳食纤维占比高',
  'oat-bran': '燕麦麸β-葡聚糖不计入粗算',
  poria: '茯苓多糖/纤维为主，实测低于粗算',
  'poria-veg': '茯苓多糖/纤维为主，实测低于粗算',
  'rice-bran': '米糠纤维与灰分占比高',
  'agaric-dry': '干木耳纤维与胶质占比高',
  'beech-mushroom': '菌菇水分与几丁质占比高',
  'porcini-bolete': '干牛肝菌纤维占比高',
  'kelp-fresh': '鲜海带高水分，四舍五入差异',
  'citrulline-powder': '氨基酸补剂无宏量，需人工复核',
  // 用户点名第三批酒饮：热量来自乙醇，不计入宏量。
  sake: '乙醇热量，不计入宏量',
  whisky: '乙醇热量，不计入宏量',
  vodka: '乙醇热量，不计入宏量',
  rum: '乙醇热量，不计入宏量',
  'plum-wine': '乙醇+添加糖热量，宏量口径不含乙醇',
  cocktail: '乙醇+糖浆热量，宏量口径不含乙醇',
};

/** 历史重复 id 已于 2026-12-21 全部改为唯一 id（保留首次出现，后续加分类后缀）。
 *  此处不再保留例外：任何重复都直接失败。用户历史记录中的旧 id 仍指向保留项，不丢数据。 */
const KNOWN_DUP_IDS: string[] = [];

describe('食物营养库数据契约', () => {
  it('id 全局唯一，不允许任何重复', () => {
    const ids = FOODS.map((f) => f.id);
    const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const fresh = dup.filter((id) => !KNOWN_DUP_IDS.includes(id));
    expect(fresh, `重复 id（会导致 React key/份量锚点串味）: ${fresh.join(', ')}`).toEqual([]);
  });

  it('营养字段在生理可能范围内（套餐整份可到 1100kcal）', () => {
    const bad = FOODS.filter(
      (f) =>
        !Number.isFinite(f.kcal) || f.kcal < 0 || f.kcal > 1100 ||
        !Number.isFinite(f.protein) || f.protein < 0 || f.protein > 100 ||
        !Number.isFinite(f.fat) || f.fat < 0 || f.fat > 100 ||
        !Number.isFinite(f.carb) || f.carb < 0 || f.carb > 200 ||
        !Number.isFinite(f.sodium) || f.sodium < 0 || f.sodium > 50000,
    );
    expect(bad.map((f) => f.id), `非法字段: ${bad.slice(0, 10).map((f) => f.name).join(', ')}`).toEqual([]);
  });

  it('热量与宏量粗算偏差 >35% 的条目必须有书面理由', () => {
    const unexplained = FOODS.filter((f) => {
      if (f.kcal <= 0) return false;
      const calc = MACRO_KCAL(f);
      if (Math.abs(f.kcal - calc) <= f.kcal * 0.35) return false;
      // 权威实测数据（中国食物成分表）以实测热量为准，但必须带书面偏差理由。
      if (f.source === 'cfcd' && f.sourceReason?.trim()) return false;
      return !KNOWN_DEVIATION[f.id]?.trim();
    });
    expect(
      unexplained.map((f) => `${f.name}(${f.id})`),
      '新偏差必须在 KNOWN_DEVIATION 写明原因，或修正数据',
    ).toEqual([]);
  });

  it('白名单不得含已消失的 id，避免永久失效的例外', () => {
    const live = new Set(FOODS.map((f) => f.id));
    expect(Object.keys(KNOWN_DEVIATION).filter((id) => !live.has(id)), '白名单含不存在 id').toEqual([]);
    expect(KNOWN_DUP_IDS.filter((id) => !live.has(id)), '重复快照含不存在 id').toEqual([]);
  });

  it('含份量单位的食物锚点缺口不得恶化（当前快照 ≤12）', () => {
    const unitRe = /(每只|每个|每碗|每杯|每片|每根|每勺|1个|1只|1碗|1杯|1片|一根|一勺)/;
    const anchors = new Set(Object.keys(SERVING_ANCHORS));
    const missing = FOODS.filter((f) => unitRe.test(f.name) && !anchors.has(f.id)).map((f) => f.name);
    expect(missing.length, `锚点缺口: ${missing.join(', ')}`).toBeLessThanOrEqual(12);
  });

  it('权威实测数据必须带来源标记，偏差项必须带书面理由', () => {
    const cfcd = FOODS.filter((f) => f.source === 'cfcd');
    expect(cfcd.length, 'cfcd 数据不应为空').toBeGreaterThan(0);
    const noSourceNote = cfcd.filter((f) => !f.note?.includes('中国食物成分表'));
    expect(noSourceNote.map((f) => `${f.name}(${f.id})`), 'cfcd 条目缺少来源说明').toEqual([]);
    const noReason = cfcd.filter((f) => {
      if (f.kcal <= 0) return false;
      const calc = MACRO_KCAL(f);
      return Math.abs(f.kcal - calc) > f.kcal * 0.35 && !f.sourceReason?.trim();
    });
    expect(noReason.map((f) => `${f.name}(${f.id})`), 'cfcd 偏差条目缺少 sourceReason').toEqual([]);
  });
});
