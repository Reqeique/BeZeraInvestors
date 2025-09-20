import { getProjectById } from "@/lib/actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { MapPin, Calendar, Target, DollarSign, Percent, Leaf } from "lucide-react";
import { Suspense } from "react";
import AiSummary from "@/components/ai-summary";
import InvestModal from "@/components/invest/invest-modal";
import { ProgressBar } from "@/components/progress-bar";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const stats = [
    { icon: Calendar, label: "Term", value: `${project.termMonths} months` },
    { icon: Target, label: "Expected Yield", value: `${project.expectedYieldTons} tons` },
    { icon: Percent, label: "Profit Share", value: `${project.profitSharePct}%` },
    { icon: DollarSign, label: "Min. Investment", value: `${project.minContributionETB.toLocaleString()} ETB` },
  ];

  return (
    <div className="container mx-auto max-w-6xl py-8 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="mb-6">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-2">
              {project.title}
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{project.region}, {project.location.woreda}</span>
              </div>
              <Badge variant="outline" className="capitalize text-sm">{project.status.replace('_', ' ')}</Badge>
            </div>
          </div>
          
          <Carousel className="w-full mb-8 rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {project.media.map((mediaItem, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video relative">
                    <Image 
                      src={mediaItem.url} 
                      alt={`${project.title} - image ${index + 1}`} 
                      fill 
                      className="object-cover"
                      data-ai-hint={mediaItem.hint}
                      sizes="100vw"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          <Card className="mb-8 bg-card/50">
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Leaf className="text-primary"/>
                Project Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-foreground/80">
                {project.description}
              </p>
            </CardContent>
          </Card>
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-24 space-y-8">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Investment Progress</CardTitle>
                </CardHeader>
                <CardContent>
                    <ProgressBar current={project.fundedAmountETB} goal={project.fundingGoalETB} />
                    <InvestModal project={project} />
                </CardContent>
            </Card>

            <Suspense fallback={<Card><CardContent><div className="h-48 animate-pulse rounded-md bg-muted" /></CardContent></Card>}>
              <AiSummary project={project} />
            </Suspense>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Key Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <stat.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="font-semibold text-lg">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}
