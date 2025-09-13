import { getProjects } from "@/lib/actions";
import ProjectCard from "@/components/project-card";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

async function ProjectsGrid() {
  const projects = await getProjects({ status: "open" });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

function ProjectsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 6 }).map((_, i) => (
         <div key={i} className="rounded-lg border bg-card text-card-foreground shadow-sm">
           <div className="p-6">
              <Skeleton className="h-64 w-full mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2 mb-4" />
              <Skeleton className="h-10 w-full" />
           </div>
         </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Invest in Growth
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse and invest in promising agricultural projects across Ethiopia. Your contribution empowers farmers and yields shared returns.
        </p>
      </div>

      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectsGrid />
      </Suspense>
    </div>
  );
}
