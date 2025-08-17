import type { AxiosResponse } from 'axios';
import type { ISite } from '../models/site';
import { client } from './client';
import { API_PATHS } from './paths';

// Generic wrapper to convert axios calls to query functions
export const createQueryFn = <T>(fn: () => Promise<AxiosResponse<T>>) => {
  return async (): Promise<T> => {
    const response = await fn();
    return response.data;
  };
};

// Site API wrappers
export const siteApi = {
  // Get all sites
  getSites: createQueryFn<ISite[]>(() => 
    client.get(API_PATHS.sites.list)
  ),
  
  // Get site by ID
  getSite: (siteId: number) => createQueryFn<ISite>(() => 
    client.get(API_PATHS.sites.detail(siteId))
  ),
};