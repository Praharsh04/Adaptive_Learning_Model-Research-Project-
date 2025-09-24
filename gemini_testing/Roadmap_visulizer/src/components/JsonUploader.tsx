import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface JsonUploaderProps {
  onDataLoad: (data: any) => void;
}

const JsonUploader = ({ onDataLoad }: JsonUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileRead = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target?.result as string);
        setFileName(file.name);
        onDataLoad(jsonData);
        toast({
          title: "Success!",
          description: `Loaded roadmap data from ${file.name}`,
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Invalid JSON file. Please check the file format.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const jsonFile = files.find(file => file.type === "application/json" || file.name.endsWith('.json'));
    
    if (jsonFile) {
      handleFileRead(jsonFile);
    } else {
      toast({
        title: "Invalid file",
        description: "Please upload a JSON file.",
        variant: "destructive",
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file);
    }
  };

  const clearFile = () => {
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
        >
          {fileName ? (
            <div className="space-y-4">
              <FileText className="w-12 h-12 text-success mx-auto" />
              <div>
                <p className="font-medium text-success">File loaded!</p>
                <p className="text-sm text-muted-foreground mt-1">{fileName}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFile}
                className="gap-2"
              >
                <X className="w-4 h-4" />
                Clear
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
              <div>
                <p className="font-medium">Upload JSON Roadmap</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Drop your JSON file here or click to browse
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="gap-2"
              >
                <Upload className="w-4 h-4" />
                Choose File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          )}
        </div>
        
        <div className="mt-4 text-xs text-muted-foreground">
          <p>Supported format: JSON files with career roadmap structure</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default JsonUploader;