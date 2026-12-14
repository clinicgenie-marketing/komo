/* Mounted on /products-and-ingredients/ (src/pages/ProductsAndIngredients.tsx),
 * and PRESERVED for the individual Scalp Oil Balancing Essence page (a later
 * build). Not mounted on the homepage since Section 05 became the product
 * range still (src/sections/ProductRange.tsx). Its styles stay in index.css
 * (".product…", ".bottle…", ".name-line…", ".ingredient…"), its assets in
 * public/images/product and public/images/ingredients, its copy in
 * src/content/product.ts. BottleHandover.tsx (beside this file) is the
 * card-06 → bottle close-up transition that led into it. */
/* ---------------------------------------------------------------------------
 * 06 A closer look at the bottle (storyboard frames 10–12)
 *
 * Pinned scene, one scrubbed GSAP timeline (any width, motion allowed):
 *   name        frame 10: the bottle holds the exact centre while "Scalp Oil"
 *               enters from the left, "Balancing" from the right and
 *               "Essence" from the left, each settling before the next
 *   ingredient  frame 11: the horse chestnut, then avocado, olives and
 *               Myrothamnus flabellifolia slide out from behind the bottle's
 *               edges in turn; the bottle stays in front, overlapping them
 *   label       frame 12: one continuous zoom towards the front label (the
 *               zoom target), while the name, ingredient and contour leave
 * The ingredient paragraph and links follow in normal flow after release.
 *
 * Reduced motion: heading, name, bottle, ingredients, label detail,
 * paragraph and links in reading order, with no pinning.
 * The product name is exposed to screen readers once, in full.
 *
 * As a page's opening (`opening`, the Ritual Library in private review):
 * the page's eyebrow, H1, lead and link stand in the scene's first frame,
 * to the left of the bottle, and fade as the scroll begins; on phones, on
 * short screens and with reduced motion they are in the page above the
 * stage instead. They take the place of the scene's own heading. `pace`
 * sets how much scrolling the scene takes; `info` drops the closing
 * paragraph where the page carries it elsewhere.
 *
 * `finale` (the owner, 14 December 2026): a photograph the scene ends on.
 * From the label, the stage stays pinned and the zoom carries on into the
 * bottle; the photograph opens from the centre of the bottle, in front of
 * it, growing to fill the stage as the bottle fades, and rests there before
 * the page scrolls on. With reduced motion it follows in reading order.
 *
 * `ground` (the owner, 14 December 2026): another picture for the stage's
 * leaf ground, in place of the scene's own: the site's updated leaf
 * ground, already in the greens of the official KOMO leaves. It runs up
 * to the very top of the page, behind the header and the opening's words:
 * the distance from the stage's resting place to the top of the page is
 * measured here (--ground-rise, on the section) and the styles raise the
 * picture by it.
 *
 * Without these props the scene is exactly as it was.
 * ------------------------------------------------------------------------- */
import { linkProps } from "@/content/routes";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/Arrow";
import { WaveCorner } from "@/components/WaveCorner";
import { PLACEHOLDER_LABEL, bottle, product } from "@/content/product";
import { SIZES, responsive } from "@/lib/media";
import { headerHeight } from "@/lib/stage";

gsap.registerPlugin(ScrollTrigger);

const SCENE_QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 480px)";
/** Where the page opening stands inside the first frame (as
    src/styles/products-page.css, .product-opening); elsewhere it is in the
    page above the stage. */
const OPENING_BESIDE = "(min-width: 861px) and (min-height: 560px)";

/** The photograph a scene ends on (`finale`). */
export type ScenePhoto = { src: string; width: number; height: number; alt: string };

function Finale({ photo }: { photo: ScenePhoto }) {
  return (
    <figure className="product-finale">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        decoding="async"
      />
    </figure>
  );
}

/** A page's opening, shown with the scene's first frame. */
export type SceneOpening = {
  eyebrow: string;
  title: string;
  lead: string;
  anchor?: { label: string; href: string };
};

const labelBox = bottle.kind === "image" ? bottle.label : PLACEHOLDER_LABEL;

/* --------------------------------- Bottle --------------------------------- */

/**
 * Schematic placeholder bottle from the storyboard: olive body, ivory front
 * label with the KOMO wordmark and the product name. Vector, so the label is
 * sharp at any zoom. `viewBox` lets the label detail crop to the label.
 */
