"use client";

import { useState, useTransition, useActionState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Project, Investment } from "@/lib/types";
import { initiateInvestment, simulatePaymentSuccess } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle, Sprout, PartyPopper } from "lucide-react";

type Step = "amount" | "payment" | "confirmation";

const initialState = {
  message: "",
  error: undefined,
  investmentId: undefined,
};

export default function InvestModal({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("amount");
  const [amount, setAmount] = useState<number>(project.minContributionETB);
  const [investmentId, setInvestmentId] = useState<string | undefined>();
  const [finalInvestment, setFinalInvestment] = useState<Investment | undefined>();

  const [formState, formAction] = useActionState(initiateInvestment, initialState);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      // Reset state on close
      setStep("amount");
      setAmount(project.minContributionETB);
      setInvestmentId(undefined);
      setFinalInvestment(undefined);
      formState.error = undefined;
      formState.message = "";
    }
    setOpen(isOpen);
  };

  const handleAmountSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await initiateInvestment(formState, formData);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      } else if(result.investmentId) {
        setInvestmentId(result.investmentId);
        setStep("payment");
      }
    });
  };

  const handleSimulatePayment = () => {
    if (!investmentId) return;
    startTransition(async () => {
      const result = await simulatePaymentSuccess(project.id, amount, investmentId);
      if (result.success && result.investment) {
        setFinalInvestment(result.investment);
        setStep("confirmation");
      } else {
        toast({ variant: "destructive", title: "Payment Failed", description: "Something went wrong during payment simulation." });
      }
    });
  };

  const isInvestDisabled = project.status !== 'open' || project.fundedAmountETB >= project.fundingGoalETB;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full mt-6" disabled={isInvestDisabled}>
            {isInvestDisabled ? 'Fully Funded' : 'Invest in this Project'}
            {!isInvestDisabled && <Sprout className="ml-2 h-5 w-5"/>}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {step === "amount" && (
          <form action={formAction}>
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Invest in {project.title}</DialogTitle>
              <DialogDescription>
                Enter the amount you'd like to invest. Minimum is {project.minContributionETB.toLocaleString()} ETB.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <input type="hidden" name="projectId" value={project.id} />
              <input type="hidden" name="minContribution" value={project.minContributionETB} />
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amount" className="text-right">
                  Amount (ETB)
                </Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="col-span-3"
                  min={project.minContributionETB}
                  step="100"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Continue
              </Button>
            </DialogFooter>
          </form>
        )}

        {step === "payment" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Simulate Payment</DialogTitle>
              <DialogDescription>
                In a real app, you would be redirected to a payment provider. Here, we simulate the payment confirmation.
              </DialogDescription>
            </DialogHeader>
            <div className="py-8 text-center">
              <p className="text-lg font-semibold">Amount: {amount.toLocaleString()} ETB</p>
              <p className="text-sm text-muted-foreground">Investment ID: {investmentId}</p>
            </div>
            <DialogFooter>
              <Button onClick={handleSimulatePayment} disabled={isPending} className="w-full bg-green-600 hover:bg-green-700">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Simulate Successful Payment
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === "confirmation" && finalInvestment && (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl flex items-center gap-2">
                <PartyPopper className="text-primary"/>
                Investment Successful!
              </DialogTitle>
              <DialogDescription>
                Thank you for your investment. Here is your receipt.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Project:</span>
                    <span className="font-medium text-right">{finalInvestment.projectTitle}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Invested:</span>
                    <span className="font-medium">{finalInvestment.amountETB.toLocaleString()} ETB</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Status:</span>
                    <span className="font-medium capitalize text-green-600">{finalInvestment.paymentStatus}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Receipt Ref:</span>
                    <span className="font-medium">{finalInvestment.receiptRef}</span>
                </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
