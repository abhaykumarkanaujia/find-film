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
      type="tv"
      time="day"
      title="Trending TV Shows"
      description={pages.trending.tv.description}
      page={(await searchParams)?.page ?? "1"}
    />
  );
}
