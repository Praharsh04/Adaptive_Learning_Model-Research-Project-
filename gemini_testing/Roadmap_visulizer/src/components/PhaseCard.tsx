import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { ChevronDown, Clock, Target, BookOpen, CheckCircle } from "lucide-react";
import { useState } from "react";

interface SubMilestone {
  topic: string;
  duration: string;
  resources: string[];
  assessment: string;
}

interface Milestone {
  milestone: string;
  duration: string;
  difficulty: string;
  time_per_week: string;
  prerequisites: string;
  dependencies: string[];
  sub_milestones: SubMilestone[];
  practical_project: string;
  success_criteria: string[];
}

interface Phase {
  phase: string;
  duration: string;
  focus: string;
  milestones: Milestone[];
}

interface PhaseCardProps {
  phase: Phase;
  phaseIndex: number;
  completedMilestones: Set<string>;
  onMilestoneToggle: (milestoneKey: string) => void;
}

const PhaseCard = ({ phase, phaseIndex, completedMilestones, onMilestoneToggle }: PhaseCardProps) => {
  const [expandedMilestones, setExpandedMilestones] = useState<Set<number>>(new Set());
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-success/10 text-success border-success/20';
      case 'intermediate': return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const completedCount = phase.milestones.filter(milestone => 
    completedMilestones.has(`${phaseIndex}-${milestone.milestone}`)
  ).length;
  
  const progressPercentage = (completedCount / phase.milestones.length) * 100;

  const toggleMilestone = (milestoneIndex: number) => {
    const newExpanded = new Set(expandedMilestones);
    if (newExpanded.has(milestoneIndex)) {
      newExpanded.delete(milestoneIndex);
    } else {
      newExpanded.add(milestoneIndex);
    }
    setExpandedMilestones(newExpanded);
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">{phaseIndex + 1}</span>
              </div>
              <CardTitle className="text-xl">{phase.phase}</CardTitle>
            </div>
            <p className="text-muted-foreground mb-4">{phase.focus}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {phase.duration}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                {phase.milestones.length} Milestones
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                {completedCount}/{phase.milestones.length} Completed
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Phase Progress</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {phase.milestones.map((milestone, milestoneIndex) => {
            const milestoneKey = `${phaseIndex}-${milestone.milestone}`;
            const isCompleted = completedMilestones.has(milestoneKey);
            const isExpanded = expandedMilestones.has(milestoneIndex);

            return (
              <Card key={milestoneIndex} className="border-l-4 border-l-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={isCompleted}
                      onCheckedChange={() => onMilestoneToggle(milestoneKey)}
                      className="mt-1"
                    />
                    
                    <div className="flex-1">
                      <Collapsible>
                        <CollapsibleTrigger asChild>
                          <Button
                            variant="ghost"
                            className="w-full justify-between p-0 h-auto hover:bg-transparent"
                            onClick={() => toggleMilestone(milestoneIndex)}
                          >
                            <div className="text-left">
                              <h4 className={`font-semibold ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                                {milestone.milestone}
                              </h4>
                              <div className="flex flex-wrap gap-2 mt-2">
                                <Badge variant="outline" className="text-xs">
                                  {milestone.duration}
                                </Badge>
                                <Badge className={`text-xs ${getDifficultyColor(milestone.difficulty)}`}>
                                  {milestone.difficulty}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {milestone.time_per_week}/week
                                </Badge>
                              </div>
                            </div>
                            <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </Button>
                        </CollapsibleTrigger>
                        
                        <CollapsibleContent className="mt-4">
                          <div className="space-y-4 pl-6 border-l border-border">
                            {milestone.prerequisites && milestone.prerequisites !== "None" && (
                              <div>
                                <h5 className="font-medium text-sm mb-1">Prerequisites</h5>
                                <p className="text-sm text-muted-foreground">{milestone.prerequisites}</p>
                              </div>
                            )}

                            <div>
                              <h5 className="font-medium text-sm mb-2">Learning Topics</h5>
                              <div className="space-y-3">
                                {milestone.sub_milestones.map((sub, subIndex) => (
                                  <div key={subIndex} className="bg-muted/30 rounded-lg p-3">
                                    <div className="flex items-start gap-2 mb-2">
                                      <BookOpen className="w-4 h-4 text-primary mt-0.5" />
                                      <div>
                                        <h6 className="font-medium text-sm">{sub.topic}</h6>
                                        <Badge variant="outline" className="text-xs mt-1">
                                          {sub.duration}
                                        </Badge>
                                      </div>
                                    </div>
                                    
                                    <div className="text-xs text-muted-foreground mb-2">
                                      <span className="font-medium">Assessment: </span>
                                      {sub.assessment}
                                    </div>
                                    
                                    <details className="text-xs">
                                      <summary className="cursor-pointer text-primary font-medium mb-1">
                                        Resources ({sub.resources.length})
                                      </summary>
                                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                                        {sub.resources.map((resource, resourceIndex) => (
                                          <li key={resourceIndex}>{resource}</li>
                                        ))}
                                      </ul>
                                    </details>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h5 className="font-medium text-sm mb-1">Practical Project</h5>
                              <p className="text-sm text-muted-foreground bg-primary/5 p-3 rounded">
                                {milestone.practical_project}
                              </p>
                            </div>

                            <div>
                              <h5 className="font-medium text-sm mb-1">Success Criteria</h5>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                {milestone.success_criteria.map((criteria, criteriaIndex) => (
                                  <li key={criteriaIndex} className="flex items-start gap-2">
                                    <CheckCircle className="w-3 h-3 text-success mt-0.5 flex-shrink-0" />
                                    {criteria}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PhaseCard;