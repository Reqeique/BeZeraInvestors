import { generateProjectSummary } from "@/ai/flows/project-summary";
import type { Project } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2 } from "lucide-react";

interface AiSummaryProps {
  project: Project;
}

export default async function AiSummary({ project }: AiSummaryProps) {
  // The AI flow is a server action and can be called directly.
  const summaryOutput = await generateProjectSummary(project);

  return (
    <Card className="bg-gradient-to-br from-primary/10 to-background">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Wand2 className="text-primary"/>
          AI Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-base text-foreground/80 italic">
          {summaryOutput.summary}
        </p>
      </CardContent>
    </Card>
  );
}
