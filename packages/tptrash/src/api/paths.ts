// API endpoint paths
export const API_PATHS = {
  sites: {
    list: "/sites",
    detail: (siteId: number | string) => `/sites/${siteId}`,
  },
} as const;

// Type for API paths
export type ApiPath = typeof API_PATHS;