import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Account } from '@/types';

interface AccountCardProps {
  account: Account;
}

export function AccountCard({ account }: AccountCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="capitalize">{account.section} Account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Balance</span>
          <span className="font-bold">₹{account.balance.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Total Income</span>
          <span className="text-sm">₹{account.totalIncome.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Total Expense</span>
          <span className="text-sm">₹{account.totalExpense.toLocaleString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}
