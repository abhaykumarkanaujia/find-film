import { TvList } from "@/components/lists/tv-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function TopRated({ searchParams }: ListPageProps) {
  return (
    <TvList
      list="top_rated"
      page={(await searchParams)?.page ?? "1"}
      title={pages.tv.topRated.title}
      description={pages.tv.topRated.description}
    />
  );
}
