export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: string | null;
  published_date: string;
  author_name?: string;
  status?: string;
  meta_title?: string;
  meta_description?: string;
  created_at?: string;
}

export interface NewsArticleDetail extends NewsArticle {
  content?: string;
  author_email?: string;
}
