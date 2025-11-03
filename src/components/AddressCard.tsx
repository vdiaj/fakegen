import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, User, Mail, Phone, MapPin, Building, Hash, Globe } from "lucide-react";

export type AddressData = {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  company: string;
};

interface AddressCardProps {
  address: AddressData;
  onCopyField: (text: string, label: string) => void;
  onCopyAll: (address: AddressData) => void;
}

export const AddressCard = ({ address, onCopyField, onCopyAll }: AddressCardProps) => {
  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{address.fullName}</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onCopyAll(address)}
            className="gap-2 self-start sm:self-auto"
          >
            <Copy className="h-4 w-4" />
            <span className="hidden sm:inline">Copy All</span>
            <span className="sm:hidden">Copy</span>
          </Button>
        </div>
      </div>
      
      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6 lg:grid-cols-3">
        <AddressField
          icon={<Mail className="h-4 w-4" />}
          label="Email"
          value={address.email}
          onCopy={() => onCopyField(address.email, "Email")}
        />
        <AddressField
          icon={<Phone className="h-4 w-4" />}
          label="Phone"
          value={address.phone}
          onCopy={() => onCopyField(address.phone, "Phone")}
        />
        <AddressField
          icon={<MapPin className="h-4 w-4" />}
          label="Street"
          value={address.street}
          onCopy={() => onCopyField(address.street, "Street")}
        />
        <AddressField
          icon={<Building className="h-4 w-4" />}
          label="City"
          value={address.city}
          onCopy={() => onCopyField(address.city, "City")}
        />
        <AddressField
          icon={<MapPin className="h-4 w-4" />}
          label="State"
          value={address.state}
          onCopy={() => onCopyField(address.state, "State")}
        />
        <AddressField
          icon={<Hash className="h-4 w-4" />}
          label="ZIP Code"
          value={address.zipCode}
          onCopy={() => onCopyField(address.zipCode, "ZIP Code")}
        />
        <AddressField
          icon={<Globe className="h-4 w-4" />}
          label="Country"
          value={address.country}
          onCopy={() => onCopyField(address.country, "Country")}
        />
        <AddressField
          icon={<Building className="h-4 w-4" />}
          label="Company"
          value={address.company}
          onCopy={() => onCopyField(address.company, "Company")}
        />
      </div>
    </Card>
  );
};

const AddressField = ({ 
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
