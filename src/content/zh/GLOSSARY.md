# KOMO Simplified Chinese: translation rules and glossary

The Chinese site lives at `/zh/…` (see `src/content/i18n.ts`). Content files
keep their English and end with `localise({ … })`; on a Chinese page every
English phrase found in `phrases.ts` (English → Chinese) is swapped for its
Chinese. Interface words that components used to hard-code live in
`src/content/ui.ts`, with their Chinese in `zh/ui.ts`. Machine translated
(Claude), 9 December 2026: **to be reviewed by a native Chinese speaker
before launch.**

## Editing

- To change a Chinese phrase: edit its value in `phrases.ts`.
- When English copy changes, its old key no longer matches and the new copy
  shows in English on the Chinese page until a matching entry is added.
  Keys must equal the English exactly (curly quotes ’ “ ” included).
- To translate another page: add its key to `ZH_PAGE_KEYS` in
  `src/content/launch.ts`, add `zh/<its HTML entry>` (lang="zh-Hans", Chinese
  title and description), make sure the content files it reads end with
  `localise`, and add their phrases.
- Never add ids, `href`s, image paths, or anything code compares.

## Style

- Simplified Chinese for readers in Singapore. Warm, calm, refined, concise;
  natural Chinese, not word-for-word. Address the reader as 您.
- Make no claim the English does not make (no medical or result promises).
- One half-width space between Chinese and Latin letters or numbers:
  `KOMO 头皮护理`, `45 分钟`, `S$58 首次体验`. None next to full-width
  punctuation. **Except SPA**, which takes none: `头部SPA与头皮护理` (the
  Chinese review, 28 December 2026).
- From the same review: 和护理师一起 (not 与), 收尾仪式 (not 结束仪式), 温暖蒸汽
  (not 温暖的蒸汽), 可见头屑. Signature, Advanced and Moisturising are written
  经典头皮护理, 进阶头皮护理 and 滋润毛鳞片护发 in Chinese text; Waterfall and
  Meridian may stay English.
- Full-width punctuation: ，。？！：；、（）“”. Keep ` · ` separators as they are.
- Keep `**bold**` markers and `{slot}` placeholders exactly.

## Keep in English (proper names)

KOMO · KOMO Wellness · Waterfall and Meridian inside sentences and on
toggles; every other treatment name is translated (table below) · product
names · outlet and place names (LANDMARK Orchard, One Holland Village, Great
World City, Wheelock Place, Orchard Road, MRT station names and codes) ·
addresses and unit numbers · Google, WhatsApp, Google Maps · customer reviews
(quotes, names and dates stay as written; translate only the labels around them).

## Glossary

| English | 中文 |
|---|---|
| Scalp Care (category) | 头皮护理 |
| Deep Scalp Care | 深层头皮护理 |
| Scalp SPA / Head Spa | 头部SPA |
| Hair Care | 护发 |
| Signature Scalp Care | 经典头皮护理 |
| Advanced Scalp Care | 进阶头皮护理 |
| Aromatic Waterfall Relaxing Scalp SPA | 芳香瀑布舒缓头皮SPA |
| Meridian Hydro Restoring Scalp SPA | 经络水润修护头皮SPA |
| Moisturising Cuticle Hair Care | 滋润毛鳞片护发 |
| treatment / session | 护理 |
| first visit (noun) | 首次到访 |
| first visit trial / trial | 首次体验 |
| trial price | 体验价 |
| Usual S$198 | 原价 S$198 |
| S$58 first visit | S$58 首次体验 (price first, then a space) |
| voucher | 体验券 |
| Request a visit | 预约到访 |
| visit request | 预约申请 |
| Book Now | 立即预约 |
| Help me choose | 帮我选择 |
| outlet | 门店 |
| specialist | 护理师 |
| scalp consultation | 头皮咨询 |
| AI assisted scalp analysis | AI 辅助头皮检测 |
| scalp imaging | 头皮影像检测 |
| double cleanse | 双重清洁 |
| head massage | 头部按摩 |
| gua sha | 刮痧 |
| ampoule | 安瓶精华 |
| scalp essence | 头皮精华 |
| acupressure | 穴位按压 |
| aroma relaxation | 香薰 |
| steam | 蒸汽 |
| basin | 洗发台 |
| blow-dry | 吹干 |
| conditioning | 护发素护理 |
| roots / lengths / ends | 发根 / 发丝 / 发尾 |
| oily | 出油 |
| dry / frizz | 干燥 / 毛躁 |
| flaking / dandruff | 头皮屑 |
| sensitivity | 敏感 |
| 45 min / 45 minutes | 45 分钟 |
| Optional / Required | 选填 / 必填 |

### Care options (identical wherever they appear, including inside paragraphs)

| English | 中文 |
|---|---|
| Hydrating | 保湿 |
| Oil Balancing | 控油平衡 |
| Soothing | 舒缓 |
| Refreshing | 清爽 |
| Purifying | 净化 |
| Strengthening | 强韧 |
| Oil Rebalancing | 油脂再平衡 |
| Sensitivity Relief | 敏感舒缓 |
| Dandruff Control & Itch Relief | 去屑止痒 |
| Hair Thinning Control | 改善稀疏 |

### Getting there (the icons read these words)

| English | 中文 |
|---|---|
| By MRT | 乘地铁 |
| By bus | 乘巴士 |
| By car | 自驾 |
| By taxi or private hire | 乘出租车或私召车 |

## Text the code reads

- Prices: the amount, a space, then the words (`S$58 首次体验`, `S$58 体验价`);
  the code splits at the first space.
- Outlet names written `A · B` keep the ` · `.
- Addresses keep `, ` between parts.
