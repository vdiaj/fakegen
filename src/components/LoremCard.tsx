import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, FileText, Type } from "lucide-react";

export type LoremData = {
  word: string;
  words: string;
  sentence: string;
  paragraph: string;
  paragraphs: string;
  slug: string;
  lines: string;
};

interface LoremCardProps {
  lorem: LoremData;
  onCopyField: (text: string, label: string) => void;
}

export const LoremCard = ({ lorem, onCopyField }: LoremCardProps) => {
  const copyFullData = () => {
    const fullText = `Word: ${lorem.word}
Words: ${lorem.words}
Sentence: ${lorem.sentence}
Slug: ${lorem.slug}
Lines: ${lorem.lines}

Paragraph:
${lorem.paragraph}

Multiple Paragraphs:
${lorem.paragraphs}`;
    
    navigator.clipboard.writeText(fullText);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl animate-fade-in">
      <div className="border-b bg-muted/30 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            <h3 className="text-base font-semibold text-foreground sm:text-lg">Lorem Ipsum Text</h3>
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
            icon={<Type className="h-4 w-4" />}
            label="Single Word"
            value={lorem.word}
            onCopy={() => onCopyField(lorem.word, "Word")}
          />
          <DataField
            icon={<Type className="h-4 w-4" />}
            label="Multiple Words"
            value={lorem.words}
            onCopy={() => onCopyField(lorem.words, "Words")}
          />
          <DataField
            icon={<Type className="h-4 w-4" />}
            label="Slug"
            value={lorem.slug}
            onCopy={() => onCopyField(lorem.slug, "Slug")}
          />
        </div>
        
        <DataField
          icon={<FileText className="h-4 w-4" />}
          label="Sentence"
          value={lorem.sentence}
          onCopy={() => onCopyField(lorem.sentence, "Sentence")}
          fullWidth
        />
        
        <DataField
          icon={<FileText className="h-4 w-4" />}
          label="Lines"
          value={lorem.lines}
          onCopy={() => onCopyField(lorem.lines, "Lines")}
          fullWidth
        />
        
        <DataField
          icon={<FileText className="h-4 w-4" />}
          label="Paragraph"
          value={lorem.paragraph}
          onCopy={() => onCopyField(lorem.paragraph, "Paragraph")}
          fullWidth
        />
        
        <DataField
          icon={<FileText className="h-4 w-4" />}
          label="Multiple Paragraphs"
          value={lorem.paragraphs}
          onCopy={() => onCopyField(lorem.paragraphs, "Paragraphs")}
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
      <p className="max-h-32 overflow-auto break-words text-sm font-medium text-foreground">{value}</p>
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
