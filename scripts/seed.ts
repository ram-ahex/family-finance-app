// Run this script to seed sample data for testing
// Usage: npx tsx scripts/seed.ts

import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/family-finance';

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  section: String,
  date: Date,
  notes: String,
  paymentMethod: String,
  recurring: Boolean,
  tags: [String],
}, { timestamps: true });

const accountSchema = new mongoose.Schema({
  section: String,
  balance: Number,
  totalIncome: Number,
  totalExpense: Number,
}, { timestamps: true });

const Expense = mongoose.models.Expense || mongoose.model('Expense', expenseSchema);
const Account = mongoose.models.Account || mongoose.model('Account', accountSchema);

const sampleExpenses = [
  {
    title: 'Grocery Shopping',
    amount: 2500,
    category: 'Groceries',
    section: 'family',
    date: new Date('2026-05-10'),
    paymentMethod: 'card',
    notes: 'Monthly grocery shopping',
  },
  {
    title: 'Electricity Bill',
    amount: 1200,
    category: 'Electricity',
    section: 'family',
    date: new Date('2026-05-08'),
    paymentMethod: 'upi',
  },
  {
    title: 'Movie Tickets',
    amount: 800,
    category: 'Entertainment',
    section: 'personal',
    date: new Date('2026-05-09'),
    paymentMethod: 'card',
  },
  {
    title: 'Salon Visit',
    amount: 1500,
    category: 'Beauty',
    section: 'wife',
    date: new Date('2026-05-07'),
    paymentMethod: 'cash',
  },
  {
    title: 'Internet Bill',
    amount: 999,
    category: 'Internet',
    section: 'family',
    date: new Date('2026-05-05'),
    paymentMethod: 'upi',
    recurring: true,
  },
];

const sampleAccounts = [
  {
    section: 'family',
    balance: 50000,
    totalIncome: 60000,
    totalExpense: 10000,
  },
  {
    section: 'personal',
    balance: 15000,
    totalIncome: 20000,
    totalExpense: 5000,
  },
  {
    section: 'wife',
    balance: 12000,
    totalIncome: 15000,
    totalExpense: 3000,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Expense.deleteMany({});
    await Account.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample data
    await Expense.insertMany(sampleExpenses);
    await Account.insertMany(sampleAccounts);
    
    console.log('✅ Sample data inserted successfully!');
    console.log(`- ${sampleExpenses.length} expenses`);
    console.log(`- ${sampleAccounts.length} accounts`);
    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seed();
