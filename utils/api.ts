import { pickBy } from 'lodash';
import { Article, ListResponse } from './types';

export const NEWS_PER_PAGE = 10;
const NEWS_API_BASE_URL = 'https://api.worldnewsapi.com';

export const getNews = async (page: number, otherParams: { text?: string; categories?: string }) => {
  const response = await fetch(
    `${NEWS_API_BASE_URL}/search-news?${new URLSearchParams(
      pickBy(
        {
          ...otherParams,
          offset: (page * (NEWS_PER_PAGE - 1)).toString(),
          number: NEWS_PER_PAGE.toString(),
          sort: 'publish-time',
          'sort-direction': 'DESC',
          'api-key': process.env.NEWS_API_KEY ?? '',
          language: 'en',
        },
        (value) => !!value
      )
    ).toString()}`
  );

  const data: ListResponse & { news: Article[] } = await response.json();
  return data;
};

export const getArticle = async (id: number) => {
  const response = await fetch(
    `${NEWS_API_BASE_URL}/retrieve-news?${new URLSearchParams(
      pickBy(
        {
          ids: id.toString(),
          'api-key': process.env.NEWS_API_KEY ?? '',
        },
        (value) => !!value
      )
    ).toString()}`
  );

  const data: Article = (await response.json()).news[0];
  return data;
};
