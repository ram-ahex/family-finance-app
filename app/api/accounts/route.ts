import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Account } from '@/models/Account';
import { Transaction } from '@/models/Transaction';
import { getUserFromRequest } from '@/lib/auth-helpers';

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const accounts = await Account.find({});
    
    // Ensure all sections exist
    const sections = ['family', 'personal', 'wife'];
    for (const section of sections) {
      if (!accounts.find((acc) => acc.section === section)) {
        await Account.create({ section, balance: 0, totalIncome: 0, totalExpense: 0 });
      }
    }
    
    const allAccounts = await Account.find({});
    return NextResponse.json(allAccounts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch accounts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    const { section, amount, type, description } = body;

    const updateAmount = type === 'income' ? amount : -amount;
    const incField = type === 'income' ? 'totalIncome' : 'totalExpense';

    await Account.findOneAndUpdate(
      { section },
      {
        $inc: { balance: updateAmount, [incField]: amount },
      },
      { upsert: true }
    );

    await Transaction.create({
      type,
      amount,
      section,
      description,
      date: new Date(),
    });

    const account = await Account.findOne({ section });
    return NextResponse.json(account);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update account' }, { status: 500 });
  }
}
