'use client';

import { useEffect, useState } from 'react';
import { Wallet, TrendingDown, TrendingUp, DollarSign } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { SpendingChart } from '@/components/charts/spending-chart';
import { CategoryPieChart } from '@/components/charts/category-pie-chart';
import apiClient from '@/lib/axios';
import { toast } from 'sonner';

interface DashboardData {
  totalBalance: number;
  monthlySpending: number;
  remainingBalance: number;
  familyBalance: number;
  personalBalance: number;
  wifeBalance: number;
  topCategories: any[];
  sectionWiseSpending: any[];
  recentTransactions: any[];
  monthlyTrend: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>({
    totalBalance: 0,
    monthlySpending: 0,
    remainingBalance: 0,
    familyBalance: 0,
    personalBalance: 0,
    wifeBalance: 0,
    topCategories: [],
    sectionWiseSpending: [],
    recentTransactions: [],
    monthlyTrend: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await apiClient.get('/api/dashboard');
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your family finances
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Balance"
          value={`₹${data.totalBalance.toLocaleString()}`}
          icon={Wallet}
          description="Across all accounts"
        />
        <StatsCard
          title="Monthly Spending"
          value={`₹${data.monthlySpending.toLocaleString()}`}
          icon={TrendingDown}
          description="Current month"
        />
        <StatsCard
          title="Family Account"
          value={`₹${data.familyBalance.toLocaleString()}`}
          icon={DollarSign}
        />
        <StatsCard
          title="Personal Account"
          value={`₹${data.personalBalance.toLocaleString()}`}
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SpendingChart data={data.sectionWiseSpending} />
        <CategoryPieChart data={data.topCategories} />
      </div>

      <RecentTransactions transactions={data.recentTransactions} />
    </div>
  );
}
