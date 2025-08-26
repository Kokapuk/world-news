export interface ServerPageProps {
  searchParams: Promise<Record<string, string>>;
  params: Promise<Record<string, string>>;
}

export interface Article {
  id: number;
  title: string;
  text: string;
  summary?: string;
  image: string;
  author: string | null;
  publish_date: string;
  category?: string;
}

export interface ListResponse {
  offset: number;
  number: number;
  available: number;
}
