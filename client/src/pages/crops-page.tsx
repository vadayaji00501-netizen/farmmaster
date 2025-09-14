import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { CropForm } from "@/components/crops/crop-form";
import { CropList } from "@/components/crops/crop-list";
import type { Field, Crop } from "@shared/schema";

export default function CropsPage() {
  const { data: fields } = useQuery<Field[]>({
    queryKey: ["/api/fields"],
  });

  const selectedFieldId = fields?.[0]?.id;

  const { data: crops, isLoading } = useQuery<Crop[]>({
    queryKey: [`/api/fields/${selectedFieldId}/crops`],
    enabled: !!selectedFieldId,
  });

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Crop Management</h1>
        
        <div className="grid gap-6">
          <CropForm fields={fields || []} />
          
          {isLoading ? (
            <div>Loading crops...</div>
          ) : (
            <CropList crops={crops || []} />
          )}
        </div>
      </main>
    </div>
  );
}
