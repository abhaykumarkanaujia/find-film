import Link from "next/link";
import { tmdb } from "@/tmdb/api";
import { WithVideos } from "@/tmdb/api/types";
import { format } from "@/tmdb/utils";

import { MediaBackdrop } from "@/components/media/media-backdrop";
import { MediaDetailView } from "@/components/media/media-detail-view";
import { MediaPoster } from "@/components/media/media-poster";
import { MediaRating } from "@/components/media/media-rating";
import { MediaTrailerDialog } from "@/components/media/media-trailer-dialog";
import { formatValue, joiner } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { MediaWatchProviders } from "@/components/media/media-watch-providers";

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function MoviePage({ params }: MoviePageProps) {
  const {
    id,
    adult,
    title,
    overview,
    genres,
    vote_average,
    vote_count,
    backdrop_path,
    poster_path,
    tagline,
    videos,
    status,
    release_date,
    runtime,
    budget,
    revenue,
    spoken_languages,
    production_companies,
    belongs_to_collection,
    original_title,
    original_language,
    production_countries,
  } = await tmdb.movie.detail<WithVideos>({
    id: (await params).id,
    append: "videos",
  });

  const showOverview = [
    {
      title: "Release Date",
      value: formatValue(release_date, format.date),
    },
    {
      title: "Status",
      value: formatValue(status),
    },
    {
      title: "Original Title",
      value: formatValue(original_title),
    },
    {
      title: "Runtime",
      value: formatValue(runtime, format.runtime),
    },
    {
      title: "Budget",
      value: formatValue(budget, format.currency),
    },
    {
      title: "Revenue",
      value: formatValue(revenue, format.currency),
    },
    {
      title: "Language",
      value: joiner(spoken_languages, "english_name"),
    },
    {
      title: "Original Language",
      value: formatValue(original_language, format.country),
    },
    {
      title: "Production Countries",
      value: joiner(production_countries, "name"),
    },
    {
      title: "Production Companies",
      value: production_companies.map(({ id, name }) => (
        <Link
          key={id}
          href={`/movie/discover?with_companies=${id}`}
          className="mr-1 border-b-2 transition hover:text-foreground"
        >
          {name}
        </Link>
      )),
    },
  ];
  return (
    <MediaDetailView.Root>
      <MediaDetailView.Hero
        className="w-full xl:px-14"
        childrenClassName="md:flex"
      >
        <div>
          <MediaDetailView.Poster className="md:mt-0 xl:mt-0">
            <MediaPoster image={poster_path} alt={title} size="w500" priority />
          </MediaDetailView.Poster>
        </div>

        <div className="space-y-2">
          <MediaDetailView.Genres>
            <MediaRating average={vote_average} count={vote_count} />

            {genres?.map((genre) => (
              <MediaDetailView.Genre className="cursor-pointer" key={genre.id}>
                {genre.name}
              </MediaDetailView.Genre>
            ))}
          </MediaDetailView.Genres>

          <MediaDetailView.Title>{title}</MediaDetailView.Title>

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

      <MediaDetailView.Content className="xl:px-18">
        <section>
          <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
            Overview
          </h2>
          <Table>
            <TableBody>
              {showOverview.map((item) => (
                <TableRow key={item.title}>
                  <TableHead className="w-1/5">{item.title}</TableHead>
                  <TableCell colSpan={2}>{item.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
        <section className="mt-10">
          <MediaWatchProviders id={(await params)?.id} type="movie" />
        </section>
      </MediaDetailView.Content>
    </MediaDetailView.Root>
  );
}
