import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Account } from '@/models/Account';
import { Transaction } from '@/models/Transaction';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { fromSection, toSection, amount, description } = body;

    if (fromSection === toSection) {
      return NextResponse.json(
        { error: 'Cannot transfer to the same section' },
        { status: 400 }
      );
    }

    // Deduct from source
    await Account.findOneAndUpdate(
      { section: fromSection },
      { $inc: { balance: -amount } }
    );

    // Add to destination
    await Account.findOneAndUpdate(
      { section: toSection },
      { $inc: { balance: amount } },
      { upsert: true }
    );

    // Create transaction record
    await Transaction.create({
      type: 'transfer',
      amount,
      section: fromSection,
      fromSection,
      toSection,
      description,
      date: new Date(),
    });

    const accounts = await Account.find({});
    return NextResponse.json(accounts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to transfer funds' }, { status: 500 });
  }
}
