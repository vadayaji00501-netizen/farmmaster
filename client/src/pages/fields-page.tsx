import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { FieldForm } from "@/components/fields/field-form";
import { FieldMap } from "@/components/fields/field-map";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Plus } from "lucide-react";
import type { Field } from "@shared/schema";

export default function FieldsPage() {
  const { data: fields, isLoading } = useQuery<Field[]>({
    queryKey: ["/api/fields"],
  });

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Fields</h1>
          <Sheet>
            <SheetTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Field
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Add New Field</SheetTitle>
              </SheetHeader>
              <FieldForm />
            </SheetContent>
          </Sheet>
        </div>

        {isLoading ? (
          <div>Loading fields...</div>
        ) : (
          <div className="grid gap-6">
            <FieldMap fields={fields || []} />
            <div className="grid gap-4">
              {fields?.map((field) => (
                <div
                  key={field.id}
                  className="p-4 bg-card rounded-lg border shadow-sm"
                >
                  <h3 className="font-semibold">{field.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {field.size} acres - {field.soilType} soil
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
