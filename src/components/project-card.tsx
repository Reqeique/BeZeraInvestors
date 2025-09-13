import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/types";
import { ProgressBar } from "./progress-bar";
import { MapPin, Sprout } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const {
    id,
    title,
    region,
    coverImage,
    minContributionETB,
    fundedAmountETB,
    fundingGoalETB,
  } = project;

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-xl h-full">
      <CardHeader className="p-0">
        <Link href={`/projects/${id}`} aria-label={`View project: ${title}`}>
          <div className="aspect-video relative">
            <Image
              src={coverImage.url}
              alt={title}
              fill
              className="object-cover"
              data-ai-hint={coverImage.hint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-grow flex flex-col">
        <div className="flex-grow">
          <div className="flex items-center text-sm text-muted-foreground mb-2 gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{region}</span>
          </div>
          <CardTitle className="font-headline text-2xl mb-4 leading-tight">
             <Link href={`/projects/${id}`} className="hover:text-primary transition-colors">{title}</Link>
          </CardTitle>
          <div className="flex items-center text-lg font-semibold text-foreground mb-4 gap-2">
            <Sprout className="w-5 h-5 text-primary" />
            <span>
              {minContributionETB.toLocaleString()} ETB Min. Investment
            </span>
          </div>
        </div>
        <div className="mt-auto">
          <ProgressBar current={fundedAmountETB} goal={fundingGoalETB} />
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full" size="lg">
          <Link href={`/projects/${id}`}>Invest Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
