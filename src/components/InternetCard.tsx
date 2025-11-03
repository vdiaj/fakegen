import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Globe, Lock, User, AtSign } from "lucide-react";

export type InternetData = {
  email: string;
  username: string;
  password: string;
  domainName: string;
  url: string;
  ipv4: string;
  ipv6: string;
  userAgent: string;
  macAddress: string;
};

interface InternetCardProps {
  internet: InternetData;
  onCopyField: (text: string, label: string) => void;
}

export const InternetCard = ({ internet, onCopyField }: InternetCardProps) => {
  const copyFullData = () => {
    const fullText = `Email: ${internet.email}
Username: ${internet.username}
Password: ${internet.password}
Domain: ${internet.domainName}
URL: ${internet.url}
IPv4: ${internet.ipv4}
IPv6: ${internet.ipv6}
User Agent: ${internet.userAgent}
MAC Address: ${internet.macAddress}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">Internet Data</h3>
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
            icon={<AtSign className="h-4 w-4" />}
            label="Email"
            value={internet.email}
            onCopy={() => onCopyField(internet.email, "Email")}
          />
          <DataField
            icon={<User className="h-4 w-4" />}
            label="Username"
            value={internet.username}
            onCopy={() => onCopyField(internet.username, "Username")}
          />
          <DataField
            icon={<Lock className="h-4 w-4" />}
            label="Password"
            value={internet.password}
            onCopy={() => onCopyField(internet.password, "Password")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="Domain"
            value={internet.domainName}
            onCopy={() => onCopyField(internet.domainName, "Domain")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="IPv4"
            value={internet.ipv4}
            onCopy={() => onCopyField(internet.ipv4, "IPv4")}
          />
          <DataField
            icon={<Globe className="h-4 w-4" />}
            label="MAC Address"
            value={internet.macAddress}
            onCopy={() => onCopyField(internet.macAddress, "MAC Address")}
          />
        </div>
        
        <DataField
          icon={<Globe className="h-4 w-4" />}
          label="URL"
          value={internet.url}
          onCopy={() => onCopyField(internet.url, "URL")}
          fullWidth
        />
        
        <DataField
          icon={<Globe className="h-4 w-4" />}
          label="IPv6"
          value={internet.ipv6}
          onCopy={() => onCopyField(internet.ipv6, "IPv6")}
          fullWidth
        />
        
        <DataField
          icon={<Globe className="h-4 w-4" />}
          label="User Agent"
          value={internet.userAgent}
          onCopy={() => onCopyField(internet.userAgent, "User Agent")}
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
