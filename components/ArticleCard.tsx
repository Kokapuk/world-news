import { Article } from '@/utils/types';
import { Button, Card, Image, Stack, Tag, Text } from '@chakra-ui/react';
import Link from 'next/link';

export type ArticleCardProps = { article: Article };

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card.Root>
      <Card.Body>
        <Stack direction="row" gap="8">
          <Stack width='100%'>
            <Card.Title>{article.title}</Card.Title>
            {!!article.summary && <Card.Description>{article.summary}</Card.Description>}
          </Stack>
          <Image src={article.image} loading="lazy" alt={article.title} width="36" height="36" objectFit="contain" />
        </Stack>
      </Card.Body>
      <Card.Footer alignItems="center">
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
        <Link href={`/${article.id}`} style={{ display: 'flex', marginLeft: 'auto' }}>
          <Button>Read more</Button>
        </Link>
      </Card.Footer>
    </Card.Root>
  );
}
