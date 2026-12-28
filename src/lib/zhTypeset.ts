/**
 * CHINESE LINE BREAKS (the Chinese pages only; on the English site only
 * `runUnits` below runs, for the unit number). A browser may break a Chinese line between any two characters, so
 * a heading can split a word across lines (秀 / 发, 发 / 根) and a paragraph
 * can end with one character alone on its last line. CSS cannot prevent
 * either for Chinese (`word-break: auto-phrase` is Japanese only), so this
 * does two things once the page is drawn, and again when its words change:
 *
 *   - headings, titles, questions and short centred lines: each word is
 *     kept whole, and the lines are evened out (text-wrap: balance, set in
 *     index.css on [data-zh-set="head"]);
 *   - paragraphs and other running copy: the last few characters are kept
 *     together, so the last line is never one or two characters.
 *
 * The words themselves are not changed: only <zh-keep> elements are put around them,
 * so copying, searching and screen readers get the same text. (The one
 * exception is `joinTail`, below.)
 *
 * It only touches an element whose whole content React wrote as one plain
 * string. React rewrites such an element by setting its text, which simply
 * replaces these spans (and this then runs again); elements React manages
 * as separate text pieces are left alone.
 */
import { isZh } from "@/content/i18n";

/** Words the browser's own dictionary splits, from the site's glossary
    (src/content/zh/GLOSSARY.md) and its headings. Longest first wins. */
const WORDS = [
  "头部SPA", "头皮SPA", "瀑布SPA",
  "毛鳞片", "护发素", "洗发台", "洗发露", "护理师", "个性化", "怎么办", "几件事", "一小时", "共同点",
  "慢下来", "新加坡", "免洗", "头皮", "秀发", "发根", "发尾", "发丝", "发缝", "发量", "发色", "头发",
  "护发", "洗发", "洗头", "染发", "白发", "到访", "首次", "初次", "深层", "滋润", "毛躁", "什么",
  "顾问", "精华", "安瓶", "刮痧", "瀑布", "经络", "水润", "修护", "头部", "门店", "预约", "体验",
  "疗程", "进阶", "经典", "出油", "干燥", "头屑", "厚重", "片刻", "休憩", "时光", "植物", "成分",
  "配方", "影像", "检测", "按摩", "清洁", "双重", "吹干", "轻柔", "收尾", "穴位", "按压", "蒸汽",
  "流水", "温暖", "稀疏", "丰盈", "强韧", "舒缓", "控油", "平衡", "保湿", "清爽", "净化", "敏感",
  "去屑", "止痒", "改善", "暗哑", "分叉", "断裂", "了解", "量身", "合适", "适合", "选择", "感觉",
  "觉得", "安静", "媒体", "报道", "评价", "客人", "心声", "细节", "最后", "关注", "开始", "理念",
  "和谐", "健康", "愉悦", "美丽", "活力", "团队", "双手", "用心", "背后", "轻松", "准备", "考虑",
  "路线", "营业", "时间", "多少", "多久", "哪项", "哪些", "哪种", "不同", "需要", "预留", "可以",
  "咨询", "产品", "瓶子", "瓶身", "标签", "还是", "包括", "起点", "步骤", "困扰", "针对", "条款",
  "一切", "稍候", "一天", "清楚", "贴心", "护理", "细看", "读懂", "变得", "粗糙", "度过", "不久",
  "渐稀", "变宽", "紧绷", "自己", "属于", "日常", "生活", "这次", "重点", "获得", "希望", "告诉",
  "我们", "他们", "您的", "如何", "为何", "是否", "一起", "之间", "之前", "之后", "当天",
];
const MAX_WORD = Math.max(...WORDS.map((word) => word.length));
const WORD_SET = new Set(WORDS);

const CJK = /[\u3400-\u9fff]/;
/** Never starts a line: closing punctuation and the particles that lean on
    the word before them. */
const LEANS_BACK = /^[，。、；：？！）》」』”’…—·的地得了吗呢吧啊们着过]$/;
/** Never ends a line: opening punctuation. */
const LEANS_FORWARD = /^[（《「『“‘]$/;
/** A number and the unit after it stay together (50 分钟, 600 条). */
const UNIT = /^(分钟|小时|条|起|号|步|项|种|家|年|月|日|款|次|位|天)/;

