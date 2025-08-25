import { useSitesQuery } from "../queries/sites";

/**
 * @deprecated Using `useSitesQuery` instead.
 */
export const useSites = () => {
  const { data, isLoading, isError, error } = useSitesQuery();
  
  return {
    sites: data,
    isLoading,
    isError,
    error
  };
};
