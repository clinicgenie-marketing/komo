/* ---------------------------------------------------------------------------
 * The KOMO Ritual Library: the sections of /products-and-ingredients/
 * beneath the bottle scene. PRIVATE REVIEW (Phase 2 build pack, P2-12).
 *
 *   01 The collection      the range photograph: the scene above ends on
 *                          it (its `finale`), and opens with the words
 *   02 Browse by ritual    seven selectors (tabs); the chosen collection's
 *                          photograph and its catalogue entries
 *   03 Inside the bottle   the chosen product's own record, beside them
 *   04 Explore a range     the two range pages, on the closing ground
 *
 * Selectors: a tab list (arrow keys, Home and End move and select; one tab
 * stop). Products: buttons with a pressed state; the detail follows them in
 * the page, so it is the next thing a keyboard reaches.
 *
 * Nothing about a product is written here: names, descriptions and sizes
 * are the catalogue's (src/content/productRange.ts). A part of a record
 * that has not been supplied is left out for visitors; in the private
 * preview a review note marks the gap.
 *
 * Copy and the collections: src/content/ritualLibrary.ts.
 * Styles: src/styles/products-page.css.
 * ------------------------------------------------------------------------- */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Arrow } from "@/components/Arrow";
import { useTrialReveal } from "@/components/TrialCollection";
import type { RangeProduct } from "@/content/productRange";
import {
  collectionProducts,
  describe,
  officialName,
  ritualLibrary,
  type LibraryCollection,
} from "@/content/ritualLibrary";
import { SHOW_ALL_PAGES, linkProps } from "@/content/routes";
import { FinalRitual } from "@/sections/FinalRitual";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** A gap in the supplied content, marked for the reviewer. Private preview
    only: visitors are never shown it. */
function ReviewNote({ children }: { children: ReactNode }) {
  if (!SHOW_ALL_PAGES) return null;
  return (
    <p className="prd-note">
      <span className="prd-note-label">Review note</span> {children}
    </p>
  );
}

/** The chosen collection's photograph. Its own, once supplied; until then
    the range photograph, moved and scaled onto the collection's bottles,
    with a point on each one the catalogue places. */
function CollectionPhoto({
  collection,
  products,
  chosen,
}: {
  collection: LibraryCollection;
  products: RangeProduct[];
  chosen: string | null;
}) {
  const own = collection.photo;
  const photo = own ?? ritualLibrary.browse.photo;
  const frame = own ? { x: 0.5, y: 0.5, zoom: 1 } : collection.frame;
  return (
    <figure className="prd-shot">
      <div
        className="prd-shot-canvas"
        style={
          {
            "--prd-ratio": photo.width / photo.height,
            "--prd-x": frame.x,
            "--prd-y": frame.y,
            "--prd-zoom": frame.zoom,
          } as CSSProperties
        }
      >
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
        />
        {own
          ? null
          : products.map((item) =>
              item.spot ? (
                <span
                  key={item.slug}
                  className="prd-mark"
                  data-on={item.slug === chosen ? "" : undefined}
                  aria-hidden="true"
                  style={{ left: `${item.spot.x * 100}%`, top: `${item.spot.y * 100}%` }}
                />
              ) : null,
            )}
      </div>
    </figure>
  );
}

