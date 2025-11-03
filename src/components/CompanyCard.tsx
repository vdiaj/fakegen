import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Building, Briefcase, Globe } from "lucide-react";

export type CompanyData = {
  name: string;
  catchPhrase: string;
  bs: string;
  industry: string;
  buzzword: string;
  buzzPhrase: string;
  buzzAdjective: string;
  buzzNoun: string;
  buzzVerb: string;
};

interface CompanyCardProps {
  company: CompanyData;
  onCopyField: (text: string, label: string) => void;
}

export const CompanyCard = ({ company, onCopyField }: CompanyCardProps) => {
  const copyFullData = () => {
    const fullText = `Company: ${company.name}
Catch Phrase: ${company.catchPhrase}
BS: ${company.bs}
Industry: ${company.industry}
Buzzword: ${company.buzzword}
Buzz Phrase: ${company.buzzPhrase}
Adjective: ${company.buzzAdjective}
Noun: ${company.buzzNoun}
Verb: ${company.buzzVerb}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{company.name}</h3>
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
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          <DataField
            icon={<Briefcase className="h-4 w-4" />}
            label="Industry"
            value={company.industry}
            onCopy={() => onCopyField(company.industry, "Industry")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="Buzzword"
            value={company.buzzword}
            onCopy={() => onCopyField(company.buzzword, "Buzzword")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="Adjective"
            value={company.buzzAdjective}
            onCopy={() => onCopyField(company.buzzAdjective, "Adjective")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="Noun"
            value={company.buzzNoun}
            onCopy={() => onCopyField(company.buzzNoun, "Noun")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="Verb"
            value={company.buzzVerb}
            onCopy={() => onCopyField(company.buzzVerb, "Verb")}
          />
        </div>
        
        <DataField
          icon={<Globe className="h-4 w-4" />}
          label="Catch Phrase"
          value={company.catchPhrase}
          onCopy={() => onCopyField(company.catchPhrase, "Catch Phrase")}
          fullWidth
        />
        
        <DataField
          icon={<Briefcase className="h-4 w-4" />}
          label="Business Strategy"
          value={company.bs}
          onCopy={() => onCopyField(company.bs, "BS")}
          fullWidth
        />
        
        <DataField
          icon={<Globe className="h-4 w-4" />}
          label="Buzz Phrase"
          value={company.buzzPhrase}
          onCopy={() => onCopyField(company.buzzPhrase, "Buzz Phrase")}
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
