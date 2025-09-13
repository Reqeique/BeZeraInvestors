"use server";

import { revalidatePath } from "next/cache";
import { mockProjects, mockInvestments, addInvestment as addMockInvestment } from "./mock-data";
import type { Project, Investment } from "./types";
import { z } from "zod";

const MOCK_USER_ID = "user-investor-01";

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getProjects(options: { status?: Project['status'] }): Promise<Project[]> {
  await delay(500); // Simulate network delay
  if (options.status) {
    return mockProjects.filter(p => p.status === options.status);
  }
  return mockProjects;
}

export async function getProjectById(projectId: string): Promise<Project | undefined> {
  await delay(300);
  console.log(`[Analytics] bezera.project_viewed - projectId: ${projectId}`);
  return mockProjects.find(p => p.id === projectId);
}

export async function getUserInvestments(userId: string): Promise<Investment[]> {
  await delay(500);
  return mockInvestments.filter(i => i.investorUid === userId);
}

export async function initiateInvestment(
  prevState: any,
  formData: FormData
): Promise<{ message: string, investmentId?: string, error?: string, issues?: z.ZodIssue[] }> {
  
  const schema = z.object({
    amount: z.coerce.number().positive(),
    projectId: z.string(),
    minContribution: z.coerce.number()
  });

  const validatedFields = schema.safeParse({
    amount: formData.get("amount"),
    projectId: formData.get("projectId"),
    minContribution: formData.get("minContribution"),
  });
  
  if (!validatedFields.success) {
    return { 
      message: 'Validation failed.',
      error: 'Invalid data provided.',
      issues: validatedFields.error.issues 
    };
  }
  
  const { amount, projectId, minContribution } = validatedFields.data;

  if (amount < minContribution) {
    return { 
      message: 'Investment amount is too low.',
      error: `The minimum contribution for this project is ${minContribution.toLocaleString()} ETB.`
    };
  }

  const project = await getProjectById(projectId);
  if (!project) {
    return { message: 'Project not found.', error: 'The selected project does not exist.' };
  }
  if (project.status !== 'open') {
    return { message: 'Project is not open for investment.', error: 'This project is no longer accepting investments.' };
  }

  const investmentId = `inv-${Date.now()}`;
  console.log(`[Analytics] bezera.investment_initiated - projectId: ${projectId}, amount: ${amount}, investmentId: ${investmentId}`);

  return { message: 'Investment initiated.', investmentId };
}


export async function simulatePaymentSuccess(projectId: string, amountETB: number, investmentId: string): Promise<{ success: boolean; investment?: Investment }> {
  await delay(1500); // Simulate payment processing
  
  const project = await getProjectById(projectId);
  if (!project) return { success: false };

  const newInvestment: Investment = {
    id: investmentId,
    projectId,
    projectTitle: project.title,
    investorUid: MOCK_USER_ID,
    amountETB,
    paymentStatus: 'succeeded',
    receiptRef: `RCPT-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  addMockInvestment(newInvestment);

  console.log(`[Analytics] bezera.payment_settled - investmentId: ${investmentId}, status: succeeded`);
  
  revalidatePath('/');
  revalidatePath(`/projects/${projectId}`);
  revalidatePath('/portfolio');

  return { success: true, investment: newInvestment };
}
