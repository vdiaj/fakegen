import { useState } from "react";
import { faker } from "@faker-js/faker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Copy, Globe, MapPin, User, Mail, Phone, Building, Hash, RefreshCw } from "lucide-react";

type AddressData = {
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

const LOCALES = [
  { value: "en_US", label: "United States", flag: "🇺🇸" },
  { value: "en_GB", label: "United Kingdom", flag: "🇬🇧" },
  { value: "en_CA", label: "Canada", flag: "🇨🇦" },
  { value: "en_AU", label: "Australia", flag: "🇦🇺" },
  { value: "de", label: "Germany", flag: "🇩🇪" },
  { value: "fr", label: "France", flag: "🇫🇷" },
  { value: "es", label: "Spain", flag: "🇪🇸" },
  { value: "it", label: "Italy", flag: "🇮🇹" },
  { value: "pt_BR", label: "Brazil", flag: "🇧🇷" },
  { value: "ja", label: "Japan", flag: "🇯🇵" },
  { value: "ko", label: "South Korea", flag: "🇰🇷" },
  { value: "zh_CN", label: "China", flag: "🇨🇳" },
  { value: "nl", label: "Netherlands", flag: "🇳🇱" },
  { value: "pl", label: "Poland", flag: "🇵🇱" },
  { value: "ru", label: "Russia", flag: "🇷🇺" },
  { value: "tr", label: "Turkey", flag: "🇹🇷" },
  { value: "sv", label: "Sweden", flag: "🇸🇪" },
  { value: "nb_NO", label: "Norway", flag: "🇳🇴" },
  { value: "da", label: "Denmark", flag: "🇩🇰" },
  { value: "fi", label: "Finland", flag: "🇫🇮" },
];

const Index = () => {
  const [selectedLocale, setSelectedLocale] = useState("en_US");
  const [addresses, setAddresses] = useState<AddressData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAddress = () => {
    setIsGenerating(true);
    
    // Simulate slight delay for better UX
    setTimeout(() => {
      const newAddress: AddressData = {
        fullName: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: LOCALES.find(l => l.value === selectedLocale)?.label || "Unknown",
        company: faker.company.name(),
      };
      
      setAddresses([newAddress, ...addresses]);
      setIsGenerating(false);
      toast.success("Address generated successfully!");
    }, 300);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const copyFullAddress = (address: AddressData) => {
    const fullText = `Name: ${address.fullName}
Email: ${address.email}
Phone: ${address.phone}
Street: ${address.street}
City: ${address.city}
State: ${address.state}
ZIP: ${address.zipCode}
Country: ${address.country}
Company: ${address.company}`;
    
    navigator.clipboard.writeText(fullText);
    toast.success("Full address copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow shadow-glow">
              <Globe className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">World Address Generator</h1>
              <p className="text-sm text-muted-foreground">Generate realistic fake addresses from 70+ countries</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Generator Controls */}
        <Card className="mb-8 overflow-hidden border-0 shadow-lg">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8">
            <div className="mb-6 text-center">
              <h2 className="mb-2 text-3xl font-bold text-foreground">Generate Fake Address</h2>
              <p className="text-muted-foreground">Select a country and generate realistic address data instantly</p>
            </div>
            
            <div className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <label className="mb-2 block text-sm font-medium text-foreground">Select Country</label>
                <Select value={selectedLocale} onValueChange={setSelectedLocale}>
                  <SelectTrigger className="h-12 bg-card shadow-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCALES.map((locale) => (
                      <SelectItem key={locale.value} value={locale.value}>
                        <span className="flex items-center gap-2">
                          <span className="text-lg">{locale.flag}</span>
                          <span>{locale.label}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button 
                  onClick={generateAddress}
                  disabled={isGenerating}
                  size="lg"
                  className="h-12 w-full bg-gradient-to-r from-primary to-accent shadow-md transition-all hover:shadow-glow sm:w-auto sm:px-8"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Generate Address
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Generated Addresses */}
        {addresses.length === 0 ? (
          <Card className="border-dashed p-12 text-center shadow-md">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <MapPin className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">No Addresses Generated Yet</h3>
            <p className="text-muted-foreground">Click the generate button above to create your first fake address</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {addresses.map((address, index) => (
              <Card key={index} className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
                <div className="border-b bg-muted/30 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">{address.fullName}</h3>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyFullAddress(address)}
                      className="gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      Copy All
                    </Button>
                  </div>
                </div>
                
                <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
                  <AddressField
                    icon={<Mail className="h-4 w-4" />}
                    label="Email"
                    value={address.email}
                    onCopy={() => copyToClipboard(address.email, "Email")}
                  />
                  <AddressField
                    icon={<Phone className="h-4 w-4" />}
                    label="Phone"
                    value={address.phone}
                    onCopy={() => copyToClipboard(address.phone, "Phone")}
                  />
                  <AddressField
                    icon={<MapPin className="h-4 w-4" />}
                    label="Street"
                    value={address.street}
                    onCopy={() => copyToClipboard(address.street, "Street")}
                  />
                  <AddressField
                    icon={<Building className="h-4 w-4" />}
                    label="City"
                    value={address.city}
                    onCopy={() => copyToClipboard(address.city, "City")}
                  />
                  <AddressField
                    icon={<MapPin className="h-4 w-4" />}
                    label="State"
                    value={address.state}
                    onCopy={() => copyToClipboard(address.state, "State")}
                  />
                  <AddressField
                    icon={<Hash className="h-4 w-4" />}
                    label="ZIP Code"
                    value={address.zipCode}
                    onCopy={() => copyToClipboard(address.zipCode, "ZIP Code")}
                  />
                  <AddressField
                    icon={<Globe className="h-4 w-4" />}
                    label="Country"
                    value={address.country}
                    onCopy={() => copyToClipboard(address.country, "Country")}
                  />
                  <AddressField
                    icon={<Building className="h-4 w-4" />}
                    label="Company"
                    value={address.company}
                    onCopy={() => copyToClipboard(address.company, "Company")}
                  />
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Powered by Faker.js • Generate realistic fake data for testing and development</p>
          <p className="mt-2">All generated data is completely fictional and for testing purposes only</p>
        </div>
      </footer>
    </div>
  );
};

// Helper component for address fields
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
  <div className="group relative rounded-lg border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md">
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

export default Index;