type WordSegmenter = { segment(text: string): Iterable<{ segment: string }> };
const SegmenterClass = (
  globalThis.Intl as unknown as {
    Segmenter?: new (locale: string, options: { granularity: "word" }) => WordSegmenter;
  }
)?.Segmenter;
const segmenter = SegmenterClass ? new SegmenterClass("zh-Hans", { granularity: "word" }) : null;

/** The text as pieces that must not be broken inside. Joined, the pieces
    are the text again, character for character. */
function pieces(text: string): string[] {
  // 1. Words: the glossary's first, the browser's dictionary for the rest.
  const words: string[] = [];
  let rest = "";
  const flush = () => {
    if (!rest) return;
    if (segmenter) for (const part of segmenter.segment(rest)) words.push(part.segment);
    else words.push(...rest);
    rest = "";
  };
  for (let i = 0; i < text.length; ) {
    let hit = "";
    if (CJK.test(text[i])) {
      for (let size = Math.min(MAX_WORD, text.length - i); size > 1; size--) {
        const candidate = text.slice(i, i + size);
        if (WORD_SET.has(candidate)) {
          hit = candidate;
          break;
        }
      }
    }
    if (hit) {
      flush();
      words.push(hit);
      i += hit.length;
    } else {
      rest += text[i];
      i += 1;
    }
  }
  flush();

  // 2. Punctuation, particles and units join their neighbours.
  const out: string[] = [];
  let carry = "";
  for (let i = 0; i < words.length; i++) {
    const word = carry + words[i];
    carry = "";
    const last = out[out.length - 1];
    if (LEANS_FORWARD.test(words[i])) {
      carry = word;
    } else if (last !== undefined && LEANS_BACK.test(word) && /\S$/.test(last)) {
      out[out.length - 1] = last + word;
    } else if (
      last !== undefined &&
      out.length > 1 &&
      /^\s+$/.test(last) &&
      /\d$/.test(out[out.length - 2]) &&
      UNIT.test(word)
    ) {
      // "50" + " " + "分钟"
      out.splice(out.length - 2, 2, out[out.length - 2] + last + word);
    } else {
      out.push(word);
    }
  }
  if (carry) out.push(carry);
  return out;
}

const SKIP = "script, style, noscript, svg, title, textarea, input, select, option, code, pre";
const HEAD_CLASS = /title|heading|question|headline/i;
/** The longest piece kept whole; anything longer may break. */
const MAX_KEEP = 8;

/** True when React wrote this element's content as one plain string. */
function plainString(el: Element): boolean {
  for (const key in el) {
    if (key.startsWith("__reactProps$")) {
      const children = (el as unknown as Record<string, { children?: unknown }>)[key]?.children;
      return typeof children === "string" || typeof children === "number";
    }
  }
  return false;
}

function isHead(el: HTMLElement, text: string): boolean {
  if (text.length > 60) return false;
  const style = getComputedStyle(el);
  // Short copy the design already sets in evened lines reads as display
  // text: a word split across its lines shows.
  const wrap = (style as unknown as { textWrapStyle?: string }).textWrapStyle ?? style.textWrap;
  if (wrap === "balance") return true;
  if (text.length > 44) return false;
  if (/^H[1-6]$/.test(el.tagName) || el.tagName === "SUMMARY") return true;
  if (typeof el.className === "string" && HEAD_CLASS.test(el.className)) return true;
  return parseFloat(style.fontSize) >= 20 || style.textAlign === "center";
}

const keep = (text: string) => {
  // Its own element name, not a <span>: the site's styles written for
  // "the spans inside X" (a line each, say) must not take hold of it.
  const span = document.createElement("zh-keep");
  span.textContent = text;
  return span;
};

/** Word joiner: an invisible character no line breaks beside. */
const JOINER = "\u2060";

/**
 * A number stays with what it counts ("3 楼", "45 分钟"), and a range or a
 * unit number stays whole ("2–3", "#03-03A").
 */
const COUNTED = /(\d) (?=(?:楼|号|分钟|小时|条|项|种|位|天|年|月|日|次|岁|款|步)(?![\u4e00-\u9fff]{2}))/g;
const RANGE = /(\d)([–-])(?=\d)/g;
const glue = (text: string) =>
  text.replace(COUNTED, "$1\u00a0").replace(RANGE, `$1${JOINER}$2${JOINER}`);

