import { MovieList } from "@/components/lists/movie-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function TopRated({ searchParams }: ListPageProps) {
  return (
    <MovieList
      list="top_rated"
      page={(await searchParams)?.page ?? "1"}
      title={pages.movie.topRated.title}
      description={pages.movie.topRated.description}
    />
  );
}
