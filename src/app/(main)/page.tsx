import { FCarousel } from "@/components/f-carousel";
import { MovieHero } from "@/components/movie-hero";
import { TvHero } from "@/components/tv-hero";
import { tmdb } from "@/tmdb/api";

export default async function Home() {
  const { results: movies } = await tmdb.trending.movie({
    time: "day",
    page: "1",
  });

  const { results: tvShows } = await tmdb.trending.tv({
    time: "day",
    page: "1",
  });

  return (
    <section className="container space-y-8">
      <MovieHero movies={movies} label="Trending" priority />

      <div className="grid gap-4 md:grid-cols-2">
        <MovieHero movies={movies.slice(0, 10)} label="Trending" count={2} />
        <MovieHero movies={movies.slice(10, 20)} label="Trending" count={2} />
      </div>

      <FCarousel
        type="movie"
        title="Trending Movies"
        link="/trending/movie"
        items={movies}
      />

      <FCarousel
        type="tv"
        title="Trending TV Shows"
        link="/trending/tv"
        items={tvShows}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <TvHero tvShows={tvShows.slice(0, 10)} label="Trending" count={2} />
        <TvHero tvShows={tvShows.slice(10, 20)} label="Trending" count={4} />
      </div>
    </section>
  );
}
