import { TvList } from "@/components/lists/tv-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function OnTheAir({ searchParams }: ListPageProps) {
  return (
    <TvList
      list="on_the_air"
      page={(await searchParams)?.page ?? "1"}
      title={pages.tv.onTheAir.title}
      description={pages.tv.onTheAir.description}
    />
  );
}
