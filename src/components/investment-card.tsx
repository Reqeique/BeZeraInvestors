import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Investment } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface InvestmentCardProps {
  investment: Investment;
}

const statusStyles: { [key in Investment['paymentStatus']]: string } = {
  succeeded: "bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800",
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800",
  failed: "bg-red-100 text-red-800 border-red-200 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800",
  refunded: "bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 dark:bg-gray-900/50 dark:text-gray-300 dark:border-gray-800",
};


export default function InvestmentCard({ investment }: InvestmentCardProps) {
  const { projectTitle, projectId, amountETB, paymentStatus, createdAt } = investment;
  const createdDate = new Date(createdAt);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
          <div>
            <CardTitle className="font-headline text-2xl mb-1">{projectTitle}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Invested on {createdDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Badge className={cn("text-sm capitalize w-fit sm:w-auto", statusStyles[paymentStatus])}>
            {paymentStatus}
          </Badge>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
            <div>
                 <p className="text-sm text-muted-foreground">Amount Invested</p>
                 <p className="text-3xl font-bold text-primary">{amountETB.toLocaleString()} <span className="text-xl font-sans text-muted-foreground">ETB</span></p>
            </div>
            <Button asChild variant="ghost">
                <Link href={`/projects/${projectId}`}>
                    View Project
                    <ArrowRight className="ml-2 h-4 w-4"/>
                </Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
