import mongoose, { Schema, model, models } from 'mongoose';

const ExpenseSchema = new Schema(
  {
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    section: { type: String, enum: ['family', 'personal', 'wife'], required: true },
    date: { type: Date, required: true, default: Date.now },
    notes: { type: String },
    paymentMethod: { type: String, enum: ['cash', 'card', 'upi', 'bank-transfer', 'other'] },
    recurring: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

ExpenseSchema.index({ section: 1, date: -1 });
ExpenseSchema.index({ category: 1 });

export const Expense = models.Expense || model('Expense', ExpenseSchema);
