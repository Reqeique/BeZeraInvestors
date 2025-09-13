export type Project = {
  id: string;
  title: string;
  description: string;
  region: string;
  location: {
    lat: number;
    lng: number;
    woreda: string;
  };
  fundingGoalETB: number;
  minContributionETB: number;
  fundedAmountETB: number;
  termMonths: number;
  expectedYieldTons: number;
  profitSharePct: number;
  status: 'open' | 'funded' | 'in_progress' | 'harvested' | 'settled';
  media: { url: string, hint: string }[];
  coverImage: { url: string, hint: string };
  createdAt: string;
};

export type Investment = {
  id: string;
  projectId: string;
  projectTitle: string;
  investorUid: string;
  amountETB: number;
  paymentStatus: 'pending' | 'succeeded' | 'failed' | 'refunded';
  receiptRef?: string;
  createdAt: string;
};

export type User = {
  uid: string;
  role: 'investor' | 'farmer' | 'agent' | 'admin';
  displayName: string;
  phone?: string;
  email: string;
  language?: string;
  createdAt: string;
};
