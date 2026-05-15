import mongoose, { Schema, model, models } from 'mongoose';

const AccountSchema = new Schema(
  {
    section: { type: String, enum: ['family', 'personal', 'wife'], required: true, unique: true },
    balance: { type: Number, default: 0 },
    totalIncome: { type: Number, default: 0 },
    totalExpense: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Account = models.Account || model('Account', AccountSchema);
