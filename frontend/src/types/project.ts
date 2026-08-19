export interface Project {
  id: number;
  title: string;
  slug?: string;
  category: string;
  description: string;
  image: string | null;
  client: string;
  start_date: string;
  end_date: string | null;
  meta_title?: string;
  meta_description?: string;
  created_at?: string;
}
