import { useState, useEffect } from "react";
import { faker } from "@faker-js/faker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Globe, MapPin, RefreshCw, Download, Hash, Trash2, User, CreditCard, Wifi, ShoppingCart, Car, Building, FileText, Search } from "lucide-react";
import { AddressCard, type AddressData } from "@/components/AddressCard";
import { PersonCard, type PersonData } from "@/components/PersonCard";
import { FinanceCard, type FinanceData } from "@/components/FinanceCard";
import { InternetCard, type InternetData } from "@/components/InternetCard";
import { CommerceCard, type CommerceData } from "@/components/CommerceCard";
import { VehicleCard, type VehicleData } from "@/components/VehicleCard";
import { CompanyCard, type CompanyData } from "@/components/CompanyCard";
import { LoremCard, type LoremData } from "@/components/LoremCard";
import { generateAddress, generatePerson, generateFinance, generateInternet, generateCommerce, generateVehicle, generateCompany, generateLorem, exportToJSON, exportToCSV } from "@/lib/dataGenerators";
import { LOCALES } from "@/lib/locales";
import { saveToStorage, loadFromStorage, clearStorage, savePreference, loadPreference, STORAGE_KEYS } from "@/lib/storage";

const Index = () => {
  const [selectedLocale, setSelectedLocale] = useState(loadPreference(STORAGE_KEYS.LAST_LOCALE, "en_US"));
  const [addresses, setAddresses] = useState<AddressData[]>([]);
  const [persons, setPersons] = useState<PersonData[]>([]);
  const [finances, setFinances] = useState<FinanceData[]>([]);
  const [internets, setInternets] = useState<InternetData[]>([]);
  const [commerces, setCommerces] = useState<CommerceData[]>([]);
  const [vehicles, setVehicles] = useState<VehicleData[]>([]);
  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [lorems, setLorems] = useState<LoremData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [batchCount, setBatchCount] = useState("1");
  const [seed, setSeed] = useState(loadPreference(STORAGE_KEYS.LAST_SEED, ""));
  const [activeTab, setActiveTab] = useState(loadPreference(STORAGE_KEYS.LAST_TAB, "addresses"));
  const [searchQuery, setSearchQuery] = useState("");

  // Load data from localStorage on mount
  useEffect(() => {
    setAddresses(loadFromStorage<AddressData>(STORAGE_KEYS.ADDRESSES));
    setPersons(loadFromStorage<PersonData>(STORAGE_KEYS.PERSONS));
    setFinances(loadFromStorage<FinanceData>(STORAGE_KEYS.FINANCES));
    setInternets(loadFromStorage<InternetData>(STORAGE_KEYS.INTERNETS));
    setCommerces(loadFromStorage<CommerceData>(STORAGE_KEYS.COMMERCES));
    setVehicles(loadFromStorage<VehicleData>(STORAGE_KEYS.VEHICLES));
    setCompanies(loadFromStorage<CompanyData>(STORAGE_KEYS.COMPANIES));
    setLorems(loadFromStorage<LoremData>(STORAGE_KEYS.LOREMS));
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ADDRESSES, addresses);
  }, [addresses]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PERSONS, persons);
  }, [persons]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.FINANCES, finances);
  }, [finances]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.INTERNETS, internets);
  }, [internets]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.COMMERCES, commerces);
  }, [commerces]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.VEHICLES, vehicles);
  }, [vehicles]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.COMPANIES, companies);
  }, [companies]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LOREMS, lorems);
  }, [lorems]);

  // Save preferences
  useEffect(() => {
    savePreference(STORAGE_KEYS.LAST_LOCALE, selectedLocale);
  }, [selectedLocale]);

  useEffect(() => {
    savePreference(STORAGE_KEYS.LAST_SEED, seed);
  }, [seed]);

  useEffect(() => {
    savePreference(STORAGE_KEYS.LAST_TAB, activeTab);
  }, [activeTab]);

  const getCountryLabel = () => LOCALES.find(l => l.value === selectedLocale)?.label || "Unknown";

  const handleGenerate = (type: string) => {
    setIsGenerating(true);
    
    const count = Math.min(Math.max(parseInt(batchCount) || 1, 1), 50);
    
    if (seed) {
      faker.seed(parseInt(seed));
    }
    
    setTimeout(() => {
      try {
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
            case "commerces":
              return generateCommerce();
            case "vehicles":
              return generateVehicle();
            case "companies":
              return generateCompany();
            case "lorems":
              return generateLorem();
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
          case "commerces":
            setCommerces(prev => [...newItems as CommerceData[], ...prev]);
            break;
          case "vehicles":
            setVehicles(prev => [...newItems as VehicleData[], ...prev]);
            break;
          case "companies":
            setCompanies(prev => [...newItems as CompanyData[], ...prev]);
            break;
          case "lorems":
            setLorems(prev => [...newItems as LoremData[], ...prev]);
            break;
        }
        
        setIsGenerating(false);
        toast.success(`Generated ${count} ${type}!`);
      } catch (error) {
        setIsGenerating(false);
        toast.error("Failed to generate data. Please try again.");
        console.error("Generation error:", error);
      }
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
      case "commerces":
        data = commerces;
        filename = 'commerce-data';
        break;
      case "vehicles":
        data = vehicles;
        filename = 'vehicles';
        break;
      case "companies":
        data = companies;
        filename = 'companies';
        break;
      case "lorems":
        data = lorems;
        filename = 'lorem-text';
        break;
    }
    
    if (data.length === 0) {
      toast.error("No data to export!");
      return;
    }
    
    try {
      if (format === 'json') {
        exportToJSON(data, filename);
      } else {
        exportToCSV(data, filename);
      }
      toast.success(`Exported ${data.length} items as ${format.toUpperCase()}!`);
    } catch (error) {
      toast.error("Export failed. Please try again.");
      console.error("Export error:", error);
    }
  };

  const handleClearAll = () => {
    switch (activeTab) {
      case "addresses":
        setAddresses([]);
        clearStorage(STORAGE_KEYS.ADDRESSES);
        break;
      case "persons":
        setPersons([]);
        clearStorage(STORAGE_KEYS.PERSONS);
        break;
      case "finances":
        setFinances([]);
        clearStorage(STORAGE_KEYS.FINANCES);
        break;
      case "internets":
        setInternets([]);
        clearStorage(STORAGE_KEYS.INTERNETS);
        break;
      case "commerces":
        setCommerces([]);
        clearStorage(STORAGE_KEYS.COMMERCES);
        break;
      case "vehicles":
        setVehicles([]);
        clearStorage(STORAGE_KEYS.VEHICLES);
        break;
      case "companies":
        setCompanies([]);
        clearStorage(STORAGE_KEYS.COMPANIES);
        break;
      case "lorems":
        setLorems([]);
        clearStorage(STORAGE_KEYS.LOREMS);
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
      case "commerces":
        return commerces;
      case "vehicles":
        return vehicles;
      case "companies":
        return companies;
      case "lorems":
        return lorems;
      default:
        return [];
    }
  };

  const filterData = (data: any[]) => {
    if (!searchQuery.trim()) return data;
    
    const query = searchQuery.toLowerCase();
    return data.filter(item => 
      Object.values(item).some(value => 
        String(value).toLowerCase().includes(query)
      )
    );
  };

  const filteredData = filterData(getCurrentData());
  const totalItems = getCurrentData().length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur shadow-sm supports-[backdrop-filter]:bg-card/80">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow shadow-glow sm:h-12 sm:w-12">
                <Globe className="h-5 w-5 text-primary-foreground sm:h-6 sm:w-6" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground sm:text-2xl">Faker Forge</h1>
                <p className="text-xs text-muted-foreground sm:text-sm">Professional fake data generator</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-primary sm:text-sm">{totalItems} Items</p>
              <p className="text-xs text-muted-foreground">Generated</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          {/* Tab Navigation */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <TabsList className="grid h-auto w-full grid-cols-4 gap-1 bg-muted/30 p-2 sm:gap-2 lg:grid-cols-8">
              <TabsTrigger value="addresses" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Address</span>
              </TabsTrigger>
              <TabsTrigger value="persons" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <User className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Person</span>
              </TabsTrigger>
              <TabsTrigger value="finances" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Finance</span>
              </TabsTrigger>
              <TabsTrigger value="internets" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <Wifi className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Internet</span>
              </TabsTrigger>
              <TabsTrigger value="commerces" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Commerce</span>
              </TabsTrigger>
              <TabsTrigger value="vehicles" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <Car className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Vehicle</span>
              </TabsTrigger>
              <TabsTrigger value="companies" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <Building className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Company</span>
              </TabsTrigger>
              <TabsTrigger value="lorems" className="gap-1 text-xs sm:gap-2 sm:text-sm">
                <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Lorem</span>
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
                        <SelectContent className="max-h-[300px]">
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

          {/* Search Bar */}
          {getCurrentData().length > 0 && (
            <Card className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search in generated data..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {searchQuery && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Showing {filteredData.length} of {totalItems} items
                </p>
              )}
            </Card>
          )}

          {/* Data Display */}
          <TabsContent value="addresses" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={MapPin} title="No Addresses" isEmpty={addresses.length === 0} />
            ) : (
              filteredData.map((address: AddressData, index) => (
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
            {filteredData.length === 0 ? (
              <EmptyState icon={User} title="No Personal Data" isEmpty={persons.length === 0} />
            ) : (
              filteredData.map((person: PersonData, index) => (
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
            {filteredData.length === 0 ? (
              <EmptyState icon={CreditCard} title="No Financial Data" isEmpty={finances.length === 0} />
            ) : (
              filteredData.map((finance: FinanceData, index) => (
                <FinanceCard
                  key={index}
                  finance={finance}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="internets" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={Wifi} title="No Internet Data" isEmpty={internets.length === 0} />
            ) : (
              filteredData.map((internet: InternetData, index) => (
                <InternetCard
                  key={index}
                  internet={internet}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="commerces" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={ShoppingCart} title="No Commerce Data" isEmpty={commerces.length === 0} />
            ) : (
              filteredData.map((commerce: CommerceData, index) => (
                <CommerceCard
                  key={index}
                  commerce={commerce}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="vehicles" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={Car} title="No Vehicle Data" isEmpty={vehicles.length === 0} />
            ) : (
              filteredData.map((vehicle: VehicleData, index) => (
                <VehicleCard
                  key={index}
                  vehicle={vehicle}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="companies" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={Building} title="No Company Data" isEmpty={companies.length === 0} />
            ) : (
              filteredData.map((company: CompanyData, index) => (
                <CompanyCard
                  key={index}
                  company={company}
                  onCopyField={copyToClipboard}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="lorems" className="mt-0 space-y-4 sm:space-y-6">
            {filteredData.length === 0 ? (
              <EmptyState icon={FileText} title="No Lorem Text" isEmpty={lorems.length === 0} />
            ) : (
              filteredData.map((lorem: LoremData, index) => (
                <LoremCard
                  key={index}
                  lorem={lorem}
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
          <p className="font-medium">Powered by Faker.js • 70+ Locales • 10 Data Types</p>
          <p className="mt-2">Generate realistic fake data for testing and development</p>
          <p className="mt-1">All generated data is completely fictional and for testing purposes only</p>
        </div>
      </footer>
    </div>
  );
};

const EmptyState = ({ icon: Icon, title, isEmpty }: { icon: any; title: string; isEmpty: boolean }) => (
  <Card className="border-dashed p-8 text-center shadow-md sm:p-12">
    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted sm:h-20 sm:w-20">
      <Icon className="h-8 w-8 text-muted-foreground sm:h-10 sm:w-10" />
    </div>
    <h3 className="mb-2 text-lg font-semibold text-foreground sm:text-xl">{title}</h3>
    <p className="text-xs text-muted-foreground sm:text-sm">
      {isEmpty ? "Click the generate button above to create data" : "No results match your search"}
    </p>
  </Card>
);

export default Index;
