export default function RouteSkeleton() {
  return (
    <div className="route-skeleton" aria-busy="true" aria-label="Loading content...">
      <div className="container skeleton__grid-box">
        <div className="skeleton-shimmer" style={{ width: '160px', height: '24px' }} />
        <div className="skeleton-shimmer" style={{ width: '65%', height: '56px' }} />
        <div className="skeleton-shimmer" style={{ width: '82%', height: '22px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '16px', marginTop: '16px' }}>
          <div className="skeleton-shimmer" style={{ height: '160px' }} />
          <div className="skeleton-shimmer" style={{ height: '160px' }} />
          <div className="skeleton-shimmer" style={{ height: '160px' }} />
        </div>
      </div>
    </div>
  );
}
