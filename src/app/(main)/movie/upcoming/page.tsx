import { MovieList } from "@/components/lists/movie-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function Upcoming({ searchParams }: ListPageProps) {
  return (
    <MovieList
      list="upcoming"
      page={(await searchParams)?.page ?? "1"}
      title={pages.movie.upcoming.title}
      description={pages.movie.upcoming.description}
    />
  );
}
