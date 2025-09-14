import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { WeatherForm } from "@/components/weather/weather-form";
import { WeatherChart } from "@/components/weather/weather-chart";
import type { Field, Weather } from "@shared/schema";

export default function WeatherPage() {
  const { data: fields } = useQuery<Field[]>({
    queryKey: ["/api/fields"],
  });

  const selectedFieldId = fields?.[0]?.id;

  const { data: weatherData, isLoading } = useQuery<Weather[]>({
    queryKey: [`/api/fields/${selectedFieldId}/weather`],
    enabled: !!selectedFieldId,
  });

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Weather Tracking</h1>
        
        <div className="grid gap-6">
          <WeatherForm fields={fields || []} />
          
          {isLoading ? (
            <div>Loading weather data...</div>
          ) : (
            <WeatherChart weatherData={weatherData || []} />
          )}
        </div>
      </main>
    </div>
  );
}
