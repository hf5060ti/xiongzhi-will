// 雄性意志（XiongZhi Will）· Copyright (c) 2026 hf5060ti · Licensed under Apache License 2.0
// See LICENSE / NOTICE for details.
import { Activity, BookOpen, Droplets } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  BALANCED_DIET_PYRAMID_2022,
  DIETARY_GUIDELINE_SOURCE,
  DIETARY_GUIDELINES_2022,
  DIET_MOVEMENT_AND_WATER,
} from '@/data/dietary-guidelines';

/** 中国居民膳食指南（2022）科普区块：八准则 + 宝塔速查 + 活动饮水目标 */
export default function DietaryGuidelines() {
  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <p className="type-eyebrow text-primary/80">Nutrition</p>
        <h2 className="font-display text-xl font-extrabold text-foreground">
          中国居民膳食指南（2022）
        </h2>
        <Badge variant="outline" className="px-2 py-0.5 text-xs">平衡膳食八准则</Badge>
      </div>
      <p className="mb-4 type-meta text-muted-foreground">
        数据来源：{DIETARY_GUIDELINE_SOURCE}。以下数字是面向健康人群的科普口径，
        与本站「健康减脂、不节食」前提一致——先吃够、吃对，再谈缺口。
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {DIETARY_GUIDELINES_2022.map((g) => (
          <article key={g.no} className="rounded-lg border border-border bg-muted/30 p-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge className="px-1.5 py-0 text-xs">{g.no}</Badge>
              <h3 className="font-display text-base font-bold text-foreground">{g.title}</h3>
            </div>
            <ul className="space-y-1">
              {g.points.map((point) => (
                <li key={point} className="flex items-start gap-1.5 text-xs leading-relaxed text-foreground/80">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-primary/30 bg-primary/5 p-4">
        <h3 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-foreground">
          <Activity className="h-4 w-4 text-primary" />
          平衡膳食宝塔（2022）每日摄入量速查
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {BALANCED_DIET_PYRAMID_2022.map((row) => (
            <div key={row.layer} className="rounded-md border border-border bg-card/70 p-3">
              <p className="text-xs font-bold text-primary">{row.layer}</p>
              <p className="mt-1 text-xs leading-relaxed text-foreground/80">{row.amount}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {DIET_MOVEMENT_AND_WATER.map((item) => (
          <div key={item.label} className="flex items-start gap-2 rounded-md border border-border bg-muted/30 p-3">
            {item.label === '饮水' ? (
              <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            ) : (
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            )}
            <div>
              <p className="text-xs font-bold text-foreground">{item.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-foreground/80">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 type-meta text-muted-foreground">
        本区块为健康成人科普内容，不构成医疗或膳食处方。孕妇、乳母、儿童青少年、老年人及慢性病患者（肾病、糖尿病、痛风等）
        的摄入目标与禁忌不同，请遵医嘱并咨询注册营养师。
      </p>
    </section>
  );
}
