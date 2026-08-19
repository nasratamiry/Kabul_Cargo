export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string | null;
  slug?: string;
  active?: boolean;
  created_at?: string;
}
