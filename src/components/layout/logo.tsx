import Link from "next/link";
import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline group", className)}>
      <div className="p-1.5 bg-primary/20 text-primary rounded-lg group-hover:bg-primary/30 transition-colors">
        <Leaf className="h-5 w-5" />
      </div>
      <span className="text-foreground">BeZera</span>
    </Link>
  );
}
