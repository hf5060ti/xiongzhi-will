// 雄性意志（XiongZhi Will）· Copyright (c) 2026 hf5060ti · Licensed under Apache License 2.0
// See LICENSE / NOTICE for details.
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FoodLibrary from './sections/FoodLibrary';
import SupplementLibrary from './sections/SupplementLibrary';
import NutritionCalculator from './sections/NutritionCalculator';
import ProteinGuide from './sections/ProteinGuide';
import DailyLog from './sections/DailyLog';
import TakeoutLibrary from './sections/TakeoutLibrary';
import AiFoodEstimator from './sections/AiFoodEstimator';
import MealPlanGenerator from './sections/MealPlanGenerator';
import DietaryGuidelines from './sections/DietaryGuidelines';
import { FOODS, type IFood } from '@/data/foods';
import { CHEN_SHI } from '@/data/coach-videos';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { PlayCircle, Search, ShieldAlert, UtensilsCrossed, X } from 'lucide-react';
import { ABSORPTION_GUIDE, TEF_RULE } from '@/lib/absorption';
import DrinkVariants from '@/components/DrinkVariants';

export default function NutritionPage() {
  const [searchParams] = useSearchParams();
  const [selectedFood, setSelectedFood] = useState<IFood | null>(null);
  const [weight, setWeight] = useState('');
  const [refreshLog, setRefreshLog] = useState(0);
  const [query, setQuery] = useState('');

  // 全局搜索跳转过来时，按 ?foodId=xxx 自动选中。
  // props/URL 变化时调整 state 在渲染期做（React 官方推荐），避免 effect 里 setState 造成的二次渲染。
  const fid = searchParams.get('foodId');
  const [prevFid, setPrevFid] = useState<string | null>(null);
  if (fid && fid !== prevFid) {
    setPrevFid(fid);
    const f = FOODS.find((x) => x.id === fid);
    if (f) {
      setSelectedFood(f);
      setWeight('');
    }
  }
  const handleSelect = (food: IFood, presetGrams?: string) => {
    setSelectedFood(food);
    // 点了常见份量（如「1 个 50g」）就直接带入克数，营养值随即算出
    setWeight(presetGrams ?? '');
  };

  // 从计算器加入今日记录后刷新
  const handleLogged = () => {
    setRefreshLog((n) => n + 1);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="border-b border-border pb-4 sm:pb-5">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Nutrition · 营养库
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          食物营养库与计算器
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          一个搜索框同时查找食物、外卖门店、餐食和补剂；点选食物后输入克数，即可算出实际摄入。
        </p>
      </header>

      {/* 健康减脂警示：进页面第一眼必须看到，无论男女 */}
      <div className="rounded-xl border-2 border-destructive/60 bg-destructive/[0.07] p-4 sm:p-5">
        <div className="flex flex-wrap items-start gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-destructive/15 px-2.5 py-1 text-xs font-bold text-destructive">
            <ShieldAlert className="h-3.5 w-3.5" />
            健康减脂 · 头号警告
          </span>
          <p className="min-w-0 flex-1 text-sm font-semibold leading-relaxed text-foreground">
            无论男生还是女生，一定要在健康的范围内减脂。
          </p>
        </div>
        <p className="mt-3 font-display text-base font-extrabold tracking-wide text-destructive sm:text-lg">
          不要节食！不要节食！不要节食！
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
          谁叫你去节食？——先把他按住，一耳巴子呼死他！（这句是警告语，不是真打人。）
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          节食＝掉肌肉、降代谢、反弹、伤身体。每天摄入应达到基础代谢，短期 3 天左右缺口可以，但别当成常态。
          本站所有热量与营养计算都建立在「健康减脂」前提上，不提供也不鼓励任何极端节食方案。
        </p>
      </div>

      {/* 消水肿提示：脸肿≠胖，多为水钠潴留；高钾 + 少盐 + 黑咖啡 + 紫包菜 */}
      <div className="rounded-xl border border-primary/40 bg-primary/[0.06] p-4 sm:p-5">
        <div className="flex flex-wrap items-start gap-2">
          <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">脸肿急救 · 消水肿</span>
          <p className="min-w-0 flex-1 text-sm leading-relaxed text-foreground">
            觉得脸特别肿、像胖了？先别急着节食——这多半是<strong>水肿（水钠潴留）</strong>，不是长脂肪。
            盐吃多了、睡得晚、久坐、经期前后都会让脸肿一圈，通常一两天就会消。
          </p>
        </div>
        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-foreground/85">
          <li>· <strong>少盐，但别为零</strong>：盐要少吃，但不能低于人体所需（钠是必需电解质），不是完全不吃。</li>
          <li>· <strong>多吃高钾食物</strong>：钾能帮助排出多余钠、平衡体液——香蕉、橙子、猕猴桃、菠菜、番茄、土豆、牛油果、菌菇都是好选择。</li>
          <li>· <strong>易水肿体质试试</strong>：早上<strong>黑咖啡</strong>（不加糖奶）+ 几片<strong>紫包菜（紫甘蓝）</strong>——热量极低，去水肿效果好，紫甘蓝的花青素对皮肤也友好。</li>
          <li>· 配合：睡够、别久坐、适量活动，水肿消得更快。</li>
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          注意：肾功能不全、正在服用保钾类药物者，高钾饮食须先问医生；黑咖啡敏感人群（心悸、失眠、胃不适）酌情减量或避开。
          若水肿持续不退或伴随胸闷、下肢明显凹陷性水肿，请就医排查。
        </p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索食物、外卖门店、餐食或补剂"
          aria-label="统一搜索食物、外卖和补剂"
          className="h-12 border-border/70 bg-card/60 pl-11 pr-11 backdrop-blur-xl [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="清空统一搜索"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 饮料口味快捷条：搜「魔爪 / 红牛」时直接弹出原味、蓝罐等选项，一点即选中 */}
      <DrinkVariants
        query={query}
        onPick={(food) => {
          setQuery(food.name);
          handleSelect(food);
        }}
      />

      {/* 烟酒警示横幅 */}
      <div className="rounded-xl border border-primary/45 bg-primary/[0.06] p-4 sm:p-5">
        <div className="flex flex-wrap items-start gap-2">
          <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">⚠ 烟酒警示</span>
          <p className="min-w-0 flex-1 text-xs leading-relaxed text-foreground/80">
            吸烟有害健康，可致肺癌等多种癌症与心脑血管疾病，本站不提供任何烟草数据、也不鼓励吸烟。
            酒精是「空热量」——1g 乙醇约 7kcal，过量饮酒伤肝（脂肪肝/肝硬化）、升高血压与尿酸、抑制肌肉蛋白合成与深睡眠，
            是健身与恢复的大敌。未成年人、孕妇绝对禁烟禁酒；服药期间、驾驶前请勿饮酒。
          </p>
        </div>
      </div>

      {/* 药食同源免责声明 */}
      <div className="rounded-xl border border-primary/40 bg-primary/5 p-4 sm:p-5">
        <div className="flex flex-wrap items-start gap-2">
          <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">ℹ 药食同源声明</span>
          <p className="min-w-0 flex-1 text-xs leading-relaxed text-foreground/80">
            本库收录的枸杞、红枣、桂圆、莲子、银耳、茯苓、芡实、葛根、山药、薏苡仁、赤小豆、百合、陈皮、山楂、罗汉果、决明子、菊花、蜂蜜、黑芝麻、核桃、杏仁、白果、乌梅、桑葚、五味子、甘草、生姜、干辣椒等，
            均为国家药食同源目录中的<strong>常见食物/汤料/茶饮</strong>，仅作为健身营养参考。
            本站<strong>不提供任何医疗建议、不诊断、不治疗、不替代任何药物</strong>；
            「明目/安神/祛湿/降血脂/壮阳」等传统说法均未在本站作为疗效主张。
            如有疾病、孕产期、服药期间，请先咨询医生或注册营养师。
          </p>
        </div>
      </div>

      {/* 今日饮食记录 */}
      <DailyLog refreshKey={refreshLog} query={query} />

      {/* 外卖门店库：选门店 → 选招牌餐 → 记入今日饮食 */}
      <TakeoutLibrary query={query} onLogged={handleLogged} />

      {/* AI 热量估算 */}
      <AiFoodEstimator />

      {/* 一日三餐方案 */}
      <MealPlanGenerator />

      {/* 健身补剂库：独立类别，按作用 / 剂量说明，不按热量 */}
      <SupplementLibrary
        key={searchParams.get('suppId') ?? 'none'}
        initialId={searchParams.get('suppId') ?? undefined}
        query={query}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <FoodLibrary query={query} selectedId={selectedFood?.id ?? ''} onSelect={handleSelect} />
        <div className="lg:sticky lg:top-20 lg:self-start">
          <NutritionCalculator
            selectedFood={selectedFood}
            weight={weight}
            onWeightChange={setWeight}
            onLogged={handleLogged}
          />
        </div>
      </div>

      {/* 中国居民膳食指南（2022）：八准则 + 宝塔速查 */}
      <DietaryGuidelines />

      {/* 营养素吸收率指南 */}
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          
          <p className="type-eyebrow text-primary/80">Nutrition</p>

          <h2 className="font-display text-xl font-extrabold text-foreground">营养素吸收率指南</h2>
          <Badge variant="outline" className="px-2 py-0.5 text-xs">吃进去 ≠ 吸收进去</Badge>
        </div>
        <p className="mb-1 type-meta text-muted-foreground">
          同样一份食物，会吃的人吸收率高一截。掌握这些搭配原则，营养利用率立竿见影。
        </p>
        <p className="mb-4 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-xs leading-relaxed text-primary/90">
          🔥 食物热效应：脂肪 {TEF_RULE.fat} · 碳水 {TEF_RULE.carb} · 蛋白质 {TEF_RULE.protein}（{TEF_RULE.default}
          兜底）。{TEF_RULE.note}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {ABSORPTION_GUIDE.map((g) => (
            <div key={g.title} className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-primary" />
                <span className="font-display text-base font-bold text-foreground">{g.title}</span>
                <Badge variant="outline" className="px-1.5 py-0 text-xs">{g.badge}</Badge>
              </div>
              <p className="type-meta text-muted-foreground">{g.body}</p>
              <ul className="mt-2 space-y-1">
                {g.tips.map((t) => (
                  <li key={t} className="flex items-start gap-1.5 text-xs leading-snug text-foreground/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 type-meta text-muted-foreground">
          吸收率因人而异（消化系统、年龄、疾病都会影响）；孕妇、老年人、大病初愈者、糖尿病及相关疾病人群，优先遵从医嘱。
        </p>
      </div>

      {/* 陈石营养讲解课堂 */}
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h2 className="font-display text-xl font-extrabold text-foreground">营养课堂 · 陈石</h2>
          <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            3HFIT / SNC 运动营养咨询师
          </span>
        </div>
        <p className="mb-4 type-meta text-muted-foreground">
          关于蛋白质、碳水、脂肪、维生素怎么吃，与其自己猜，不如看专业营养师的讲解。
          以下视频由陈石老师讲解，点击跳转抖音观看（视频版权归原作者所有）。
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {CHEN_SHI.map((v, i) => (
            <a
              key={i}
              href={v.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-2 rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:border-primary/50"
            >
              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-foreground group-hover:text-primary">
                  {v.title}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <Badge variant="outline" className="px-1.5 py-0 text-xs">{v.topic}</Badge>
                  {v.note && (
                    <span className="truncate text-xs text-muted-foreground">{v.note}</span>
                  )}
                </span>
              </span>
              <Badge variant="outline" className="shrink-0">{v.platform}</Badge>
            </a>
          ))}
        </div>
      </div>

      <ProteinGuide />
    </div>
  );
}
