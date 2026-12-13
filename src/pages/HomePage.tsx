import { EditorialBand, Hero } from "../components/home/Hero.tsx";
import { FeaturedCollections } from "../components/home/FeaturedCollections.tsx";
import { ProductListing } from "../components/home/ProductListing.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

export function HomePage() {
  usePageTitle("Orris — The winter edit");

  return (
    <>
      <Hero />
      <FeaturedCollections />
      <EditorialBand />
      <ProductListing />
    </>
  );
}
