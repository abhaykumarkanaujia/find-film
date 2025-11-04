import { ArtistList } from "@/components/lists/artist-list";
import { pages } from "@/config";

interface ListPageProps {
  searchParams?: Promise<Record<string, string>>;
}

export default async function Popular({ searchParams }: ListPageProps) {
  return (
    <ArtistList
      list="popular"
      page={(await searchParams)?.page ?? "1"}
      title={pages.artists.root.title}
    />
  );
}
