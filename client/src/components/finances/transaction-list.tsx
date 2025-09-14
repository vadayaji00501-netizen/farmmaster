import { format } from "date-fns";
import type { Transaction } from "@shared/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  const totalBalance = transactions.reduce((sum, tx) => sum + Number(tx.amount), 0);

  return (
    <div className="space-y-4">
      <div className="bg-card p-6 rounded-lg border shadow-sm">
        <div className="text-2xl font-semibold">
          Balance: {totalBalance.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD'
          })}
        </div>
      </div>

      <div className="bg-card rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>
                  {format(new Date(tx.date), "MMM d, yyyy")}
                </TableCell>
                <TableCell className="capitalize">{tx.category}</TableCell>
                <TableCell>{tx.description}</TableCell>
                <TableCell className={`text-right ${Number(tx.amount) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {Number(tx.amount).toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD'
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
