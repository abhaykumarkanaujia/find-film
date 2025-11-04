"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Movie } from "@/tmdb/models";
import { ArrowRight } from "lucide-react";

import { cn, getRandomItems } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MediaBackdrop } from "@/components/media/media-backdrop";

interface MovieHeroProps {
  movies: Movie[];
  label: string;
  count?: number;
  priority?: boolean;
}

export const MovieHero: React.FC<MovieHeroProps> = ({
  movies,
  label,
  count = 1,
  priority,
}) => {
  const [mounted, setMounted] = useState(false);
  const items = getRandomItems(movies, count);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <Skeleton className="h-hero relative w-full" />;

  return items.map((item) => (
    <div className="h-hero relative" key={item.id}>
      <MediaBackdrop
        image={item.backdrop_path}
        alt={item.title}
        priority={priority}
        className="md:hidden"
        size="w1280"
      />
      <MediaBackdrop
        image={item.backdrop_path}
        alt={item.title}
        priority={priority}
        className="hidden md:block"
      />

      <div className="overlay">
        <div
          className={cn(
            "max-w-3xl space-y-4 p-4 pb-8 text-start md:p-14",
            count === 1 && "text-center mx-auto"
          )}
        >
          <Badge className="select-none absolute top-6 left-5">{label}</Badge>

          <h1 className="line-clamp-2 text-xl font-medium leading-tight tracking-tighter md:text-4xl">
            {item.title}
          </h1>
          <p className="line-clamp-3 text-sm text-muted-foreground md:text-lg">
            {item.overview}
          </p>

          <div
            className={cn(
              "flex flex-col items-center justify-start gap-4 md:flex-row",
              count === 1 && "justify-center"
            )}
          >
            <Link
              href={`/movie/${item.id}`}
              className={buttonVariants({
                size: "lg",
                variant: "default",
              })}
            >
              See More <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  ));
};
