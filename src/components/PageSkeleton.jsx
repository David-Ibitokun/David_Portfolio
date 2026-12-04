import { Skeleton, SkeletonText } from './Skeleton.jsx';

export default function PageSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="px-5 py-24 md:px-6"
    >
      <span className="sr-only">Loading page</span>
      <div className="mx-auto max-w-[1200px]">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-3 h-10 w-72 max-w-full" />
        <Skeleton className="mt-5 h-4 w-full max-w-xl" />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {[0, 1].map((index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low"
            >
              <Skeleton className="h-60 rounded-none" />
              <div className="flex flex-col gap-4 p-6">
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20 rounded" />
                  <Skeleton className="h-6 w-24 rounded" />
                </div>
                <Skeleton className="h-7 w-3/4" />
                <SkeletonText lines={3} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
