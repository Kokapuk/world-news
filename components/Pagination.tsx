'use client';

import { ButtonGroup, Pagination as ChakraPagination } from '@chakra-ui/react';
import { RefAttributes, useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import PaginationLink from './PaginationLink';

export type PaginationProps = { count: number; pageSize: number; page: number } & Omit<
  ChakraPagination.RootProps,
  'count' | 'pageSize' | 'page'
> &
  RefAttributes<HTMLDivElement>;

export default function Pagination(props: PaginationProps) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return null;
  }

  const buildPaginationUrl = (page: number) => {
    const searchParams = new URLSearchParams(location.search);

    if (page === 1) {
      searchParams.delete('page');
    } else {
      searchParams.set('page', page.toString());
    }

    const stringSearchParams = searchParams.toString();

    return `${location.pathname}${stringSearchParams ? `?${stringSearchParams}` : ''}`;
  };

  return (
    <ChakraPagination.Root {...props}>
      <ButtonGroup variant="ghost" size="sm">
        <ChakraPagination.PrevTrigger asChild>
          <PaginationLink href={buildPaginationUrl(props.page - 1)}>
            <FaChevronLeft />
          </PaginationLink>
        </ChakraPagination.PrevTrigger>

        <ChakraPagination.Items
          render={(page) => <PaginationLink href={buildPaginationUrl(page.value)}>{page.value}</PaginationLink>}
        />

        <ChakraPagination.NextTrigger asChild>
          <PaginationLink href={buildPaginationUrl(props.page + 1)}>
            <FaChevronRight />
          </PaginationLink>
        </ChakraPagination.NextTrigger>
      </ButtonGroup>
    </ChakraPagination.Root>
  );
}
