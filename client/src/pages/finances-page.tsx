import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { TransactionForm } from "@/components/finances/transaction-form";
import { TransactionList } from "@/components/finances/transaction-list";
import type { Transaction } from "@shared/schema";

export default function FinancesPage() {
  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Financial Management</h1>
        
        <div className="grid gap-6">
          <TransactionForm />
          
          {isLoading ? (
            <div>Loading transactions...</div>
          ) : (
            <TransactionList transactions={transactions || []} />
          )}
        </div>
      </main>
    </div>
  );
}
