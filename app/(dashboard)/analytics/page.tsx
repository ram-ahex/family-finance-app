'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Filter, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import apiClient from '@/lib/axios';
import { toast } from 'sonner';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    section: 'all',
    startDate: format(startOfMonth(subMonths(new Date(), 5)), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/api/dashboard');
      setData(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [appliedFilters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(filters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      section: 'all',
      startDate: format(startOfMonth(subMonths(new Date(), 5)), 'yyyy-MM-dd'),
      endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const totalIncome = data?.familyBalance + data?.personalBalance + data?.wifeBalance || 0;
  const savingsRate = totalIncome > 0 ? ((data?.totalBalance / totalIncome) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Detailed insights into your spending patterns
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick Date Presets */}
          <div>
            <Label className="mb-2 block">Quick Select</Label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const today = new Date();
                  const newFilters = {
                    ...filters,
                    startDate: format(startOfMonth(today), 'yyyy-MM-dd'),
                    endDate: format(endOfMonth(today), 'yyyy-MM-dd'),
                  };
                  setFilters(newFilters);
                  setAppliedFilters(newFilters);
                }}
              >
                This Month
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const lastMonth = subMonths(new Date(), 1);
                  const newFilters = {
                    ...filters,
                    startDate: format(startOfMonth(lastMonth), 'yyyy-MM-dd'),
                    endDate: format(endOfMonth(lastMonth), 'yyyy-MM-dd'),
                  };
                  setFilters(newFilters);
                  setAppliedFilters(newFilters);
                }}
              >
                Last Month
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const today = new Date();
                  const newFilters = {
                    ...filters,
                    startDate: format(subMonths(today, 3), 'yyyy-MM-dd'),
                    endDate: format(today, 'yyyy-MM-dd'),
                  };
                  setFilters(newFilters);
                  setAppliedFilters(newFilters);
                }}
              >
                Last 3 Months
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const today = new Date();
                  const newFilters = {
                    ...filters,
                    startDate: format(subMonths(today, 6), 'yyyy-MM-dd'),
                    endDate: format(today, 'yyyy-MM-dd'),
                  };
                  setFilters(newFilters);
                  setAppliedFilters(newFilters);
                }}
              >
                Last 6 Months
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const today = new Date();
                  const newFilters = {
                    ...filters,
                    startDate: format(new Date(today.getFullYear(), 0, 1), 'yyyy-MM-dd'),
                    endDate: format(today, 'yyyy-MM-dd'),
                  };
                  setFilters(newFilters);
                  setAppliedFilters(newFilters);
                }}
              >
                This Year
              </Button>
            </div>
          </div>

          {/* Custom Date Range and Section */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="section" className="text-sm font-medium">
                Section
              </Label>
              <Select
                value={filters.section}
                onValueChange={(value: string) => handleFilterChange('section', value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="wife">Wife</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={filters.startDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('startDate', e.target.value)}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-medium">
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={filters.endDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('endDate', e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Apply and Reset Buttons */}
          <div className="flex gap-2">
            <Button onClick={applyFilters} className="flex-1">
              Apply Filters
            </Button>
            <Button onClick={resetFilters} variant="outline">
              Reset
            </Button>
          </div>

          {/* Active Filters Display */}
          <div className="flex items-center gap-2 pt-2 border-t">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {appliedFilters.section !== 'all' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Section: {appliedFilters.section}
                  <button
                    onClick={() => {
                      const newFilters = { ...appliedFilters, section: 'all' };
                      setFilters(newFilters);
                      setAppliedFilters(newFilters);
                    }}
                    className="ml-1 hover:text-primary/80"
                  >
                    ×
                  </button>
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {format(new Date(appliedFilters.startDate), 'MMM dd, yyyy')} - {format(new Date(appliedFilters.endDate), 'MMM dd, yyyy')}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{data?.totalBalance?.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all accounts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Spending</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{data?.monthlySpending?.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Current month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Savings Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{savingsRate}%</div>
            <p className="text-xs text-muted-foreground">Of total income</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Daily Spend</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{Math.round((data?.monthlySpending || 0) / 30).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Per day average</p>
          </CardContent>
        </Card>
      </div>

      {/* Account Balance Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Account Balance Distribution</CardTitle>
          <p className="text-sm text-muted-foreground">
            Current balance across all accounts
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Family Account */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500" />
                <span className="font-medium">Family Account</span>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{data?.familyBalance?.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">
                  {totalIncome > 0 ? ((data?.familyBalance / totalIncome) * 100).toFixed(1) : 0}% of total
                </div>
              </div>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-blue-500 transition-all duration-500"
                style={{
                  width: `${totalIncome > 0 ? ((data?.familyBalance / totalIncome) * 100) : 0}%`,
                }}
              />
            </div>
          </div>

          {/* Personal Account */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="font-medium">Personal Account</span>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{data?.personalBalance?.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">
                  {totalIncome > 0 ? ((data?.personalBalance / totalIncome) * 100).toFixed(1) : 0}% of total
                </div>
              </div>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{
                  width: `${totalIncome > 0 ? ((data?.personalBalance / totalIncome) * 100) : 0}%`,
                }}
              />
            </div>
          </div>

          {/* Wife Account */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-purple-500" />
                <span className="font-medium">Wife Account</span>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{data?.wifeBalance?.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">
                  {totalIncome > 0 ? ((data?.wifeBalance / totalIncome) * 100).toFixed(1) : 0}% of total
                </div>
              </div>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-purple-500 transition-all duration-500"
                style={{
                  width: `${totalIncome > 0 ? ((data?.wifeBalance / totalIncome) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row 1 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Spending Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data?.monthlyTrend || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="Spending"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Section-wise Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data?.sectionWiseSpending || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ section, percentage }) => `${section}: ${percentage.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="amount"
                  nameKey="section"
                >
                  {(data?.sectionWiseSpending || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data?.topCategories || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Balances</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: 'Family', balance: data?.familyBalance || 0 },
                  { name: 'Personal', balance: data?.personalBalance || 0 },
                  { name: 'Wife', balance: data?.wifeBalance || 0 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="balance" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Family Account Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              Family Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current Balance</span>
                <span className="font-bold">₹{data?.familyBalance?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Income</span>
                <span className="font-medium text-green-600">₹10,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Expense</span>
                <span className="font-medium text-red-600">₹2,045</span>
              </div>
            </div>
            <div className="pt-2 border-t">
              <div className="flex justify-between text-sm font-medium">
                <span>Balance Ratio</span>
                <span className="text-blue-600">
                  {totalIncome > 0 ? ((data?.familyBalance / totalIncome) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-blue-500"
                  style={{
                    width: `${totalIncome > 0 ? ((data?.familyBalance / totalIncome) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Account Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              Personal Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current Balance</span>
                <span className="font-bold">₹{data?.personalBalance?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Income</span>
                <span className="font-medium text-green-600">₹3,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Expense</span>
                <span className="font-medium text-red-600">₹310</span>
              </div>
            </div>
            <div className="pt-2 border-t">
              <div className="flex justify-between text-sm font-medium">
                <span>Balance Ratio</span>
                <span className="text-green-600">
                  {totalIncome > 0 ? ((data?.personalBalance / totalIncome) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-green-500"
                  style={{
                    width: `${totalIncome > 0 ? ((data?.personalBalance / totalIncome) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wife Account Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-purple-500" />
              Wife Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current Balance</span>
                <span className="font-bold">₹{data?.wifeBalance?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Income</span>
                <span className="font-medium text-green-600">₹0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Expense</span>
                <span className="font-medium text-red-600">₹0</span>
              </div>
            </div>
            <div className="pt-2 border-t">
              <div className="flex justify-between text-sm font-medium">
                <span>Balance Ratio</span>
                <span className="text-purple-600">
                  {totalIncome > 0 ? ((data?.wifeBalance / totalIncome) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-purple-500"
                  style={{
                    width: `${totalIncome > 0 ? ((data?.wifeBalance / totalIncome) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
