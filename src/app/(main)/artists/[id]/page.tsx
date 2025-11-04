import { notFound } from "next/navigation";
import { tmdb } from "@/tmdb/api";
import { WithCombinedCredits, WithImages } from "@/tmdb/api/types";
import { format } from "@/tmdb/utils";
import { formatValue, getPersonHighlights } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MediaBackdrop } from "@/components/media/media-backdrop";
import { MediaDetailView } from "@/components/media/media-detail-view";
import { MediaImages } from "@/components/media/media-images";
import { MediaPoster } from "@/components/media/media-poster";
import { MovieCard } from "@/components/cards/movie";
import { TvCard } from "@/components/cards/tv";

interface DetailProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Detail({ params }: DetailProps) {
  const {
    id,
    adult,
    name,
    profile_path,
    biography,
    birthday,
    place_of_birth,
    images: { profiles },
    known_for_department: department,
    combined_credits: { cast, crew },
  } = await tmdb.person.detail<WithCombinedCredits & WithImages>({
    id: (await params)?.id,
    append: "combined_credits,images",
  });

  if (!id || adult) return notFound();

  const { highlights, hero } = getPersonHighlights({
    cast,
    crew,
    department,
  });

  const info = [birthday && format.date(birthday), place_of_birth]
    .filter(Boolean)
    .join(" — ");

  return (
    <MediaDetailView.Root>
      <MediaDetailView.Hero
        className="w-full xl:px-14"
        childrenClassName="md:flex"
      >
        <div>
          <MediaDetailView.Poster className="md:mt-0 xl:mt-0">
            <MediaPoster image={profile_path} alt={name} size="w500" priority />
          </MediaDetailView.Poster>
        </div>

        <div className="space-y-4">
          <MediaDetailView.Title>{name}</MediaDetailView.Title>
          <MediaDetailView.Overview>{info}</MediaDetailView.Overview>
          <MediaDetailView.Overview
            dangerouslySetInnerHTML={{
              __html: formatValue(biography, format.content),
            }}
          />
        </div>
      </MediaDetailView.Hero>

      <MediaDetailView.Content>
        <section className="mb-5">
          <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
            {name}'s Known For
          </h2>
          {highlights.length > 0 ? (
            <div className="grid-list">
              {highlights?.map((item) =>
                item.media_type === "movie" ? (
                  <MovieCard key={item.id} {...item} />
                ) : (
                  <TvCard key={item.id} {...item} />
                )
              )}
            </div>
          ) : (
            <div className="empty-box">No credits</div>
          )}
        </section>
        <section>
          <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
            {name}'s Images
          </h2>
          <MediaImages profiles={profiles} />
        </section>
      </MediaDetailView.Content>
    </MediaDetailView.Root>
  );
}
