import { Button } from "@/components/ui/button";
import { BookOpen, Download, Github, Menu } from "lucide-react";

const RoadmapHeader = () => {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">AI/ML Roadmap</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#roadmap" className="text-sm font-medium hover:text-primary transition-colors">
              Roadmap
            </a>
            <a href="#analysis" className="text-sm font-medium hover:text-primary transition-colors">
              Analysis
            </a>
            <a href="#resources" className="text-sm font-medium hover:text-primary transition-colors">
              Resources
            </a>
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Github className="w-4 h-4 mr-2" />
            GitHub
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Track Progress
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default RoadmapHeader;