/** 03: the chosen product's own record. */
function BottleDetail({ product }: { product: RangeProduct }) {
  const { bottle, featured } = ritualLibrary;
  const { line, note } = describe(product.description);
  // The bottle the scene above tells: its paragraph belongs here.
  const story = featured?.slug === product.slug ? featured.story : null;
  const name = officialName(product.name);
  const parts = [
    { key: "ingredients", label: bottle.labels.ingredients, items: product.ingredients },
    { key: "howToUse", label: bottle.labels.howToUse, items: product.howToUse },
    { key: "careNotes", label: bottle.labels.careNotes, items: product.careNotes },
  ].filter((part) => SHOW_ALL_PAGES || part.items?.length);
  return (
    <div
      className="prd-detail-body"
      data-bottle={product.bottle || SHOW_ALL_PAGES ? "" : undefined}
    >
      {product.bottle ? (
        <figure className="prd-detail-bottle">
          <img
            src={product.bottle.src}
            alt={product.bottle.alt}
            width={product.bottle.width}
            height={product.bottle.height}
            loading="lazy"
            decoding="async"
          />
        </figure>
      ) : SHOW_ALL_PAGES ? (
        <div className="prd-detail-bottle prd-detail-bottle--none">
          <ReviewNote>No approved photograph of this bottle has been supplied.</ReviewNote>
        </div>
      ) : null}
      <div className="prd-detail-words">
        {/* One group at the mobile copy width. */}
        <div className="prd-words">
          <h4 className="prd-detail-name" aria-live="polite">
            {name}
          </h4>
          <p className="prd-detail-line">{line}</p>
          {note ? <p className="prd-detail-text">{note}</p> : null}
          {story ? <p className="prd-detail-text">{story}</p> : null}
          <p className="prd-detail-size">{product.size}</p>
        </div>
        {parts.length ? (
          <dl className="prd-parts">
            {parts.map((part) => (
              <div className="prd-part" key={part.key}>
                <dt>{part.label}</dt>
                <dd>
                  {part.items?.length ? (
                    <ul role="list">
                      {part.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <ReviewNote>Not supplied for this product yet.</ReviewNote>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

/** 02 and 03: the selectors, the photograph, the entries and the detail. */
function Browse() {
  const { browse, bottle } = ritualLibrary;
  const { collections } = browse;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [chosenId, setChosenId] = useState(browse.initial);
  const collection = collections.find((item) => item.id === chosenId) ?? collections[0];
  const products = collectionProducts(collection);
  // On arrival: the bottle the scene above tells, where there is one.
  const [slug, setSlug] = useState<string | null>(
    () =>
      products.find((item) => item.slug === ritualLibrary.featured?.slug)?.slug ??
      products[0]?.slug ??
      null,
  );
  const product = products.find((item) => item.slug === slug) ?? products[0] ?? null;
  // Set when a product is picked by hand, so the detail is brought into
  // view (never on arrival, nor when the collection changes).
  const picked = useRef(false);
  useTrialReveal(sectionRef);

  const choose = (collectionId: string) => {
    const next = collections.find((item) => item.id === collectionId);
    if (!next) return;
    setChosenId(next.id);
    setSlug(collectionProducts(next)[0]?.slug ?? null);
  };

  // A link to a collection ("/products-and-ingredients/#wash", the
  // homepage's categories), on arrival or from within the page: open it
  // and bring the section into view. On arrival the scene above is still
  // taking its height, so the section is placed once more after it has.
  useEffect(() => {
    const timers: number[] = [];
    const open = (arriving: boolean) => {
      const target = window.location.hash.slice(1);
      if (!collections.some((item) => item.id === target)) return;
      choose(target);
      const show = () => sectionRef.current?.scrollIntoView();
      for (const wait of arriving ? [400, 1400] : [0]) timers.push(window.setTimeout(show, wait));
    };
    const onHash = () => open(false);
    open(true);
    window.addEventListener("hashchange", onHash);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", onHash);
    };
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A product picked by hand: if its detail starts below the screen (the
  // stacked layout on phones), bring it up.
  useEffect(() => {
    if (!picked.current) return;
    picked.current = false;
    const detail = detailRef.current;
    if (!detail || detail.getBoundingClientRect().top < window.innerHeight - 200) return;
    detail.scrollIntoView({
      behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
      block: "start",
    });
  }, [slug]);

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = collections.findIndex((item) => item.id === collection.id);
    const last = collections.length - 1;
    let to: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      to = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") to = index === 0 ? last : index - 1;
    if (event.key === "Home") to = 0;
    if (event.key === "End") to = last;
    if (to === null) return;
    event.preventDefault();
    choose(collections[to].id);
    tabRefs.current[collections[to].id]?.focus();
  };

  const panelId = `${id}-panel`;
  return (
    <section
      ref={sectionRef}
      id={browse.id}
      className="prd-browse"
      aria-labelledby={`${id}-heading`}
    >
      <div className="prd-wrap">
        <h2 className="prd-title" id={`${id}-heading`}>
          {browse.heading}
        </h2>
        <div className="prd-tabs" role="tablist" aria-labelledby={`${id}-heading`}>
          {collections.map((item) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${item.id}`}
              className="prd-tab"
              aria-selected={item.id === collection.id}
              aria-controls={panelId}
              tabIndex={item.id === collection.id ? 0 : -1}
              onClick={() => choose(item.id)}
              onKeyDown={onTabKey}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div
          className="prd-panel"
          role="tabpanel"
          id={panelId}
          aria-labelledby={`${id}-tab-${collection.id}`}
        >
          <CollectionPhoto
            collection={collection}
            products={products}
            chosen={product?.slug ?? null}
          />

          <div className="prd-entries">
            <h3 className="prd-entries-title">The {collection.name} collection</h3>
            {products.length ? (
              <ul className="prd-entry-list" role="list">
                {products.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      className="prd-entry"
                      aria-pressed={item.slug === product?.slug}
                      onClick={() => {
                        picked.current = true;
                        setSlug(item.slug);
                      }}
                    >
                      <span className="prd-entry-name">{officialName(item.name)}</span>
                      <span className="prd-entry-line">{describe(item.description).line}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <ReviewNote>
                No {collection.name} products are in the catalogue yet (the price list has Wash,
                Care and Nourish only).
              </ReviewNote>
            )}
          </div>

          {product ? (
            <article
              ref={detailRef}
              id={bottle.id}
              className="prd-detail"
              aria-labelledby={`${id}-bottle`}
            >
              <h3 className="hero-eyebrow prd-eyebrow" id={`${id}-bottle`}>
                {bottle.heading}
              </h3>
              <BottleDetail product={product} />
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** 04: the two range pages, on the closing ground. */
function Ranges() {
  const { ranges } = ritualLibrary;
  const id = useId();
  return (
    <FinalRitual labelledBy={id}>
      <h2 className="ritual-heading ritual-step" id={id} style={{ "--step": 0 } as CSSProperties}>
        {ranges.heading}
      </h2>
      <ul className="prd-ranges ritual-step" role="list" style={{ "--step": 1 } as CSSProperties}>
        {ranges.items.map((item) => (
          <li key={item.href}>
            <a className="ritual-link" {...linkProps(item.href)}>
              <span>{item.label}</span> <Arrow />
            </a>
            <p className="prd-range-text">{item.text}</p>
          </li>
        ))}
      </ul>
    </FinalRitual>
  );
}

export function RitualLibrary() {
  return (
    <>
      <Browse />
      <Ranges />
    </>
  );
}
