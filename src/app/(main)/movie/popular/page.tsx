import { MovieList } from "@/components/lists/movie-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}
export default async function Popular({ searchParams }: ListPageProps) {
  return (
    <MovieList
      list="popular"
      page={(await searchParams)?.page ?? "1"}
      title={pages.movie.popular.title}
      description={pages.movie.popular.description}
    />
  );
}
