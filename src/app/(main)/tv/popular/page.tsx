import { TvList } from "@/components/lists/tv-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function Popular({ searchParams }: ListPageProps) {
  return (
    <TvList
      list="popular"
      page={(await searchParams)?.page ?? "1"}
      title={pages.tv.popular.title}
      description={pages.tv.popular.description}
    />
  );
}
