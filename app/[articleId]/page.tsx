import { getArticle } from '@/utils/api';
import { ServerPageProps } from '@/utils/types';
import { Heading, Image, Stack, Tag, Text } from '@chakra-ui/react';

// Use generateMetadata here (didn't implement that as there is to few requests quota)

export default async function ArticlePage(props: ServerPageProps) {
  const params = await props.params;
  const article = await getArticle(+params.articleId);

  return (
    <Stack>
      <Heading as="h1">{article.title}</Heading>
      <Stack direction="row" alignItems="center">
        <Text fontSize="xs" color="gray.400">
          {article.publish_date}
        </Text>
        {!!article.author && (
          <Text fontSize="xs" color="gray.400">
            {article.author}
          </Text>
        )}
        {!!article.category && (
          <Tag.Root>
            <Tag.Label>{article.category}</Tag.Label>
          </Tag.Root>
        )}
      </Stack>
      <Image src={article.image} width="100%" marginBlock="6" />
      <Text>{article.text}</Text>
    </Stack>
  );
}
