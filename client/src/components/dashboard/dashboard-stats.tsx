import { useQuery } from "@tanstack/react-query";
import { type Field, type Crop, type Transaction } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Sprout, Cloud, DollarSign } from "lucide-react";

export function DashboardStats() {
  const { data: fields } = useQuery<Field[]>({
    queryKey: ["/api/fields"],
  });

  const { data: transactions } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const totalFields = fields?.length || 0;
  const totalAcres = fields?.reduce((sum, field) => sum + Number(field.size), 0) || 0;
  const balance = transactions?.reduce((sum, tx) => sum + Number(tx.amount), 0) || 0;

  const stats = [
    {
      title: "Total Fields",
      value: totalFields,
      description: `${totalAcres.toFixed(1)} acres total`,
      icon: MapPin,
    },
    {
      title: "Active Crops",
      value: "Loading...",
      description: "Across all fields",
      icon: Sprout,
    },
    {
      title: "Recent Weather",
      value: "Loading...",
      description: "Average conditions",
      icon: Cloud,
    },
    {
      title: "Balance",
      value: balance.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      }),
      description: "Total profit/loss",
      icon: DollarSign,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
