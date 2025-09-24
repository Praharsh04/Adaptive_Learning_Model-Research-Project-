import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { RotateCcw, Share2, Download, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Milestone {
  milestone: string;
  duration: string;
  difficulty: string;
  time_per_week: string;
  prerequisites: string;
  dependencies: string[];
  sub_milestones: Array<{
    topic: string;
    duration: string;
    resources: string[];
    assessment: string;
  }>;
  practical_project: string;
  success_criteria: string[];
}

interface Phase {
  phase: string;
  duration: string;
  focus: string;
  milestones: Milestone[];
}

interface RoadmapSectionProps {
  phases: Phase[];
  completedMilestones: Set<string>;
  onMilestoneToggle: (milestoneKey: string) => void;
  onResetProgress: () => void;
}

const RoadmapSection = ({ phases, completedMilestones, onMilestoneToggle, onResetProgress }: RoadmapSectionProps) => {
  const [openMilestones, setOpenMilestones] = useState<Set<string>>(new Set());

  // Calculate total milestones and completed count
  const totalMilestones = phases.reduce((total, phase) => total + phase.milestones.length, 0);
  const completedCount = completedMilestones.size;
  const overallProgress = totalMilestones > 0 ? (completedCount / totalMilestones) * 100 : 0;

  const toggleMilestoneOpen = (milestoneKey: string) => {
    setOpenMilestones(prev => {
      const newSet = new Set(prev);
      if (newSet.has(milestoneKey)) {
        newSet.delete(milestoneKey);
      } else {
        newSet.add(milestoneKey);
      }
      return newSet;
    });
  };

  return (
    <section id="roadmap" className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Interactive Learning Roadmap</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Track your progress through each phase of your AI/ML journey. Click on milestones to mark them complete and expand for detailed learning materials.
            </p>
          </div>

          {/* Progress Overview Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <CardTitle>Learning Progress</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Progress
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onResetProgress}
                    className="text-destructive hover:text-destructive"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm text-muted-foreground">
                    {completedCount} of {totalMilestones} milestones
                  </span>
                </div>
                <Progress value={overallProgress} className="h-3" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{Math.round(overallProgress)}% Complete</span>
                  <span>
                    {overallProgress > 0 
                      ? `~${Math.round((100 - overallProgress) / 100 * 18)} months remaining`
                      : "18 months to completion"
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Flowchart Roadmap */}
          <div className="relative max-w-6xl mx-auto">
            {/* Vertical connection line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-0.5 hidden md:block"></div>
            
            <div className="space-y-16">
              {phases.map((phase, index) => (
                <div key={index} className="relative">
                  {/* Phase Header Node */}
                  <div className="flex justify-center mb-8">
                    <div className="relative z-10 bg-warning text-warning-foreground px-6 py-3 rounded-lg font-semibold text-lg shadow-md border-2 border-warning/20">
                      {phase.phase}
                      <div className="text-sm font-normal opacity-90 mt-1">{phase.duration}</div>
                    </div>
                  </div>
                  
                  {/* Milestones Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {phase.milestones.map((milestone, milestoneIndex) => {
                      const milestoneKey = `${index}-${milestone.milestone}`;
                      const isCompleted = completedMilestones.has(milestoneKey);
                      const isOpen = openMilestones.has(milestoneKey);
                      const isLeft = milestoneIndex % 2 === 0;
                      
                      return (
                        <div 
                          key={milestoneIndex} 
                          className={`relative ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}
                        >
                          {/* Connection line to center */}
                          <div className={`absolute top-4 w-8 h-0.5 bg-border hidden md:block ${
                            isLeft ? 'right-0' : 'left-0'
                          }`}></div>
                          
                          <Collapsible open={isOpen} onOpenChange={() => toggleMilestoneOpen(milestoneKey)}>
                            <CollapsibleTrigger asChild>
                              <div 
                                className={`bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
                                  isCompleted 
                                    ? 'bg-success/5 border-success/20' 
                                    : 'hover:border-primary/30'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <Checkbox
                                    checked={isCompleted}
                                    onCheckedChange={() => onMilestoneToggle(milestoneKey)}
                                    className="mt-1"
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                  <div className="flex-1">
                                    <h4 className={`font-semibold mb-2 ${
                                      isCompleted ? 'line-through text-muted-foreground' : ''
                                    }`}>
                                      {milestone.milestone}
                                    </h4>
                                    
                                    <div className="flex flex-wrap gap-2 mb-3">
                                      <Badge variant="outline" className="text-xs">
                                        {milestone.duration}
                                      </Badge>
                                      <Badge className={`text-xs ${
                                        milestone.difficulty.toLowerCase() === 'beginner' 
                                          ? 'bg-success/10 text-success border-success/20' 
                                          : milestone.difficulty.toLowerCase() === 'intermediate'
                                          ? 'bg-warning/10 text-warning border-warning/20'
                                          : 'bg-destructive/10 text-destructive border-destructive/20'
                                      }`}>
                                        {milestone.difficulty}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {milestone.time_per_week}/week
                                      </Badge>
                                    </div>
                                    
                                    {/* Sub-milestones preview */}
                                    <div className="text-sm text-muted-foreground">
                                      <div className="font-medium mb-1">Topics:</div>
                                      <ul className="list-disc list-inside space-y-0.5">
                                        {milestone.sub_milestones.slice(0, 3).map((sub, subIndex) => (
                                          <li key={subIndex} className="truncate">{sub.topic}</li>
                                        ))}
                                        {milestone.sub_milestones.length > 3 && (
                                          <li className="text-primary">+{milestone.sub_milestones.length - 3} more topics...</li>
                                        )}
                                      </ul>
                                    </div>
                                  </div>
                                  <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                                </div>
                              </div>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="p-4 border-t border-border">
                              <div className="space-y-4">
                                {milestone.sub_milestones.map((sub, subIndex) => (
                                  <div key={subIndex}>
                                    <h5 className="font-semibold">{sub.topic}</h5>
                                    <p className="text-sm text-muted-foreground">Duration: {sub.duration}</p>
                                    <div className="mt-2 space-y-1">
                                      {sub.resources.map((resource, resourceIndex) => (
                                        <a 
                                          key={resourceIndex} 
                                          href={resource} 
                                          target="_blank" 
                                          rel="noopener noreferrer"
                                          className="text-sm text-primary hover:underline flex items-center gap-2"
                                        >
                                          {resource}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CollapsibleContent>
                          </Collapsible>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Connecting line to next phase */}
                  {index < phases.length - 1 && (
                    <div className="flex justify-center mt-8">
                      <div className="w-0.5 h-8 bg-border"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Completion Message */}
          {overallProgress === 100 && (
            <Card className="mt-8 bg-success/10 border-success/20">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
                <p className="text-muted-foreground mb-6">
                  You've completed your AI/ML Engineer roadmap. You're now ready to start your career in artificial intelligence and machine learning!
                </p>
                <Button className="bg-success hover:bg-success/90 text-success-foreground">
                  Start Job Search
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;