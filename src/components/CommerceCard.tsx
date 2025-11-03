import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, ShoppingCart, Package, DollarSign, Tag } from "lucide-react";

export type CommerceData = {
  productName: string;
  department: string;
  price: string;
  productDescription: string;
  isbn: string;
  productAdjective: string;
  productMaterial: string;
};

interface CommerceCardProps {
  commerce: CommerceData;
  onCopyField: (text: string, label: string) => void;
}

export const CommerceCard = ({ commerce, onCopyField }: CommerceCardProps) => {
  const copyFullData = () => {
    const fullText = `Product: ${commerce.productName}
Department: ${commerce.department}
Price: ${commerce.price}
Description: ${commerce.productDescription}
ISBN: ${commerce.isbn}
Adjective: ${commerce.productAdjective}
Material: ${commerce.productMaterial}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{commerce.productName}</h3>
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
      
      <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          <DataField
            icon={<Tag className="h-4 w-4" />}
            label="Department"
            value={commerce.department}
            onCopy={() => onCopyField(commerce.department, "Department")}
          />
          <DataField
            icon={<DollarSign className="h-4 w-4" />}
            label="Price"
            value={commerce.price}
            onCopy={() => onCopyField(commerce.price, "Price")}
          />
          <DataField
            icon={<Package className="h-4 w-4" />}
            label="ISBN"
            value={commerce.isbn}
            onCopy={() => onCopyField(commerce.isbn, "ISBN")}
          />
          <DataField
            icon={<Tag className="h-4 w-4" />}
            label="Adjective"
            value={commerce.productAdjective}
            onCopy={() => onCopyField(commerce.productAdjective, "Adjective")}
          />
          <DataField
            icon={<Package className="h-4 w-4" />}
            label="Material"
            value={commerce.productMaterial}
            onCopy={() => onCopyField(commerce.productMaterial, "Material")}
          />
        </div>
        
        <DataField
          icon={<Package className="h-4 w-4" />}
          label="Description"
          value={commerce.productDescription}
          onCopy={() => onCopyField(commerce.productDescription, "Description")}
          fullWidth
        />
      </div>
    </Card>
  );
};

const DataField = ({ 
  icon, 
  label, 
  value, 
  onCopy,
  fullWidth = false
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  onCopy: () => void;
  fullWidth?: boolean;
}) => (
  <div className={`group relative rounded-lg border bg-card p-3 transition-all hover:border-primary/50 hover:shadow-md sm:p-4 ${fullWidth ? 'col-span-full' : ''}`}>
    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
      {icon}
      <span>{label}</span>
    </div>
    <div className="flex items-start justify-between gap-2">
      <p className="break-words text-sm font-medium text-foreground">{value}</p>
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
