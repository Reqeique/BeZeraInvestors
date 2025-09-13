import { getUserInvestments } from "@/lib/actions";
import InvestmentCard from "@/components/investment-card";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const MOCK_USER_ID = "user-investor-01";

async function InvestmentsList() {
    const investments = await getUserInvestments(MOCK_USER_ID);

    if (investments.length === 0) {
        return (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-semibold">No Investments Yet</h3>
                <p className="text-muted-foreground mt-2">Start by browsing projects and making your first investment.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {investments.map(investment => (
                <InvestmentCard key={investment.id} investment={investment} />
            ))}
        </div>
    );
}

function InvestmentsSkeleton() {
    return (
        <div className="space-y-6">
            {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <Skeleton className="h-6 w-48 mb-2" />
                            <Skeleton className="h-4 w-32" />
                        </div>
                        <Skeleton className="h-8 w-24" />
                    </div>
                    <div className="mt-4">
                        <Skeleton className="h-10 w-36" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default function PortfolioPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          My Portfolio
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Track your investments and their performance.
        </p>
      </div>
      
      <Suspense fallback={<InvestmentsSkeleton />}>
        <InvestmentsList />
      </Suspense>
    </div>
  );
}
