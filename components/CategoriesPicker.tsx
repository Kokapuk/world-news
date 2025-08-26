'use client';

import updateSearchParams from '@/utils/updateSearchParams';
import { Checkbox, Stack, StackProps } from '@chakra-ui/react';
import { debounce } from 'lodash';
import capitalize from 'lodash/capitalize';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useRouter, useSearchParams } from 'next/navigation';
import { RefAttributes, useMemo, useState } from 'react';

export const CATEGORIES = [
  'politics',
  'sports',
  'business',
  'technology',
  'entertainment',
  'health',
  'science',
  'lifestyle',
  'travel',
  'culture',
  'education',
  'environment',
] as const;

export type Category = (typeof CATEGORIES)[number];

export type CategoriesPickerProps = StackProps & RefAttributes<HTMLDivElement>;

export default function CategoriesPicker(props: CategoriesPickerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pickedCategories, setPickedCategories] = useState<Category[]>(
    () => (searchParams.get('categories')?.split(',') as Category[]) ?? []
  );

  const applySearchParams = useMemo(
    () =>
      debounce((pickedCategories: Category[], router: AppRouterInstance) => {
        updateSearchParams((searchParams) => {
          if (!pickedCategories.length) {
            searchParams.delete('categories');
          } else {
            searchParams.set('categories', pickedCategories.join(','));
          }
        }, router);
      }, 250),
    []
  );

  const toggleCategory = (category: Category, toggled: boolean) => {
    setPickedCategories((prev) => {
      let newCategories: Category[] = [];

      if (toggled) {
        newCategories = [...prev, category];
      } else {
        newCategories = prev.filter((prevCategory) => prevCategory !== category);
      }

      applySearchParams(newCategories, router);
      return newCategories;
    });
  };

  return (
    <Stack
      direction="row"
      overflow="auto"
      gap="8"
      scrollbarWidth="thin"
      paddingBottom="1"
      scrollbarColor="transparent transparent"
      _hover={{ scrollbarColor: 'unset' }}
      {...props}
    >
      {CATEGORIES.map((category) => (
        <Checkbox.Root
          key={category}
          checked={pickedCategories.includes(category)}
          onCheckedChange={(e) => toggleCategory(category, !!e.checked)}
        >
          <Checkbox.HiddenInput />
          <Checkbox.Control />
          <Checkbox.Label>{capitalize(category)}</Checkbox.Label>
        </Checkbox.Root>
      ))}
    </Stack>
  );
}