function PlaceholderBottle({ viewBox = "0 0 200 520" }: { viewBox?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="bottle-svg"
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`${id}-sheen`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.32" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-wordmark`} style={{ maskType: "alpha" }}>
          <image href="/images/brand/komo-wordmark.svg" x="56" y="214" width="88" height="21.4" />
        </mask>
      </defs>
      <rect x="72" y="0" width="56" height="52" rx="7" fill="#26352c" />
      <rect x="82" y="48" width="36" height="24" fill="#26352c" />
      <rect x="0" y="66" width="200" height="454" rx="36" fill="#34463a" />
      <rect x="0" y="66" width="200" height="454" rx="36" fill={`url(#${id}-sheen)`} />
      <rect x="18" y="190" width="164" height="190" rx="3" fill="#f4f0e7" />
      <rect x="56" y="214" width="88" height="21.4" fill="#34463a" mask={`url(#${id}-wordmark)`} />
      <line x1="40" y1="252" x2="160" y2="252" stroke="#34463a" strokeOpacity="0.25" />
      <text
        x="100"
        y="296"
        textAnchor="middle"
        fill="#34463a"
        fontFamily="Manrope, sans-serif"
        fontSize="17"
        fontWeight="400"
        letterSpacing="-0.3"
      >
        <tspan x="100">Scalp Oil</tspan>
        <tspan x="100" dy="21">
          Balancing Essence
        </tspan>
      </text>
    </svg>
  );
}

/**
 * Approved bottle cut-out: transparent padding is measured once and trimmed,
 * so the visible bottle (not the image box) is what gets centred.
 */
function ImageBottle({ src }: { src: string }) {
  const [trim, setTrim] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    ratio: number;
  } | null>(null);
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.decode().then(() => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(img, 0, 0);
      const { data, width, height } = context.getImageData(0, 0, canvas.width, canvas.height);
      let minX = width,
        minY = height,
        maxX = 0,
        maxY = 0;
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++)
          if (data[(y * width + x) * 4 + 3] > 8) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
      setTrim({
        x: minX / width,
        y: minY / height,
        w: (maxX - minX + 1) / width,
        h: (maxY - minY + 1) / height,
        ratio: (maxX - minX + 1) / (maxY - minY + 1),
      });
    });
  }, [src]);
  const t = trim ?? { x: 0, y: 0, w: 1, h: 1, ratio: undefined };
  return (
    <div className="bottle-image" style={{ aspectRatio: t.ratio }}>
      <img
        src={src}
        alt=""
        style={{
          width: `${100 / t.w}%`,
          left: `${(-t.x / t.w) * 100}%`,
          top: `${(-t.y / t.h) * 100}%`,
        }}
      />
    </div>
  );
}

function Bottle() {
  return bottle.kind === "image" ? <ImageBottle src={bottle.src} /> : <PlaceholderBottle />;
}

