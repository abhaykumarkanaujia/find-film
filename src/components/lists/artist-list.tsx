import { notFound } from "next/navigation";
import { tmdb } from "@/tmdb/api";
import { PersonListType } from "@/tmdb/api/types";
import { ArtistCard } from "../cards/artist";
import { ListPagination } from "./list-pagination";

interface ArtistListProps {
  list: PersonListType;
  page: string;
  title?: string;
  description?: string;
}

export const ArtistList: React.FC<ArtistListProps> = async ({
  list,
  page,
  title,
  description,
}) => {
  const {
    results: people,
    total_pages: totalPages,
    page: currentPage,
  } = await tmdb.person.list({
    list,
    page,
  });

  if (!people?.length) {
    return notFound();
  }

  return (
    <div className="container space-y-8">
      <div className="md:mb-6 md:mt-6">
        <h1 className="mb-2 text-2xl font-medium">{title}</h1>
        {description && (
          <p className="max-w-3xl text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="grid-list">
        {people.map((movie) => (
          <ArtistCard key={movie.id} {...movie} />
        ))}
      </div>

      <ListPagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
};
