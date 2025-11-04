import { TrendList } from "@/components/lists/trend-list";
import { pages } from "@/config";

interface TrendingPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function TrendingPage({
  searchParams,
}: TrendingPageProps) {
  return (
    <TrendList
      type="movie"
      time="day"
      title="Trending Movies"
      description={pages.trending.movie.description}
      page={(await searchParams)?.page ?? "1"}
    />
  );
}
