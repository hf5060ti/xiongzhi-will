#!/usr/bin/env python3
# 雄性意志（XiongZhi Will）· Copyright (c) 2026 hf5060ti · Licensed under Apache License 2.0
# 覆盖 NLLB 机翻错误的核心健身术语；fix-{lang}.json 优先级高于 ui/mt，直接覆盖即可。
import json
import io

FIX = {
    'en': {
        '热量': 'Calories', '有氧': 'Cardio', '减脂': 'Fat loss', '增肌': 'Muscle gain',
        '卧推': 'Bench press', '力竭': 'Failure', '组': 'Sets', '次': 'Reps',
        '碳水': 'Carbs', '蛋白质': 'Protein', '脂肪': 'Fat', '体脂率': 'Body fat percentage',
        '基础代谢': 'Basal metabolic rate (BMR)', '有氧运动': 'Cardiovascular exercise',
        '无氧运动': 'Anaerobic exercise', '热量缺口': 'Calorie deficit',
        '蛋白质摄入': 'Protein intake', '脂肪分解上限': 'Max fat oxidation ceiling',
        '空腹有氧': 'Fast cardio', '力量训练': 'Strength training', '增肌期': 'Bulking phase',
        '减脂期': 'Cutting phase', '维持期': 'Maintenance phase', '新手福利期': 'Newbie gains',
    },
    'de': {
        '热量': 'Kalorien', '有氧': 'Kardio', '减脂': 'Fettabbau', '增肌': 'Muskelaufbau',
        '卧推': 'Bankdrücken', '力竭': 'Muskelversagen', '组': 'Sätze', '次': 'Wiederholungen',
        '碳水': 'Kohlenhydrate', '蛋白质': 'Protein', '脂肪': 'Fett', '体脂率': 'Körperfettanteil',
        '基础代谢': 'Grundumsatz (BMR)', '有氧运动': 'Ausdauertraining',
        '无氧运动': 'Anaerobes Training', '热量缺口': 'Kaloriendefizit',
        '蛋白质摄入': 'Proteinaufnahme', '脂肪分解上限': 'Maximale Fettoxidation',
        '空腹有氧': 'Nüchtern-Kardio', '力量训练': 'Krafttraining', '增肌期': 'Aufbauphase',
        '减脂期': 'Definitionsphase', '维持期': 'Erhaltungsphase', '新手福利期': 'Anfänger-Bonusphase',
    },
    'ru': {
        '热量': 'Калории', '有氧': 'Кардио', '减脂': 'Сжигание жира', '增肌': 'Набор мышц',
        '卧推': 'Жим лёжа', '力竭': 'Отказ', '组': 'Подходы', '次': 'Повторения',
        '碳水': 'Углеводы', '蛋白质': 'Белок', '脂肪': 'Жиры', '体脂率': 'Процент жира',
        '基础代谢': 'Базовый метаболизм (BMR)', '有氧运动': 'Кардиотренировка',
        '无氧运动': 'Анаэробная тренировка', '热量缺口': 'Дефицит калорий',
        '蛋白质摄入': 'Потребление белка', '脂肪分解上限': 'Предел окисления жира',
        '空腹有氧': 'Кардио натощак', '力量训练': 'Силовая тренировка', '增肌期': 'Фаза набора массы',
        '减脂期': 'Фаза сушки', '维持期': 'Фаза поддержания', '新手福利期': 'Период новичка',
    },
}

for lang, terms in FIX.items():
    path = 'src/locales/fix-%s.json' % lang
    with io.open(path, encoding='utf-8') as f:
        obj = json.load(f)
    changed = 0
    for key, val in terms.items():
        if obj.get(key) != val:
            obj[key] = val
            changed += 1
    lines = ['{']
    items = list(obj.items())
    for i, (k, v) in enumerate(items):
        comma = ',' if i < len(items) - 1 else ''
        lines.append('%s: %s%s' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False), comma))
    lines.append('}')
    with io.open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(lines) + '\n')
    print('%s: changed=%d total=%d' % (lang, changed, len(obj)))
