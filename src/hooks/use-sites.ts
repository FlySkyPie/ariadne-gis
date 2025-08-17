import { useSitesQuery } from "../queries/sites";
import type { ISite } from "../models/site";

export const useSites = () => {
  const { data, isLoading, isError, error } = useSitesQuery();
  
  return {
    sites: data,
    isLoading,
    isError,
    error
  };
};
