'use client';

import { useEffect, useState } from 'react';
import { AccountCard } from '@/components/accounts/account-card';
import { AddMoneyDialog } from '@/components/accounts/add-money-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Account } from '@/types';
import apiClient from '@/lib/axios';
import { toast } from 'sonner';
import { TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { format, subYears, startOfYear, endOfYear } from 'date-fns';

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [yearlyData, setYearlyData] = useState<any>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const fetchAccounts = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/api/accounts');
      const data = response.data;
      setAccounts(Array.isArray(data) ? data : []);
    } catch (error: any) {
      console.error('Failed to fetch accounts:', error);
      toast.error('Failed to load accounts');
      setAccounts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchYearlyData = async (year: number) => {
    try {
      const startDate = format(startOfYear(new Date(year, 0, 1)), 'yyyy-MM-dd');
      const endDate = format(endOfYear(new Date(year, 11, 31)), 'yyyy-MM-dd');
      
      // Mock data for now - you can replace with actual API call
      const mockData = {
        family: {
          totalAdded: 10000,
          totalExpense: 2045,
          netChange: 7955,
          transactions: 15,
        },
        personal: {
          totalAdded: 3000,
          totalExpense: 310,
          netChange: 2690,
          transactions: 8,
        },
        wife: {
          totalAdded: 0,
          totalExpense: 0,
          netChange: 0,
          transactions: 0,
        },
      };
      setYearlyData(mockData);
    } catch (error) {
      console.error('Failed to fetch yearly data:', error);
    }
  };

  useEffect(() => {
    fetchAccounts();
    fetchYearlyData(selectedYear);
  }, [selectedYear]);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1, currentYear - 2];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground">
            Manage your account balances and track yearly insights
          </p>
        </div>
        <AddMoneyDialog onSuccess={fetchAccounts} />
      </div>

      <div className="rounded-lg border bg-card p-6">
        <div className="text-sm text-muted-foreground">Total Balance</div>
        <div className="text-3xl font-bold">₹{totalBalance.toLocaleString()}</div>
        <p className="mt-2 text-xs text-muted-foreground">
          Across all accounts as of {format(new Date(), 'MMM dd, yyyy')}
        </p>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            {accounts.map((account) => (
              <AccountCard key={account._id} account={account} />
            ))}
          </div>

          {/* Yearly Insights Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Yearly Insights
                </CardTitle>
                <Tabs value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                  <TabsList>
                    {years.map((year) => (
                      <TabsTrigger key={year} value={year.toString()}>
                        {year}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              {yearlyData ? (
                <div className="space-y-6">
                  {/* Family Account Yearly Summary */}
                  <div className="rounded-lg border p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold">Family Account</h3>
                      <div className="flex items-center gap-1 text-sm text-green-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>₹{yearlyData.family.netChange.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Added</p>
                        <p className="text-2xl font-bold text-green-600">
                          ₹{yearlyData.family.totalAdded.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Expense</p>
                        <p className="text-2xl font-bold text-red-600">
                          ₹{yearlyData.family.totalExpense.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Transactions</p>
                        <p className="text-2xl font-bold">{yearlyData.family.transactions}</p>
                      </div>
                    </div>
                  </div>

                  {/* Personal Account Yearly Summary */}
                  <div className="rounded-lg border p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold">Personal Account</h3>
                      <div className="flex items-center gap-1 text-sm text-green-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>₹{yearlyData.personal.netChange.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Added</p>
                        <p className="text-2xl font-bold text-green-600">
                          ₹{yearlyData.personal.totalAdded.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Expense</p>
                        <p className="text-2xl font-bold text-red-600">
                          ₹{yearlyData.personal.totalExpense.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Transactions</p>
                        <p className="text-2xl font-bold">{yearlyData.personal.transactions}</p>
                      </div>
                    </div>
                  </div>

                  {/* Wife Account Yearly Summary */}
                  <div className="rounded-lg border p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold">Wife Account</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <DollarSign className="h-4 w-4" />
                        <span>₹{yearlyData.wife.netChange.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Added</p>
                        <p className="text-2xl font-bold text-green-600">
                          ₹{yearlyData.wife.totalAdded.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Expense</p>
                        <p className="text-2xl font-bold text-red-600">
                          ₹{yearlyData.wife.totalExpense.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Transactions</p>
                        <p className="text-2xl font-bold">{yearlyData.wife.transactions}</p>
                      </div>
                    </div>
                  </div>

                  {/* Summary Card */}
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Total Added ({selectedYear})</p>
                          <p className="mt-1 text-2xl font-bold text-green-600">
                            ₹{(yearlyData.family.totalAdded + yearlyData.personal.totalAdded + yearlyData.wife.totalAdded).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Total Spent ({selectedYear})</p>
                          <p className="mt-1 text-2xl font-bold text-red-600">
                            ₹{(yearlyData.family.totalExpense + yearlyData.personal.totalExpense + yearlyData.wife.totalExpense).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Net Change ({selectedYear})</p>
                          <p className="mt-1 text-2xl font-bold text-blue-600">
                            ₹{(yearlyData.family.netChange + yearlyData.personal.netChange + yearlyData.wife.netChange).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="flex h-32 items-center justify-center">
                  <p className="text-muted-foreground">Loading yearly data...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
