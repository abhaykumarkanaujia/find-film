import { TvList } from "@/components/lists/tv-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function AiringToday({ searchParams }: ListPageProps) {
  return (
    <TvList
      list="airing_today"
      page={(await searchParams)?.page ?? "1"}
      title={pages.tv.airingToday.title}
      description={pages.tv.airingToday.description}
    />
  );
}
