import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  category: string;
  section: string;
  date: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction._id}
              className="flex items-center justify-between"
            >
              <div className="space-y-1">
                <p className="text-sm font-medium">{transaction.title}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {transaction.section}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {transaction.category}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">
                  ₹{transaction.amount.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(transaction.date), 'MMM dd')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
