import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Target, Users, TrendingUp, Download, Github, Star, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import JsonUploader from "@/components/JsonUploader";

const Index = () => {
  const [showUploader, setShowUploader] = useState(false);

  const handleDataLoad = (data: any) => {
    // Store the uploaded data in localStorage for the Roadmap component to use
    localStorage.setItem('uploadedRoadmapData', JSON.stringify(data));
    // Navigate to roadmap page
    window.location.href = '/roadmap';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">AI</span>
            </div>
            <span className="font-semibold text-lg">Career Roadmaps</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Roadmaps
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Guides
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">Login</Button>
            <Button size="sm">Sign Up</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6">
              Interactive Career Guidance
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              AI/ML Engineer
              <span className="block text-primary">Career Roadmap</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform your career with a structured, interactive learning path. 
              Track progress, access curated resources, and build expertise systematically.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/roadmap" className="flex items-center gap-2">
                  View Sample Roadmap
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="flex items-center gap-2"
                onClick={() => setShowUploader(!showUploader)}
              >
                <Upload className="w-4 h-4" />
                Upload Your JSON
              </Button>
              <Button variant="outline" size="lg" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Guide
              </Button>
            </div>
            
            {showUploader && (
              <div className="mt-8">
                <JsonUploader onDataLoad={handleDataLoad} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Roadmaps?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Structured learning paths designed by industry experts to accelerate your career growth.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <BookOpen className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Curated Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Hand-picked resources and learning materials from industry experts.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Target className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Progress Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Visual progress indicators to keep you motivated and on track.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <TrendingUp className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Skill Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Regular assessments to validate your learning and progress.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Users className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Connect with fellow learners and industry professionals.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Join Thousands of Learners</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Github className="w-5 h-5" />
                  <span className="text-2xl font-bold">12.5k</span>
                  <Star className="w-4 h-4 text-warning fill-current" />
                </div>
                <p className="text-sm text-muted-foreground">GitHub Stars</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="text-2xl font-bold">45k+</span>
                </div>
                <p className="text-sm text-muted-foreground">Active Learners</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-2xl font-bold">89%</span>
                </div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
            
            <div className="mt-12">
              <Button asChild size="lg">
                <Link to="/roadmap" className="flex items-center gap-2">
                  Start Your Journey
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AI</span>
              </div>
              <span className="font-semibold text-lg">Career Roadmaps</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-muted-foreground">
              <Link to="#" className="hover:text-foreground transition-colors">About</Link>
              <Link to="#" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="#" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="#" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
            
            <p className="text-sm text-muted-foreground">
              &copy; 2024 AI Career Roadmaps. Built with modern web technologies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
