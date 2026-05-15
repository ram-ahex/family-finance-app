import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Expense } from '@/models/Expense';
import { Account } from '@/models/Account';
import { getUserFromRequest } from '@/lib/auth-helpers';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    const oldExpense = await Expense.findById(params.id);
    
    if (!oldExpense) {
      return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
    }

    // Revert old expense from account
    await Account.findOneAndUpdate(
      { section: oldExpense.section },
      {
        $inc: { totalExpense: -oldExpense.amount, balance: oldExpense.amount },
      }
    );

    // Update expense
    const expense = await Expense.findByIdAndUpdate(params.id, body, { new: true });

    // Apply new expense to account
    await Account.findOneAndUpdate(
      { section: body.section },
      {
        $inc: { totalExpense: body.amount, balance: -body.amount },
      },
      { upsert: true }
    );

    return NextResponse.json(expense);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update expense' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const expense = await Expense.findById(params.id);
    
    if (!expense) {
      return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
    }

    // Revert expense from account
    await Account.findOneAndUpdate(
      { section: expense.section },
      {
        $inc: { totalExpense: -expense.amount, balance: expense.amount },
      }
    );

    await Expense.findByIdAndDelete(params.id);
    return NextResponse.json({ message: 'Expense deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete expense' }, { status: 500 });
  }
}
