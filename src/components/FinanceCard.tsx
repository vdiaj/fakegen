import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, CreditCard, DollarSign, Building2, Hash } from "lucide-react";

export type FinanceData = {
  cardNumber: string;
  cardType: string;
  cvv: string;
  expiryDate: string;
  iban: string;
  bic: string;
  accountNumber: string;
  currency: string;
  amount: string;
};

interface FinanceCardProps {
  finance: FinanceData;
  onCopyField: (text: string, label: string) => void;
}

export const FinanceCard = ({ finance, onCopyField }: FinanceCardProps) => {
  const copyFullData = () => {
    const fullText = `Card Number: ${finance.cardNumber}
Card Type: ${finance.cardType}
CVV: ${finance.cvv}
Expiry Date: ${finance.expiryDate}
IBAN: ${finance.iban}
BIC: ${finance.bic}
Account Number: ${finance.accountNumber}
Currency: ${finance.currency}
Amount: ${finance.amount}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{finance.cardType} Card</h3>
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
          icon={<CreditCard className="h-4 w-4" />}
          label="Card Number"
          value={finance.cardNumber}
          onCopy={() => onCopyField(finance.cardNumber, "Card Number")}
        />
        <DataField
          icon={<Hash className="h-4 w-4" />}
          label="CVV"
          value={finance.cvv}
          onCopy={() => onCopyField(finance.cvv, "CVV")}
        />
        <DataField
          icon={<CreditCard className="h-4 w-4" />}
          label="Expiry Date"
          value={finance.expiryDate}
          onCopy={() => onCopyField(finance.expiryDate, "Expiry Date")}
        />
        <DataField
          icon={<Building2 className="h-4 w-4" />}
          label="IBAN"
          value={finance.iban}
          onCopy={() => onCopyField(finance.iban, "IBAN")}
        />
        <DataField
          icon={<Building2 className="h-4 w-4" />}
          label="BIC"
          value={finance.bic}
          onCopy={() => onCopyField(finance.bic, "BIC")}
        />
        <DataField
          icon={<Hash className="h-4 w-4" />}
          label="Account Number"
          value={finance.accountNumber}
          onCopy={() => onCopyField(finance.accountNumber, "Account Number")}
        />
        <DataField
          icon={<DollarSign className="h-4 w-4" />}
          label="Currency"
          value={finance.currency}
          onCopy={() => onCopyField(finance.currency, "Currency")}
        />
        <DataField
          icon={<DollarSign className="h-4 w-4" />}
          label="Amount"
          value={finance.amount}
          onCopy={() => onCopyField(finance.amount, "Amount")}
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