function set(el: HTMLElement, raw: string) {
  const text = glue(raw);
  const parts = pieces(text);
  const frag = document.createDocumentFragment();
  let changed = text !== raw;

  // A flex or grid box would make each wrapped word a box of its own:
  // its text is left as one piece.
  if (/flex|grid/.test(getComputedStyle(el).display)) {
    if (changed) el.textContent = text;
    return;
  }

  if (isHead(el, text)) {
    el.dataset.zhSet = "head";
    for (const part of parts) {
      if (part.length > 1 && part.length <= MAX_KEEP && CJK.test(part)) {
        frag.append(keep(part));
        changed = true;
      } else frag.append(part);
    }
  } else {
    // Running copy: only its ending, at least four characters of it. Not
    // a piece of a line (an inline <span>): its end is not the copy's end.
    const style = getComputedStyle(el);
    // Centred copy is evened out, so its last line is not a stub.
    el.dataset.zhSet = style.textAlign === "center" ? "centre" : "copy";
    if (style.display === "inline") {
      if (changed) el.textContent = text;
      return;
    }
    let tail = "";
    let at = parts.length;
    while (at > 0 && tail.replace(/\s/g, "").length < 4) {
      if (tail.length + parts[at - 1].length > MAX_KEEP) break;
      at -= 1;
      tail = parts[at] + tail;
    }
    if (at < parts.length && at > 0 && tail.trim().length > 1) {
      frag.append(parts.slice(0, at).join(""), keep(tail));
      changed = true;
    } else frag.append(text);
  }
  if (changed) el.replaceChildren(frag);
}

/**
 * Copy with bold or a link inside it (React keeps its text as separate
 * pieces, which must stay as they are): the ending of its last piece is
 * held together by joiners between the characters, not by a <span>.
 */
function joinTail(node: Text) {
  const text = node.nodeValue ?? "";
  const end = text.trimEnd();
  // Done already: its last characters are joined.
  if (end.at(-2) === JOINER) return;
  // Whole words from the end, until at least four characters are held.
  const parts = pieces(end);
  let tail = "";
  let at = parts.length;
  while (at > 0 && tail.replace(/\s/g, "").length < 4) {
    if (tail.length + parts[at - 1].length > MAX_KEEP) break;
    at -= 1;
    tail = parts[at] + tail;
  }
  if (at === 0 || at === parts.length || tail.trim().length < 2) return;
  node.nodeValue =
    parts.slice(0, at).join("") + [...tail].join(JOINER) + text.slice(end.length);
}

function run(root: ParentNode) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const todo: [HTMLElement, string][] = [];
  const tails: Text[] = [];
  const loose: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const el = node.parentElement;
    const text = node.nodeValue ?? "";
    if (!el || text.length < 3) continue;
    if (el.localName === "zh-keep" || el.closest(SKIP) || el.isContentEditable) continue;
    if (text.length < 5 || !CJK.test(text)) {
      loose.push(node);
      continue;
    }
    if (el.childNodes.length === 1 && plainString(el)) todo.push([el, text]);
    else {
      loose.push(node);
      if (node === el.lastChild && /^(P|LI|TD|DD)$/.test(el.tagName)) tails.push(node);
    }
  }
  for (const [el, text] of todo) set(el, text);
  for (const node of loose) {
    const text = node.nodeValue ?? "";
    const glued = glue(text);
    if (glued !== text) node.nodeValue = glued;
  }
  for (const node of tails) joinTail(node);
}

/**
 * English pages: nothing but the unit number, kept whole ("#03-03A" must
 * not turn at its hyphen on a phone). Only the text is touched.
 */
const UNIT_NO = /(#\d+)-(?=\w)/g;
function runUnits(root: ParentNode) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const el = node.parentElement;
    if (!el || !(node.nodeValue ?? "").includes("#")) continue;
    if (el.closest(SKIP) || el.isContentEditable) continue;
    found.push(node);
  }
  for (const node of found) {
    const text = node.nodeValue ?? "";
    const glued = text.replace(UNIT_NO, `$1${JOINER}-${JOINER}`);
    if (glued !== text) node.nodeValue = glued;
  }
}

if (typeof document !== "undefined") {
  const pass = isZh ? run : runUnits;
  let queued = 0;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = window.setTimeout(() => {
      queued = 0;
      observer.disconnect();
      pass(document.body);
      watch();
    }, 120);
  });
  const watch = () =>
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  const start = () => {
    pass(document.body);
    watch();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  // Not on an animation frame: a tab opened in the background has none.
  else start();
}
