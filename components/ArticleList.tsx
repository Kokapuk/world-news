import { Article, ListResponse } from '@/utils/types';
import { Stack, StackProps } from '@chakra-ui/react';
import { RefAttributes } from 'react';
import ArticleCard from './ArticleCard';

export type ArticleListProps = { news: ListResponse & { news: Article[] } } & StackProps &
  RefAttributes<HTMLDivElement>;

export default function ArticleList({ news, ...props }: ArticleListProps) {
  return (
    <Stack gap="10" {...props}>
      {news.news.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </Stack>
  );
}
