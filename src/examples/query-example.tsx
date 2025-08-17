import { useSites } from "../hooks/use-sites";

// Example component showing how to use the new query hook
const SitesComponent = () => {
  const { sites, isLoading, isError, error } = useSites();

  if (isLoading) {
    return <div>Loading sites...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  return (
    <div>
      <h2>Sites ({sites?.length || 0})</h2>
      {sites?.map(site => (
        <div key={site.id}>
          <p>Site {site.id}: {site.address}</p>
        </div>
      ))}
    </div>
  );
};

export default SitesComponent;