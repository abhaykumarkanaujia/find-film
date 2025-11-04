import { Suspense } from "react";
import { Menu } from "./menu";
import { Nav } from "./nav";
import { Skeleton } from "./ui/skeleton";
import { SearchInput } from "./search-input";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-14 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/">
          <h1 className="text-xl font-semibold tracking-tight text-foreground cursor-pointer">
            <span className="font-bold text-primary">Find</span> Film
          </h1>
        </Link>

        <div className="flex justify-end gap-2 max-lg:hidden">
          <Suspense fallback={<Skeleton className="h-10 w-60" />}>
            <SearchInput />
          </Suspense>
          <Nav />
        </div>

        <div className="lg:hidden ml-auto">
          <Menu />
        </div>
      </div>
    </header>
  );
}
