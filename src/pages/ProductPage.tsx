import { Link, useParams } from "react-router-dom";
import { BuyBox } from "../components/product/BuyBox.tsx";
import { ImageGallery } from "../components/product/ImageGallery.tsx";
import { ProductGrid } from "../components/product/ProductGrid.tsx";
import { getProduct, relatedProducts } from "../domain/catalog.ts";
import { usePageTitle } from "../hooks/usePageTitle.ts";
import { useProductSelection } from "../hooks/useProductSelection.ts";
import type { Product } from "../types/product.ts";
import { NotFoundPage } from "./NotFoundPage.tsx";

export function ProductPage() {
  const { productId } = useParams();
  const product = productId ? getProduct(productId) : undefined;
  usePageTitle(product ? `${product.name} — Orris` : "Page not found — Orris");

  if (!product) {
    return (
      <NotFoundPage
        title="This piece is no longer in the edit."
        body="It may have been retired. The rest of the house is still on the floor."
      />
    );
  }

  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product }: { product: Product }) {
  const selection = useProductSelection(product);
  const related = relatedProducts(product, 4);

  return (
    <article className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-[0.68rem] uppercase tracking-[0.16em] text-mute">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>{product.category}</li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <ImageGallery key={product.id} images={product.images} />
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <BuyBox product={product} selection={selection} />
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-line pt-12 md:mt-24">
          <h2 className="font-serif text-4xl">From {product.collection}</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </article>
  );
}
