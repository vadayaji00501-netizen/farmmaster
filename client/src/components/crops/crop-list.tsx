import { format } from "date-fns";
import type { Crop } from "@shared/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface CropListProps {
  crops: Crop[];
}

export function CropList({ crops }: CropListProps) {
  return (
    <div className="bg-card rounded-lg border shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Crop Type</TableHead>
            <TableHead>Planting Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Yield</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {crops.map((crop) => (
            <TableRow key={crop.id}>
              <TableCell className="font-medium">{crop.name}</TableCell>
              <TableCell>
                {format(new Date(crop.plantingDate), "MMM d, yyyy")}
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    crop.status === "Harvested"
                      ? "default"
                      : crop.status === "Growing"
                      ? "secondary"
                      : "outline"
                  }
                >
                  {crop.status}
                </Badge>
              </TableCell>
              <TableCell>
                {crop.yield ? `${crop.yield} kg` : "Not harvested"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
