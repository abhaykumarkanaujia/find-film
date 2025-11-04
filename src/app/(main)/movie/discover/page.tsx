import { cookies } from "next/headers";
import { pages } from "@/config";
import { tmdb } from "@/tmdb/api";
import { SortByType } from "@/tmdb/api/types";
import { DiscoverSort } from "@/components/discover/discover-sort";
import { MovieCard } from "@/components/cards/movie";
import { ListPagination } from "@/components/lists/list-pagination";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function Discover({ searchParams }: ListPageProps) {
  const region = (await cookies()).get("region")?.value ?? "US";

  const {
    results: movies,
    page: currentPage,
    total_pages: totalPages,
  } = await tmdb.discover.movie({
    watch_region: region,
    page: (await searchParams)?.page,
    sort_by: (await searchParams)?.sort_by as SortByType,
  });

  return (
    <div className="container space-y-8">
      <div className="md:mb-6 md:mt-6">
        <h1 className="mb-2 text-2xl font-medium">
          {pages.movie.discover.title}
        </h1>
        <p className="max-w-3xl text-muted-foreground">
          {pages.movie.discover.description}
        </p>
      </div>

      <div className="flex justify-end gap-2">
        <DiscoverSort type="movie" />
      </div>

      {movies.length ? (
        <div className="grid-list">
          {movies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      ) : (
        <div className="container flex justify-center pb-[30dvh]">
          <div className="text-center">
            <h1 className="text-2xl">
              No movies found for the selected filters.
            </h1>
            <p className="text-muted-foreground">
              Try removing some of the filters to get more results.
            </p>
          </div>
        </div>
      )}

      {movies?.length > 0 && (
        <ListPagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </div>
  );
}
