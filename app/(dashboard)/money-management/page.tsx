'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddExpenseDialog } from '@/components/expenses/add-expense-dialog';
import { ExpenseList } from '@/components/expenses/expense-list';
import { Expense } from '@/types';
import apiClient from '@/lib/axios';

export default function MoneyManagementPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const url =
        activeTab === 'all'
          ? '/api/expenses'
          : `/api/expenses?section=${activeTab}`;
      const response = await apiClient.get(url);
      setExpenses(response.data);
    } catch (error) {
      console.error('Failed to fetch expenses:', error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [activeTab]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Money Management</h1>
          <p className="text-muted-foreground">Track and manage your expenses</p>
        </div>
        <AddExpenseDialog onSuccess={fetchExpenses} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="family">Family</TabsTrigger>
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="wife">Wife</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab} className="mt-6">
              {loading ? (
                <div className="flex h-64 items-center justify-center">
                  <p className="text-muted-foreground">Loading...</p>
                </div>
              ) : (
                <ExpenseList expenses={expenses} onUpdate={fetchExpenses} />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
