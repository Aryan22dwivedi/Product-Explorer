export interface Product {
  id: number;
  source_id: string;
  title: string;
  author: string;
  price: number;
  image_url: string;
  description?: string;
  rating: number;
  reviews_count: number;

  source_url?: string;
  last_scraped_at: string; // Dates come as strings from JSON API
}

export interface Category {
  id: number;
  title: string;
  slug: string;
  products?: Product[];
}

export interface NavigationItem {
  id: number;
  title: string;
  slug: string;
  categories: Category[];
}