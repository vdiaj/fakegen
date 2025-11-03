import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Car, Hash, Palette } from "lucide-react";

export type VehicleData = {
  manufacturer: string;
  model: string;
  type: string;
  fuel: string;
  vin: string;
  color: string;
  vrm: string;
};

interface VehicleCardProps {
  vehicle: VehicleData;
  onCopyField: (text: string, label: string) => void;
}

export const VehicleCard = ({ vehicle, onCopyField }: VehicleCardProps) => {
  const copyFullData = () => {
    const fullText = `Manufacturer: ${vehicle.manufacturer}
Model: ${vehicle.model}
Type: ${vehicle.type}
Fuel: ${vehicle.fuel}
VIN: ${vehicle.vin}
Color: ${vehicle.color}
VRM: ${vehicle.vrm}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{vehicle.manufacturer} {vehicle.model}</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={copyFullData}
            className="gap-2 self-start sm:self-auto"
          >
            <Copy className="h-4 w-4" />
            <span className="hidden sm:inline">Copy All</span>
            <span className="sm:hidden">Copy</span>
          </Button>
        </div>
      </div>
      
      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6 lg:grid-cols-3">
        <DataField
          icon={<Car className="h-4 w-4" />}
          label="Type"
          value={vehicle.type}
          onCopy={() => onCopyField(vehicle.type, "Type")}
        />
        <DataField
          icon={<Car className="h-4 w-4" />}
          label="Fuel"
          value={vehicle.fuel}
          onCopy={() => onCopyField(vehicle.fuel, "Fuel")}
        />
        <DataField
          icon={<Hash className="h-4 w-4" />}
          label="VIN"
          value={vehicle.vin}
          onCopy={() => onCopyField(vehicle.vin, "VIN")}
        />
        <DataField
          icon={<Palette className="h-4 w-4" />}
          label="Color"
          value={vehicle.color}
          onCopy={() => onCopyField(vehicle.color, "Color")}
        />
        <DataField
          icon={<Hash className="h-4 w-4" />}
          label="VRM (Plate)"
          value={vehicle.vrm}
          onCopy={() => onCopyField(vehicle.vrm, "VRM")}
        />
      </div>
    </Card>
  );
};

const DataField = ({ 
  icon, 
  label, 
  value, 
  onCopy 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  onCopy: () => void;
}) => (
  <div className="group relative rounded-lg border bg-card p-3 transition-all hover:border-primary/50 hover:shadow-md sm:p-4">
    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
      {icon}
      <span>{label}</span>
    </div>
    <div className="flex items-start justify-between gap-2">
      <p className="break-all text-sm font-medium text-foreground">{value}</p>
      <Button
        variant="ghost"
        size="sm"
        onClick={onCopy}
        className="h-7 w-7 shrink-0 p-0 opacity-0 transition-opacity group-hover:opacity-100"
      >
        <Copy className="h-3.5 w-3.5" />
      </Button>
    </div>
  </div>
);
