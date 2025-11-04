import { MovieList } from "@/components/lists/movie-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function NowPlaying({ searchParams }: ListPageProps) {
  return (
    <MovieList
      list="now_playing"
      page={(await searchParams)?.page ?? "1"}
      title={pages.movie.nowPlaying.title}
      description={pages.movie.nowPlaying.description}
    />
  );
}
