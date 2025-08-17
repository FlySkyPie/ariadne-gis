# Query Hooks

This directory contains all React Query hooks for data fetching in the application.

## Structure

- `sites.ts` - Query hooks for site-related data
- Each file contains query hooks for a specific domain/entity

## Usage

### Basic Usage

```typescript
import { useSites } from "../hooks/use-sites";

const MyComponent = () => {
  const { sites, isLoading, isError, error } = useSites();
  
  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      {sites?.map(site => (
        <div key={site.id}>{site.address}</div>
      ))}
    </div>
  );
};
```

### Direct Query Hook Usage

```typescript
import { useSitesQuery } from "./sites";

const MyComponent = () => {
  const { data: sites, isLoading, isError } = useSitesQuery();
  // ...
};
```

## Query Keys

Each query file exports query keys for manual cache management:

```typescript
import { sitesQueryKeys } from "./sites";

// Invalidate all sites queries
queryClient.invalidateQueries({ queryKey: sitesQueryKeys.all });
```

## API Integration

API calls are handled through the axios wrapper in `src/api/wrappers.ts` which converts axios promises to React Query compatible functions.

API paths are centralized in `src/api/paths.ts`.