import Link from "next/link";
import { notFound } from "next/navigation";
import { tmdb } from "@/tmdb/api";
import { WithVideos } from "@/tmdb/api/types";
import { format } from "@/tmdb/utils";

import { MediaBackdrop } from "@/components/media/media-backdrop";
import { MediaDetailView } from "@/components/media/media-detail-view";
import { MediaPoster } from "@/components/media/media-poster";
import { MediaRating } from "@/components/media/media-rating";
import { MediaTrailerDialog } from "@/components/media/media-trailer-dialog";

interface TvPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TvDetailPage({ params }: TvPageProps) {
  const {
    id,
    adult,
    name,
    overview,
    backdrop_path,
    poster_path,
    genres,
    vote_average,
    vote_count,
    tagline,
    videos,
  } = await tmdb.tv.detail<WithVideos>({
    id: (await params).id,
    append: "videos",
  });

  if (!id || adult) return notFound();

  return (
    <MediaDetailView.Root>
      <MediaDetailView.Hero
        className="w-full xl:px-14"
        childrenClassName="md:flex"
      >
        <div>
          <MediaDetailView.Poster className="md:mt-0 xl:mt-0">
            <MediaPoster image={poster_path} alt={name} size="w500" priority />
          </MediaDetailView.Poster>
        </div>

        <div className="space-y-4">
          <MediaDetailView.Genres>
            <MediaRating average={vote_average} count={vote_count} />
            {genres?.map((genre) => (
              <Link
                key={genre.id}
                href={`/tv/discover?with_genres=${genre.id}`}
              >
                <MediaDetailView.Genre>{genre.name}</MediaDetailView.Genre>
              </Link>
            ))}
          </MediaDetailView.Genres>

          <MediaDetailView.Title>{name}</MediaDetailView.Title>

          {tagline && (
            <MediaDetailView.Overview>
              &quot;{tagline}&quot;
            </MediaDetailView.Overview>
          )}

          <MediaDetailView.Overview
            dangerouslySetInnerHTML={{ __html: format.content(overview) }}
          />

          <MediaTrailerDialog videos={videos?.results} />
        </div>
      </MediaDetailView.Hero>

      <MediaDetailView.Content>
        {/* <div className="mt-4">{children}</div> */}
      </MediaDetailView.Content>
    </MediaDetailView.Root>
  );
}
