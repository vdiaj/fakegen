import { useState } from "react";
import { faker } from "@faker-js/faker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Globe, MapPin, RefreshCw, Download, Hash, Trash2, User, CreditCard, Wifi } from "lucide-react";
import { AddressCard, type AddressData } from "@/components/AddressCard";
import { PersonCard, type PersonData } from "@/components/PersonCard";
import { FinanceCard, type FinanceData } from "@/components/FinanceCard";
import { InternetCard, type InternetData } from "@/components/InternetCard";
import { generateAddress, generatePerson, generateFinance, generateInternet, exportToJSON, exportToCSV } from "@/lib/dataGenerators";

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
  const [persons, setPersons] = useState<PersonData[]>([]);
  const [finances, setFinances] = useState<FinanceData[]>([]);
  const [internets, setInternets] = useState<InternetData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [batchCount, setBatchCount] = useState("1");
  const [seed, setSeed] = useState("");
  const [activeTab, setActiveTab] = useState("addresses");

  const getCountryLabel = () => LOCALES.find(l => l.value === selectedLocale)?.label || "Unknown";

  const handleGenerate = (type: string) => {
    setIsGenerating(true);
    
    const count = Math.min(Math.max(parseInt(batchCount) || 1, 1), 50);
    
    if (seed) {
      faker.seed(parseInt(seed));
    }
    
    setTimeout(() => {
      const newItems = Array.from({ length: count }, () => {
        switch (type) {
          case "addresses":
            return generateAddress(getCountryLabel());
          case "persons":
            return generatePerson();
          case "finances":
            return generateFinance();
          case "internets":
            return generateInternet();
          default:
            return null;
        }
      }).filter(Boolean);
      
      switch (type) {
        case "addresses":
          setAddresses(prev => [...newItems as AddressData[], ...prev]);
          break;
        case "persons":
          setPersons(prev => [...newItems as PersonData[], ...prev]);
          break;
        case "finances":
          setFinances(prev => [...newItems as FinanceData[], ...prev]);
          break;
        case "internets":
          setInternets(prev => [...newItems as InternetData[], ...prev]);
          break;
      }
      
      setIsGenerating(false);
      toast.success(`Generated ${count} ${type}!`);
    }, 300);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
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
    toast.success("Full address copied!");
  };

  const handleExport = (format: 'json' | 'csv') => {
    let data: any[] = [];
    let filename = '';
    
    switch (activeTab) {
      case "addresses":
        data = addresses;
        filename = 'addresses';
        break;
      case "persons":
        data = persons;
        filename = 'persons';
        break;
      case "finances":
        data = finances;
        filename = 'finances';
        break;
      case "internets":
        data = internets;
        filename = 'internet-data';
        break;
    }
    
    if (data.length === 0) {
      toast.error("No data to export!");
      return;
    }
    
    if (format === 'json') {
      exportToJSON(data, filename);
    } else {
      exportToCSV(data, filename);
    }
    
    toast.success(`Exported ${data.length} items as ${format.toUpperCase()}!`);
  };

  const handleClearAll = () => {
    switch (activeTab) {
      case "addresses":
        setAddresses([]);
        break;
      case "persons":
        setPersons([]);
        break;
      case "finances":
        setFinances([]);
        break;
      case "internets":
        setInternets([]);
        break;
    }
    toast.success("Cleared all data!");
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case "addresses":
        return addresses;
      case "persons":
        return persons;
      case "finances":
        return finances;
      case "internets":
        return internets;
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur shadow-sm supports-[backdrop-filter]:bg-card/80">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow shadow-glow sm:h-12 sm:w-12">
              <Globe className="h-5 w-5 text-primary-foreground sm:h-6 sm:w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground sm:text-2xl">Faker Forge</h1>
              <p className="text-xs text-muted-foreground sm:text-sm">Professional fake data generator</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          {/* Tab Navigation */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <TabsList className="grid h-auto w-full grid-cols-2 gap-2 bg-muted/30 p-2 sm:grid-cols-4">
              <TabsTrigger value="addresses" className="gap-2 text-xs sm:text-sm">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Addresses</span>
                <span className="sm:hidden">Address</span>
              </TabsTrigger>
              <TabsTrigger value="persons" className="gap-2 text-xs sm:text-sm">
                <User className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Personal</span>
                <span className="sm:hidden">Person</span>
              </TabsTrigger>
              <TabsTrigger value="finances" className="gap-2 text-xs sm:text-sm">
                <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Finance</span>
                <span className="sm:hidden">Finance</span>
              </TabsTrigger>
              <TabsTrigger value="internets" className="gap-2 text-xs sm:text-sm">
                <Wifi className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Internet</span>
                <span className="sm:hidden">Web</span>
              </TabsTrigger>
            </TabsList>
          </Card>

          {/* Generator Controls */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-4 sm:p-8">
              <div className="mb-4 text-center sm:mb-6">
                <h2 className="mb-2 text-xl font-bold text-foreground sm:text-3xl">Generate Data</h2>
                <p className="text-xs text-muted-foreground sm:text-sm">Configure and generate realistic fake data</p>
              </div>
              
              <div className="mx-auto space-y-3 sm:max-w-4xl sm:space-y-4">
                {/* Locale Selection (only for addresses) */}
                {activeTab === "addresses" && (
                  <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-foreground sm:text-sm">Country/Locale</label>
                      <Select value={selectedLocale} onValueChange={setSelectedLocale}>
                        <SelectTrigger className="h-10 bg-card shadow-sm sm:h-12">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LOCALES.map((locale) => (
                            <SelectItem key={locale.value} value={locale.value}>
                              <span className="flex items-center gap-2">
                                <span className="text-base sm:text-lg">{locale.flag}</span>
                                <span className="text-xs sm:text-sm">{locale.label}</span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium text-foreground sm:text-sm">Batch Count (1-50)</label>
                      <Input
                        type="number"
                        min="1"
                        max="50"
                        value={batchCount}
                        onChange={(e) => setBatchCount(e.target.value)}
                        className="h-10 bg-card shadow-sm sm:h-12"
                        placeholder="1"
                      />
                    </div>
                  </div>
                )}
                
                {activeTab !== "addresses" && (
                  <div>
                    <label className="mb-2 block text-xs font-medium text-foreground sm:text-sm">Batch Count (1-50)</label>
                    <Input
                      type="number"
                      min="1"
                      max="50"
                      value={batchCount}
                      onChange={(e) => setBatchCount(e.target.value)}
                      className="h-10 bg-card shadow-sm sm:h-12"
                      placeholder="1"
                    />
                  </div>
                )}
                
                {/* Seed Input */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-foreground sm:text-sm">
                    <Hash className="mr-1 inline h-3 w-3 sm:h-4 sm:w-4" />
                    Seed (optional - for reproducible results)
                  </label>
                  <Input
                    type="number"
                    value={seed}
                    onChange={(e) => setSeed(e.target.value)}
                    className="h-10 bg-card shadow-sm sm:h-12"
                    placeholder="Leave empty for random"
                  />
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
                  <Button 
                    onClick={() => handleGenerate(activeTab)}
                    disabled={isGenerating}
                    size="lg"
                    className="h-10 flex-1 bg-gradient-to-r from-primary to-accent shadow-md transition-all hover:shadow-glow sm:h-12"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        <span className="text-xs sm:text-sm">Generating...</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        <span className="text-xs sm:text-sm">Generate</span>
                      </>
                    )}
                  </Button>
                  
                  {getCurrentData().length > 0 && (
                    <>
                      <Button
                        onClick={() => handleExport('json')}
                        variant="outline"
                        size="lg"
                        className="h-10 gap-2 sm:h-12"
                      >
                        <Download className="h-4 w-4" />
                        <span className="text-xs sm:text-sm">JSON</span>
                      </Button>
                      <Button
                        onClick={() => handleExport('csv')}
                        variant="outline"
                        size="lg"
                        className="h-10 gap-2 sm:h-12"
                      >
                        <Download className="h-4 w-4" />
                        <span className="text-xs sm:text-sm">CSV</span>
                      </Button>
                      <Button
                        onClick={handleClearAll}
                        variant="outline"
                        size="lg"
                        className="h-10 gap-2 sm:h-12"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="text-xs sm:text-sm">Clear</span>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Data Display */}
          <TabsContent value="addresses" className="mt-0 space-y-4 sm:space-y-6">
            {addresses.length === 0 ? (
              <EmptyState icon={MapPin} title="No Addresses Generated" />
            ) : (
              addresses.map((address, index) => (
                <AddressCard
                  key={index}
                  address={address}
                  onCopyField={copyToClipboard}
                  onCopyAll={copyFullAddress}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="persons" className="mt-0 space-y-4 sm:space-y-6">
            {persons.length === 0 ? (
              <EmptyState icon={User} title="No Personal Data Generated" />
            ) : (
              persons.map((person, index) => (
                <PersonCard
                  key={index}
                  person={person}
                  onCopyField={copyToClipboard}
                  onCopyAll={() => {}}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="finances" className="mt-0 space-y-4 sm:space-y-6">
            {finances.length === 0 ? (
              <EmptyState icon={CreditCard} title="No Financial Data Generated" />
            ) : (
              finances.map((finance, index) => (
                <FinanceCard
                  key={index}
                  finance={finance}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="internets" className="mt-0 space-y-4 sm:space-y-6">
            {internets.length === 0 ? (
              <EmptyState icon={Wifi} title="No Internet Data Generated" />
            ) : (
              internets.map((internet, index) => (
                <InternetCard
                  key={index}
                  internet={internet}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t bg-card py-6 sm:mt-16 sm:py-8">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground sm:text-sm">
          <p>Powered by Faker.js • Generate realistic fake data for testing and development</p>
          <p className="mt-2">All generated data is completely fictional and for testing purposes only</p>
        </div>
      </footer>
    </div>
  );
};

const EmptyState = ({ icon: Icon, title }: { icon: any; title: string }) => (
  <Card className="border-dashed p-8 text-center shadow-md sm:p-12">
    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted sm:h-20 sm:w-20">
      <Icon className="h-8 w-8 text-muted-foreground sm:h-10 sm:w-10" />
    </div>
    <h3 className="mb-2 text-lg font-semibold text-foreground sm:text-xl">{title}</h3>
    <p className="text-xs text-muted-foreground sm:text-sm">Click the generate button above to create data</p>
  </Card>
);

export default Index;
