"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Search() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search");
  return <div>Search: {search}</div>;
}

export default function Page() {
  return (
    <Suspense>
      <Search />
    </Suspense>
  );
}
