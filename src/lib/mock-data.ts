import type { Project, Investment, User } from './types';

export const mockUsers: User[] = [
  {
    uid: 'user-investor-01',
    role: 'investor',
    displayName: 'Abebe Bikila',
    email: 'abebe@bezera.com',
    createdAt: new Date().toISOString(),
  },
];

export let mockProjects: Project[] = [
  {
    id: 'proj-wheat-001',
    title: 'High-Yield Wheat Farming in Arsi Zone',
    description: 'This project focuses on cultivating a new, drought-resistant strain of wheat in the fertile lands of Arsi Zone, Oromia. We are leveraging modern farming techniques and irrigation to maximize yield and ensure a profitable harvest. Investment will cover seeds, fertilizer, and equipment rental.',
    region: 'Oromia',
    location: { lat: 8.33, lng: 39.42, woreda: 'Hetosa' },
    fundingGoalETB: 500000,
    minContributionETB: 5000,
    fundedAmountETB: 125000,
    termMonths: 9,
    expectedYieldTons: 200,
    profitSharePct: 15,
    status: 'open',
    coverImage: { url: "https://picsum.photos/seed/101/600/400", hint: "wheat field" },
    media: [
      { url: "https://picsum.photos/seed/101/600/400", hint: "wheat field" },
      { url: "https://picsum.photos/seed/109/600/400", hint: "wheat field" },
      { url: "https://picsum.photos/seed/110/600/400", hint: "wheat grain" }
    ],
    createdAt: '2023-10-01T10:00:00Z',
  },
  {
    id: 'proj-sesame-002',
    title: 'Organic Sesame Cultivation in Humera',
    description: 'This project aims to produce high-quality organic sesame seeds for export. Located in the renowned Humera region of Tigray, our farm benefits from ideal soil and climate conditions. Funds will be used for organic certification, processing equipment, and market access initiatives.',
    region: 'Tigray',
    location: { lat: 14.29, lng: 36.61, woreda: 'Kafr Humra' },
    fundingGoalETB: 750000,
    minContributionETB: 10000,
    fundedAmountETB: 600000,
    termMonths: 12,
    expectedYieldTons: 150,
    profitSharePct: 18,
    status: 'open',
    coverImage: { url: "https://picsum.photos/seed/107/600/400", hint: "sesame field" },
    media: [
      { url: "https://picsum.photos/seed/107/600/400", hint: "sesame field" },
      { url: "https://picsum.photos/seed/111/600/400", hint: "sesame flower" },
      { url: "https://picsum.photos/seed/112/600/400", hint: "sesame harvest" },
    ],
    createdAt: '2023-09-15T14:30:00Z',
  },
  {
    id: 'proj-avocado-003',
    title: 'Hass Avocado Orchard Expansion',
    description: 'Expand a successful Hass avocado orchard in the SNNPR region. This project has a proven track record of producing export-quality avocados. The new investment will fund the acquisition of additional land and the installation of a drip irrigation system to improve water efficiency and fruit quality.',
    region: 'SNNPR',
    location: { lat: 6.9, lng: 38.3, woreda: 'Yirgalem' },
    fundingGoalETB: 1200000,
    minContributionETB: 25000,
    fundedAmountETB: 300000,
    termMonths: 24,
    expectedYieldTons: 500,
    profitSharePct: 22,
    status: 'open',
    coverImage: { url: "https://picsum.photos/seed/104/600/400", hint: "avocado orchard" },
    media: [
      { url: "https://picsum.photos/seed/104/600/400", hint: "avocado orchard" },
      { url: "https://picsum.photos/seed/113/600/400", hint: "avocado tree" },
      { url: "https://picsum.photos/seed/114/600/400", hint: "holding avocado" },
    ],
    createdAt: '2023-11-01T09:00:00Z',
  },
   {
    id: 'proj-funded-004',
    title: 'Coffee Bean Processing Unit',
    description: 'A fully funded project to establish a modern coffee washing and processing station in Yirgacheffe, improving the quality and value of beans from local smallholder farmers.',
    region: 'SNNPR',
    location: { lat: 6.16, lng: 38.2, woreda: 'Yirgacheffe' },
    fundingGoalETB: 800000,
    minContributionETB: 15000,
    fundedAmountETB: 800000,
    termMonths: 18,
    expectedYieldTons: 300,
    profitSharePct: 20,
    status: 'funded',
    coverImage: { url: "https://picsum.photos/seed/103/600/400", hint: "coffee beans" },
    media: [{ url: "https://picsum.photos/seed/103/600/400", hint: "coffee beans" }],
    createdAt: '2023-08-20T12:00:00Z',
  },
];

export let mockInvestments: Investment[] = [
  {
    id: 'inv-001',
    projectId: 'proj-funded-004',
    projectTitle: 'Coffee Bean Processing Unit',
    investorUid: 'user-investor-01',
    amountETB: 50000,
    paymentStatus: 'succeeded',
    receiptRef: 'RCPT-2023-XYZ',
    createdAt: '2023-08-22T11:00:00Z',
  },
  {
    id: 'inv-002',
    projectId: 'proj-sesame-002',
    projectTitle: 'Organic Sesame Cultivation in Humera',
    investorUid: 'user-investor-01',
    amountETB: 100000,
    paymentStatus: 'succeeded',
    receiptRef: 'RCPT-2023-ABC',
    createdAt: '2023-09-20T18:00:00Z',
  }
];

// Functions to manipulate mock data
export const addInvestment = (investment: Investment) => {
  mockInvestments.push(investment);
  const project = mockProjects.find(p => p.id === investment.projectId);
  if (project) {
    project.fundedAmountETB += investment.amountETB;
    if(project.fundedAmountETB >= project.fundingGoalETB) {
        project.status = 'funded';
    }
  }
};
