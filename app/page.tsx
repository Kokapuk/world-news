import ArticleList from '@/components/ArticleList';
import CategoriesPicker from '@/components/CategoriesPicker';
import Pagination from '@/components/Pagination';
import Searchbar from '@/components/Searchbar';
import { getNews, NEWS_PER_PAGE } from '@/utils/api';
import { ServerPageProps } from '@/utils/types';

export default async function Home(props: ServerPageProps) {
  const searchParams = await props.searchParams;
  const page = searchParams.page ? +searchParams.page : 1;
  const news = await getNews(page, {
    text: searchParams.text,
    categories: searchParams.categories,
  });

  return (
    <>
      <Searchbar marginBottom="5" />
      <CategoriesPicker marginBottom="8" />
      <ArticleList news={news} marginBottom="8" />
      <Pagination count={news.available} pageSize={NEWS_PER_PAGE} page={page} marginBottom="8" />
    </>
  );
}
