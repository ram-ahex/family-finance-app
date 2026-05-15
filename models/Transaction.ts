import mongoose, { Schema, model, models } from 'mongoose';

const TransactionSchema = new Schema(
  {
    type: { type: String, enum: ['income', 'expense', 'transfer'], required: true },
    amount: { type: Number, required: true },
    section: { type: String, enum: ['family', 'personal', 'wife'], required: true },
    fromSection: { type: String, enum: ['family', 'personal', 'wife'] },
    toSection: { type: String, enum: ['family', 'personal', 'wife'] },
    description: { type: String, required: true },
    date: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

TransactionSchema.index({ section: 1, date: -1 });
TransactionSchema.index({ type: 1 });

export const Transaction = models.Transaction || model('Transaction', TransactionSchema);
