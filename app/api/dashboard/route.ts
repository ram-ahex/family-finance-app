import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Expense } from '@/models/Expense';
import { Account } from '@/models/Account';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { getUserFromRequest } from '@/lib/auth-helpers';

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const accounts = await Account.find({});
    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

    // Current month expenses
    const startDate = startOfMonth(new Date());
    const endDate = endOfMonth(new Date());
    
    const monthlyExpenses = await Expense.find({
      date: { $gte: startDate, $lte: endDate },
    });

    const monthlySpending = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Top categories
    const categoryAgg = await Expense.aggregate([
      { $match: { date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: '$category', amount: { $sum: '$amount' } } },
      { $sort: { amount: -1 } },
      { $limit: 5 },
    ]);

    const topCategories = categoryAgg.map((cat) => ({
      category: cat._id,
      amount: cat.amount,
      percentage: (cat.amount / monthlySpending) * 100,
    }));

    // Section-wise spending
    const sectionAgg = await Expense.aggregate([
      { $match: { date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: '$section', amount: { $sum: '$amount' } } },
    ]);

    const sectionWiseSpending = sectionAgg.map((sec) => ({
      section: sec._id,
      amount: sec.amount,
      percentage: (sec.amount / monthlySpending) * 100,
    }));

    // Recent transactions
    const recentTransactions = await Expense.find({})
      .sort({ date: -1 })
      .limit(5);

    // Monthly trend (last 6 months)
    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const monthStart = startOfMonth(subMonths(new Date(), i));
      const monthEnd = endOfMonth(subMonths(new Date(), i));
      
      const expenses = await Expense.find({
        date: { $gte: monthStart, $lte: monthEnd },
      });
      
      const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
      monthlyTrend.push({
        month: monthStart.toLocaleDateString('en-US', { month: 'short' }),
        amount: total,
      });
    }

    return NextResponse.json({
      totalBalance,
      monthlySpending,
      remainingBalance: totalBalance,
      familyBalance: accounts.find((a) => a.section === 'family')?.balance || 0,
      personalBalance: accounts.find((a) => a.section === 'personal')?.balance || 0,
      wifeBalance: accounts.find((a) => a.section === 'wife')?.balance || 0,
      topCategories,
      sectionWiseSpending,
      recentTransactions,
      monthlyTrend,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
