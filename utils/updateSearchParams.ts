import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export default (update: (searchParams: URLSearchParams) => void, router: AppRouterInstance) => {
  const pathname = location.pathname;

  const oldSearchParams = location.search.replace('?', '');
  const newSearchParams = new URLSearchParams(oldSearchParams);

  update(newSearchParams);

  const stringNewSearchParams = newSearchParams.toString();
  const newUrl = `${pathname}${stringNewSearchParams ? `?${stringNewSearchParams}` : ''}`;

  const stringOldSearchParams = oldSearchParams;
  const oldUrl = `${pathname}${stringOldSearchParams ? `?${stringOldSearchParams}` : ''}`;

  if (newUrl !== oldUrl) {
    router.push(newUrl);
  }
};
