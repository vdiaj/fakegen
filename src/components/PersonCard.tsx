import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, User, Cake, Briefcase, Heart } from "lucide-react";

export type PersonData = {
  fullName: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  age: number;
  jobTitle: string;
  bio: string;
};

interface PersonCardProps {
  person: PersonData;
  onCopyField: (text: string, label: string) => void;
  onCopyAll: (person: PersonData) => void;
}

export const PersonCard = ({ person, onCopyField, onCopyAll }: PersonCardProps) => {
  const copyFullData = () => {
    const fullText = `Name: ${person.fullName}
First Name: ${person.firstName}
Last Name: ${person.lastName}
Gender: ${person.gender}
Date of Birth: ${person.dateOfBirth}
Age: ${person.age}
Job Title: ${person.jobTitle}
Bio: ${person.bio}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{person.fullName}</h3>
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
            icon={<User className="h-4 w-4" />}
            label="First Name"
            value={person.firstName}
            onCopy={() => onCopyField(person.firstName, "First Name")}
          />
          <DataField
            icon={<User className="h-4 w-4" />}
            label="Last Name"
            value={person.lastName}
            onCopy={() => onCopyField(person.lastName, "Last Name")}
          />
          <DataField
            icon={<Heart className="h-4 w-4" />}
            label="Gender"
            value={person.gender}
            onCopy={() => onCopyField(person.gender, "Gender")}
          />
          <DataField
            icon={<Cake className="h-4 w-4" />}
            label="Date of Birth"
            value={person.dateOfBirth}
            onCopy={() => onCopyField(person.dateOfBirth, "Date of Birth")}
          />
          <DataField
            icon={<Cake className="h-4 w-4" />}
            label="Age"
            value={person.age.toString()}
            onCopy={() => onCopyField(person.age.toString(), "Age")}
          />
          <DataField
            icon={<Briefcase className="h-4 w-4" />}
            label="Job Title"
            value={person.jobTitle}
            onCopy={() => onCopyField(person.jobTitle, "Job Title")}
          />
        </div>
        
        <DataField
          icon={<User className="h-4 w-4" />}
          label="Bio"
          value={person.bio}
          onCopy={() => onCopyField(person.bio, "Bio")}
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
