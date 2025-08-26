'use client';

import updateSearchParams from '@/utils/updateSearchParams';
import { Group, GroupProps, IconButton, Input, InputGroup } from '@chakra-ui/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RefAttributes, useImperativeHandle, useRef, useState } from 'react';
import { FaMagnifyingGlass, FaPaperPlane, FaX } from 'react-icons/fa6';

export type SearchbarProps = GroupProps & RefAttributes<HTMLFormElement>;

export default function Searchbar({ ref, ...props }: SearchbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('text') ?? '');
  const form = useRef<HTMLFormElement>(null);

  useImperativeHandle(ref, () => form.current!, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    updateSearchParams((searchParams) => {
      if (!query) {
        searchParams.delete('text');
      } else {
        searchParams.set('text', query);
      }
    }, router);
  };

  return (
    <Group
      ref={form as any}
      /* ^^^ Chakra doesn't provide typed attributes for as="" */
      as="form"
      onSubmit={handleSubmit}
      attached
      width="100%"
      {...props}
    >
      <InputGroup
        startElement={<FaMagnifyingGlass />}
        endElement={
          !!query && (
            <IconButton onClick={() => setQuery('')} variant="ghost" borderRadius="full" size="xs">
              <FaX />
            </IconButton>
          )
        }
      >
        <Input placeholder="Search" value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
      </InputGroup>
      <IconButton type="submit">
        <FaPaperPlane />
      </IconButton>
    </Group>
  );
}
