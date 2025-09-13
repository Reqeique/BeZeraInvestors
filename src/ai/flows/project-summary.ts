'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating short summaries of farm projects.
 *
 * - generateProjectSummary -  A function that takes project details as input and returns a concise AI-generated summary.
 * - ProjectSummaryInput - The input type for the generateProjectSummary function.
 * - ProjectSummaryOutput - The return type for the generateProjectSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectSummaryInputSchema = z.object({
  title: z.string().describe('The title of the project.'),
  description: z.string().describe('A detailed description of the project.'),
  region: z.string().describe('The region where the project is located.'),
  location: z.object({
    lat: z.number().describe('The latitude of the project location.'),
    lng: z.number().describe('The longitude of the project location.'),
    woreda: z.string().describe('The woreda (district) of the project location.'),
  }).describe('The geographical location of the project.'),
  fundingGoalETB: z.number().describe('The total funding goal for the project in ETB.'),
  minContributionETB: z.number().describe('The minimum contribution amount allowed per investor in ETB.'),
  fundedAmountETB: z.number().describe('The amount of funding the project has already received in ETB.'),
  termMonths: z.number().describe('The duration of the project term in months.'),
  expectedYieldTons: z.number().describe('The expected yield of the project in tons.'),
  profitSharePct: z.number().describe('The percentage of profit shared with investors.'),
});
export type ProjectSummaryInput = z.infer<typeof ProjectSummaryInputSchema>;

const ProjectSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the project highlighting key investment details.'),
});
export type ProjectSummaryOutput = z.infer<typeof ProjectSummaryOutputSchema>;

export async function generateProjectSummary(input: ProjectSummaryInput): Promise<ProjectSummaryOutput> {
  return projectSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'projectSummaryPrompt',
  input: {schema: ProjectSummaryInputSchema},
  output: {schema: ProjectSummaryOutputSchema},
  prompt: `Provide a short summary of the farm project described below, highlighting the most important details for potential investors:

Project Title: {{{title}}}
Description: {{{description}}}
Region: {{{region}}}
Location (Woreda): {{{location.woreda}}}
Funding Goal (ETB): {{{fundingGoalETB}}}
Minimum Contribution (ETB): {{{minContributionETB}}}
Funded Amount (ETB): {{{fundedAmountETB}}}
Term (Months): {{{termMonths}}}
Expected Yield (Tons): {{{expectedYieldTons}}}
Profit Share (%): {{{profitSharePct}}}`,
});

const projectSummaryFlow = ai.defineFlow(
  {
    name: 'projectSummaryFlow',
    inputSchema: ProjectSummaryInputSchema,
    outputSchema: ProjectSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
