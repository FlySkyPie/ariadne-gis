import { useQuery } from "@tanstack/react-query";

import { siteApi } from "../api/wrappers";
import { API_PATHS } from "../api/paths";
import type { ISite } from "../models/site";

// Query keys for sites
export const sitesQueryKeys = {
  all: ["sites"] as const,
  lists: () => [...sitesQueryKeys.all, "list"] as const,
  list: () => [...sitesQueryKeys.lists()] as const,
  details: () => [...sitesQueryKeys.all, "detail"] as const,
  detail: (siteId: number) => [...sitesQueryKeys.details(), siteId] as const,
};

// Query hook for fetching all sites
export const useSitesQuery = () => {
  return useQuery<ISite[], Error>({
    queryKey: sitesQueryKeys.list(),
    queryFn: siteApi.getSites,
  });
};

// Query hook for fetching a single site by ID
export const useSiteQuery = (siteId: number) => {
  return useQuery<ISite, Error>({
    queryKey: sitesQueryKeys.detail(siteId),
    queryFn: siteApi.getSite(siteId),
    enabled: !!siteId,
  });
};