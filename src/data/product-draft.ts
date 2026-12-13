import type { ColourId } from "./palette.ts";
import type {
  Brand,
  Category,
  CollectionName,
  Gender,
  Subcategory,
} from "../types/product.ts";

export interface ProductDraft {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  subcategory: Subcategory;
  gender: Gender;
  description: string;
  tags: readonly string[];
  originalPrice: number;
  discountedPrice: number;
  sizes: readonly string[];
  colours: readonly ColourId[];
  rating: number;
  reviewCount: number;
  material: string;
  collection: CollectionName;
  createdAt: string;
  images: readonly string[];
}