/** Static crop of the front label (reduced-motion reading order). */
function LabelDetail() {
  const { x, y, width, height } = PLACEHOLDER_LABEL;
  const box = bottle.kind === "image" ? bottle.label : PLACEHOLDER_LABEL;
  const ratio = bottle.kind === "image" ? bottle.ratio : 200 / 520;
  return (
    <div
      className="label-detail"
      aria-hidden="true"
      style={{ aspectRatio: (box.width * ratio) / box.height }}
    >
      {bottle.kind === "placeholder" ? (
        <PlaceholderBottle viewBox={`${x * 200} ${y * 520} ${width * 200} ${height * 520}`} />
      ) : (
        <img
          src={bottle.src}
          alt=""
          style={{
            width: `${100 / bottle.label.width}%`,
            left: `${(-bottle.label.x / bottle.label.width) * 100}%`,
            top: `${(-bottle.label.y / bottle.label.height) * 100}%`,
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------- Parts --------------------------------- */

function ProductName() {
  return (
    <p className="product-name">
      <span className="visually-hidden">{product.fullName}</span>
      {product.nameLines.map((line, index) => (
        <span key={line} className={`name-line name-line-${index + 1}`} aria-hidden="true">
          {line}
        </span>
      ))}
    </p>
  );
}

function Ingredients() {
  return product.ingredients.map((ingredient) => (
    <div
      key={ingredient.key}
      className={`ingredient ingredient-${ingredient.key}`}
      aria-hidden="true"
      style={{ "--top": ingredient.top, "--size": ingredient.size } as CSSProperties}
    >
      <img src={ingredient.image.src} alt="" />
    </div>
  ));
}

function ProductInfo({ links }: { links: boolean }) {
  return (
    <div className="product-info">
      <p>{product.body}</p>
      <ul className="visit-links" hidden={!links}>
        {product.links.map((link) => (
          <li key={link.label}>
            <a className="session-detail-link" {...linkProps(link.href)}>
              {link.label} <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------- Scene ---------------------------------- */

function ProductScene({
  pace,
  finale,
  ground,
}: {
  pace: number;
  finale?: ScenePhoto;
  ground?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const [scalp, balancing, essence] = gsap.utils.toArray<HTMLElement>(".name-line", stage);
      const bottleEl = stage.querySelector<HTMLElement>(".bottle");
      const contour = stage.querySelector<HTMLElement>(".product-contour");
      const items = product.ingredients.map((ingredient) => ({
        ...ingredient,
        el: stage.querySelector<HTMLElement>(`.ingredient-${ingredient.key}`)!,
      }));
      if (!bottleEl || items.some((item) => !item.el)) return;
      // The page opening, where there is one: beside the bottle in the
      // first frame on wide screens (it is outside the pinned stage, so it
      // also travels up with the page).
      const opening = stage.parentElement?.querySelector<HTMLElement>(".product-opening");
      const openingBeside = () => window.matchMedia(OPENING_BESIDE).matches;

      const W = () => stage.clientWidth;
      const H = () => stage.clientHeight;
      const enter = (direction: -1 | 1) => () => direction * (W() * 0.6);
      // Narrow screens stack the words above and below the bottle, so they
      // need not step aside for the ingredients.
      const wordsBeside = () => !window.matchMedia("(max-width: 700px)").matches;
      const body =
        bottle.kind === "image"
          ? { left: bottle.bodyX.x, right: bottle.bodyX.x + bottle.bodyX.width }
          : { left: 0, right: 1 };

      // Frame 11: out from behind the body's left or right edge, keeping part
      // of each ingredient behind it. They rest centred on the body
      // (offsetLeft, as they are centred with translate), so measure from there.
      const emerge = (item: (typeof items)[number]) => () => {
        const bw = bottleEl.offsetWidth;
        const edge = (item.side === 1 ? body.right : body.left) * bw;
        const reach = item.el.offsetWidth * (0.5 - item.overlap);
        return edge + item.side * reach - item.el.offsetLeft;
      };
      // How far the revealed ingredients reach past the bottle on one side,
      // so the words on that side can step aside by as much.
      const reach = (side: -1 | 1) => () => {
        if (!wordsBeside()) return 0;
        const bw = bottleEl.offsetWidth;
        const inset = side === 1 ? (1 - body.right) * bw : body.left * bw;
        const widest = Math.max(
          0,
          ...items
            .filter((item) => item.side === side)
            .map((item) => item.el.offsetWidth * (1 - item.overlap) - inset),
        );
        return side * widest;
      };

      // Frame 12: zoom so the front label fills the reading area, keeping the
      // label (not the bottle's centre) as the target.
      const zoom = () => {
        const bw = bottleEl.offsetWidth;
        const bh = bottleEl.offsetHeight;
        const lw = labelBox.width * bw;
        const lh = labelBox.height * bh;
        const scale = Math.min((W() * 0.86) / lw, (H() * 0.78) / lh);
        const offsetX = (labelBox.x + labelBox.width / 2 - 0.5) * bw;
        const offsetY = (labelBox.y + labelBox.height / 2 - 0.5) * bh;
        return { scale, x: -offsetX * scale, y: -offsetY * scale };
      };

      gsap.set([scalp, essence], { x: enter(-1), autoAlpha: 0 });
      gsap.set(balancing, { x: enter(1), autoAlpha: 0 });
      // Centred with xPercent/yPercent rather than the CSS translate, which GSAP
      // does not reliably keep once it also rotates the element.
      gsap.set(
        items.map((item) => item.el),
        { translate: "none", xPercent: -50, yPercent: -50, x: 0, rotation: 0, autoAlpha: 0 },
      );

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      tl.addLabel("start");
      // The opening fades as the scroll begins, before the name arrives.
      if (opening)
        tl.to(opening, {
          autoAlpha: () => (openingBeside() ? 0 : 1),
          duration: 0.9,
          ease: "power1.in",
        });
      tl.to({}, { duration: 0.4 })
        .to(scalp, { x: 0, autoAlpha: 1, duration: 1, ease: "power2.out" })
        .to({}, { duration: 0.4 })
        .to(balancing, { x: 0, autoAlpha: 1, duration: 1, ease: "power2.out" })
        .to({}, { duration: 0.4 })
        .to(essence, { x: 0, autoAlpha: 1, duration: 1, ease: "power2.out" })
        .addLabel("name")
        .to({}, { duration: 0.9 })
        .addLabel("reveal");
      // One after another, overlapping, the horse chestnut first.
      items.forEach((item, index) => {
        tl.to(
          item.el,
          {
            x: emerge(item),
            rotation: item.rotate,
            autoAlpha: 1,
            duration: 1.2,
            ease: "power2.inOut",
          },
          `reveal+=${index * 0.4}`,
        );
      });
      const revealSpan = 1.2 + (items.length - 1) * 0.4;
      // The words step aside by the ingredients' reach so all stay clear.
      tl.to(balancing, { x: reach(1), duration: revealSpan, ease: "power2.inOut" }, "reveal")
        .to(
          [scalp, essence],
          { x: reach(-1), duration: revealSpan, ease: "power2.inOut" },
          "reveal",
        )
        .addLabel("ingredient")
        .to({}, { duration: 0.9 })
        // One continuous movement into the label; everything else leaves.
        .to(
          bottleEl,
          {
            scale: () => zoom().scale,
            x: () => zoom().x,
            y: () => zoom().y,
            duration: 1.8,
            ease: "power2.inOut",
            force3D: false,
          },
          "zoom",
        )
        .to(
          [scalp, essence],
          { x: () => reach(-1)() - W() * 0.4, autoAlpha: 0, duration: 0.7, ease: "power1.in" },
          "zoom",
        )
        .to(
          balancing,
          { x: () => reach(1)() + W() * 0.4, autoAlpha: 0, duration: 0.7, ease: "power1.in" },
          "zoom",
        );
      items.forEach((item) => {
        tl.to(
          item.el,
          {
            x: () => emerge(item)() + item.side * W() * 0.3,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power1.in",
          },
          "zoom",
        );
      });
      tl.to(contour, { autoAlpha: 0, duration: 0.6 }, "zoom")
        .addLabel("label")
        // Room to pause on the readable label before normal scroll resumes.
        .to({}, { duration: 1.2 });

      // The finale: on into the bottle, keeping the label's centre where it
      // is, while the photograph opens from that centre (--iris, its mask)
      // and grows to fill the stage; the bottle fades beneath it.
      const finaleEl = stage.querySelector<HTMLElement>(".product-finale");
      if (finaleEl) {
        const DEEPER = 2.4;
        tl.addLabel("through")
          .to(
            bottleEl,
            {
              scale: () => zoom().scale * DEEPER,
              x: () => zoom().x * DEEPER,
              y: () => zoom().y * DEEPER,
              duration: 1.7,
              ease: "power2.in",
              force3D: false,
            },
            "through",
          )
          // It reaches its full size first and opens fully last, so its own
          // edges are never seen arriving.
          .fromTo(
            finaleEl,
            { scale: 0.8 },
            { scale: 1, duration: 1, ease: "power2.out" },
            "through+=0.45",
          )
          .fromTo(
            finaleEl,
            { autoAlpha: 0, "--iris": 0 },
            { autoAlpha: 1, "--iris": 1, duration: 1.5, ease: "power1.inOut" },
            "through+=0.45",
          )
          // The label gives way as the photograph comes through it.
          .to(bottleEl, { autoAlpha: 0, duration: 0.9, ease: "power1.in" }, "through+=0.75")
          // Room to rest on the photograph before normal scroll resumes.
          .to({}, { duration: 0.7 });
      }

      ScrollTrigger.create({
        animation: tl,
        trigger: stage,
        pin: true,
        start: () => `top top+=${headerHeight()}`,
        end: () => `+=${window.innerHeight * pace * tl.duration()}`,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }, stage);

    return () => ctx.revert();
  }, [pace]);

  // The page's own leaf ground reaches the top of the page: how far above
  // the stage's resting place that is. Measured on the pin's spacer while
  // the stage is pinned (the spacer keeps its place in the page), and again
  // whenever the layout above it changes (fonts, the screen's size).
  useEffect(() => {
    const stage = stageRef.current;
    const section = stage?.closest<HTMLElement>(".product");
    if (!ground || !stage || !section) return;
    const measure = () => {
      const parent = stage.parentElement;
      const rest = parent?.classList.contains("pin-spacer") ? parent : stage;
      const rise = Math.max(0, Math.round(rest.getBoundingClientRect().top + window.scrollY));
      section.style.setProperty("--ground-rise", `${rise}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      section.style.removeProperty("--ground-rise");
    };
  }, [ground]);

  return (
    <div className="product-stage" ref={stageRef}>
      {/* Soft leaf ground: decoration only, toned to the brand greens and
          faded into the page at its edges (index.css .product-ground). */}
      <img
        className={ground ? "product-ground product-ground--page" : "product-ground"}
        {...responsive(ground ?? "/images/product/ivory-botanical-leaf-ground.png", SIZES.full)}
        alt=""
        aria-hidden="true"
        decoding="async"
      />
      <div className="product-contour" aria-hidden="true">
        <WaveCorner />
      </div>
      <ProductName />
      <div className="product-centre">
        <Ingredients />
        <div className="bottle">
          <Bottle />
        </div>
      </div>
      {finale ? <Finale photo={finale} /> : null}
    </div>
  );
}

/* --------------------------------- Section -------------------------------- */

/** `links`: the two links beneath the paragraph. Both lead to
    /products-and-ingredients/, so that page itself leaves them out.
    `opening`, `pace` (0.6: the scene's own length; each unit of its
    timeline takes that share of a screen of scrolling), `info` and
    `finale`: see the note at the top of this file. */
export function SingleBottleProduct({
  links = true,
  opening,
  pace = 0.6,
  info = true,
  finale,
  ground,
}: {
  links?: boolean;
  opening?: SceneOpening;
  pace?: number;
  info?: boolean;
  finale?: ScenePhoto;
  ground?: string;
}) {
  const [scene, setScene] = useState(() => window.matchMedia(SCENE_QUERY).matches);
  const id = useId();

  useEffect(() => {
    const query = window.matchMedia(SCENE_QUERY);
    const onChange = () => setScene(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="product"
      className={`product tone-light ${scene ? "is-scene" : "is-flow"}${opening ? " has-opening" : ""}${finale ? " has-finale" : ""}`}
      aria-labelledby={`${id}-heading`}
      style={
        bottle.kind === "image"
          ? ({
              "--bottle-ratio": bottle.ratio,
              "--body-x": bottle.bodyX.x,
              "--body-w": bottle.bodyX.width,
            } as CSSProperties)
          : undefined
      }
    >
      {opening ? (
        // The page's own opening, in place of the scene's heading.
        <div className="product-opening">
          <div className="product-opening-words">
            <p className="hero-eyebrow">{opening.eyebrow}</p>
            <h1 id={`${id}-heading`} className="product-opening-title">
              {opening.title}
            </h1>
            <p className="product-opening-lead">{opening.lead}</p>
          </div>
          {opening.anchor ? (
            <a className="session-detail-link product-opening-link" href={opening.anchor.href}>
              {opening.anchor.label} <Arrow down />
            </a>
          ) : null}
        </div>
      ) : (
        <h2 id={`${id}-heading`} className="product-heading">
          {product.heading}
        </h2>
      )}
      {scene ? (
        <ProductScene pace={pace} finale={finale} ground={ground} />
      ) : (
        <div className="product-flow">
          <ProductName />
          <div className="product-flow-figures">
            <div className="bottle">
              <Bottle />
            </div>
            <Ingredients />
            <LabelDetail />
          </div>
          {finale ? <Finale photo={finale} /> : null}
        </div>
      )}
      {info ? <ProductInfo links={links} /> : null}
    </section>
  );
}
