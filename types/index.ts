export type Section = 'family' | 'personal' | 'wife';

export type PaymentMethod = 'cash' | 'card' | 'upi' | 'bank-transfer' | 'other';

export interface Expense {
  _id: string;
  title: string;
  amount: number;
  category: string;
  section: Section;
  date: Date;
  notes?: string;
  paymentMethod?: PaymentMethod;
  recurring?: boolean;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Account {
  _id: string;
  section: Section;
  balance: number;
  totalIncome: number;
  totalExpense: number;
  updatedAt: Date;
}

export interface Transaction {
  _id: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  section: Section;
  fromSection?: Section;
  toSection?: Section;
  description: string;
  date: Date;
  createdAt: Date;
}

export interface DashboardStats {
  totalBalance: number;
  monthlySpending: number;
  remainingBalance: number;
  familyBalance: number;
  personalBalance: number;
  wifeBalance: number;
  topCategories: { category: string; amount: number; percentage: number }[];
  recentTransactions: Expense[];
  monthlyTrend: { month: string; amount: number }[];
  sectionWiseSpending: { section: Section; amount: number; percentage: number }[];
}
