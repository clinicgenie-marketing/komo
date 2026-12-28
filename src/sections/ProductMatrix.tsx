/**
 * The KOMO Product Matrix (src/content/productMatrix.ts): the homepage's
 * product section in head office's review of 24 December 2026. Seven
 * product families as a numbered list: no product names, prices or links.
 */
import { useId } from "react";
import { productMatrix } from "@/content/productMatrix";
import { productRange } from "@/content/productRange";
import { responsive } from "@/lib/media";
import "@/styles/product-matrix.css";

export function ProductMatrix() {
  const id = useId();
  return (
    <section
      id="products"
      className="pmatrix"
      aria-labelledby={id}
      data-header-solid
    >
      <h2 className="pmatrix-heading" id={id}>
        {productMatrix.heading}
      </h2>
      {/* The range photograph, back (the owner, 24 December 2026: "put back
          the image"): head office's notes take away the named products and
          their details, not the picture. */}
      <figure className="pmatrix-photo">
        <img
          {...responsive(productRange.image.src, "(max-width: 1340px) 100vw, 1280px")}
          alt={productRange.image.alt}
          width={productRange.image.width}
          height={productRange.image.height}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <ol className="pmatrix-list">
        {productMatrix.items.map((item, index) => (
          <li key={item.name} className="pmatrix-item">
            <span className="pmatrix-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="pmatrix-name">{item.name}</h3>
            <p className="hero-eyebrow pmatrix-family">{item.family}</p>
            <p className="pmatrix-text">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
