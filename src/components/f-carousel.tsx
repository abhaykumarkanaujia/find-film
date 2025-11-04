"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  MovieWithMediaType,
  PersonWithMediaType,
  TvShowWithMediaType,
} from "@/tmdb/models";
import { ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { TvCard } from "./cards/tv";
import { ArtistCard } from "./cards/artist";
import { MovieCard } from "./cards/movie";

interface FCarouselProps {
  title?: string;
  link?: string;
  items: MovieWithMediaType[] | TvShowWithMediaType[] | PersonWithMediaType[];
  type: "movie" | "tv" | "person";
}

export const FCarousel: React.FC<FCarouselProps> = ({ title, link, items }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setTotal(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  function nextSlide() {
    api?.scrollNext();
  }

  function previousSlide() {
    api?.scrollPrev();
  }

  return (
    <Carousel opts={{ dragFree: true }} setApi={setApi}>
      <div className="mb-4 flex items-center justify-between gap-4 md:justify-start">
        <div className="flex gap-2 items-baseline">
          <h2 className="font-medium md:text-lg">{title}</h2>
          <h2 className="mr-4 md:text-lg text-muted-foreground">
            (<span className="font-bold text-foreground">{current}</span>
            <span> / </span>
            <span>{total}</span>)
          </h2>
        </div>

        {link && (
          <Link
            href={link}
            className={cn(
              buttonVariants({ size: "sm", variant: "link" }),
              "ml-auto"
            )}
            prefetch={false}
          >
            See More <ChevronRight className="size-4" />
          </Link>
        )}
      </div>

      <div className="relative">
        {/* Left button */}
        {current > 1 && (
          <Button
            onClick={previousSlide}
            size="icon"
            variant="outline"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm shadow-sm hover:bg-background"
          >
            <ChevronsLeft className="size-4" />
            <span className="sr-only">Previous</span>
          </Button>
        )}

        {/* Carousel content */}
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              {item.media_type === "tv" ? (
                <TvCard key={item.id} {...item} />
              ) : item.media_type === "person" ? (
                <ArtistCard key={item.id} {...item} />
              ) : (
                <MovieCard key={item.id} {...item} />
              )}
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Right button */}
        {current < total && (
          <Button
            onClick={nextSlide}
            size="icon"
            variant="outline"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm shadow-sm hover:bg-background"
          >
            <ChevronsRight className="size-4" />
            <span className="sr-only">Next</span>
          </Button>
        )}
      </div>
    </Carousel>
  );
};
