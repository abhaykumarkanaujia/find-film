import { ComponentProps } from "react";
import Link from "next/link";
import { navigation, siteConfig } from "@/config";
import { Bug } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 border-t bg-background">
      <div className="container flex flex-col lg:flex-row">
        <div className="px-2 py-8 pt-12 text-muted-foreground md:p-12">
          <Link href="/">
            <h1 className="text-xl font-semibold tracking-tight text-foreground cursor-pointer">
              <span className="font-bold text-primary">Find</span> Film
            </h1>
          </Link>
        </div>

        <div className="flex-1 p-12 px-2 py-8 md:p-12">
          <div className="flex flex-col justify-between gap-12 xl:flex-row xl:items-center">
            <div className="text-sm text-muted-foreground">
              <p>
                This project is created solely for learning purposes. It uses
                the TMDB API (not endorsed or certified by TMDB) and references
                multiple open-source repositories for guidance..
              </p>

              <p></p>
            </div>
            <div className="hidden gap-2 md:flex">
              <a
                href={siteConfig.links.github}
                className={buttonVariants({ variant: "outline" })}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icons.Github className="inline size-4 fill-current align-middle md:mr-2" />
                <span className="sr-only md:not-sr-only">My Github</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
