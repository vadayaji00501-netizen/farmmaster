import { useQuery } from "@tanstack/react-query";
import { type Crop } from "@shared/schema";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function YieldChart() {
  const { data: crops } = useQuery<Crop[]>({
    queryKey: ["/api/crops"],
  });

  const chartData = crops
    ?.filter((crop) => crop.yield)
    ?.map((crop) => ({
      name: crop.name,
      yield: Number(crop.yield),
    }))
    ?.reduce((acc, curr) => {
      const existing = acc.find((item) => item.name === curr.name);
      if (existing) {
        existing.yield += curr.yield;
      } else {
        acc.push(curr);
      }
      return acc;
    }, [] as { name: string; yield: number }[]) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crop Yields</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                interval={0}
              />
              <YAxis
                label={{
                  value: "Yield (kg)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="yield"
                fill="hsl(var(--primary))"
                name="Total Yield (kg)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
