import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, CheckCircle, Clock, Target } from "lucide-react";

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

interface DetailedMilestoneModalProps {
  milestone: Milestone | null;
  isOpen: boolean;
  onClose: () => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const DetailedMilestoneModal = ({
  milestone,
  isOpen,
  onClose,
  isCompleted,
  onToggleComplete
}: DetailedMilestoneModalProps) => {
  const [expandedResources, setExpandedResources] = useState<Set<number>>(new Set());

  if (!milestone) return null;

  const toggleResources = (index: number) => {
    const newExpanded = new Set(expandedResources);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedResources(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-success/10 text-success border-success/20';
      case 'intermediate': return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl mb-4">{milestone.milestone}</DialogTitle>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {milestone.duration}
            </Badge>
            <Badge className={`${getDifficultyColor(milestone.difficulty)}`}>
              {milestone.difficulty}
            </Badge>
            <Badge variant="outline">
              {milestone.time_per_week}/week
            </Badge>
          </div>
          
          <Button 
            onClick={onToggleComplete}
            variant={isCompleted ? "outline" : "default"}
            className="w-fit mb-6"
          >
            {isCompleted ? "Mark Incomplete" : "Mark Complete"}
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {milestone.prerequisites && milestone.prerequisites !== "None" && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Prerequisites
              </h3>
              <p className="text-muted-foreground bg-muted/30 p-3 rounded-lg">
                {milestone.prerequisites}
              </p>
            </div>
          )}

          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Learning Topics ({milestone.sub_milestones.length})
            </h3>
            <div className="grid gap-4">
              {milestone.sub_milestones.map((sub, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium">{sub.topic}</h4>
                      <Badge variant="outline" className="text-xs mt-1">
                        {sub.duration}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="text-sm text-muted-foreground mb-3">
                    <span className="font-medium">Assessment: </span>
                    {sub.assessment}
                  </div>
                  
                  <div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleResources(index)}
                      className="text-primary hover:text-primary/80 p-0 h-auto"
                    >
                      {expandedResources.has(index) ? 'Hide' : 'Show'} Resources ({sub.resources.length})
                    </Button>
                    
                    {expandedResources.has(index) && (
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        {sub.resources.map((resource, resourceIndex) => (
                          <li key={resourceIndex} className="flex items-start gap-2">
                            <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                            {resource}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Practical Project</h3>
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
              <p className="text-sm">{milestone.practical_project}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Success Criteria</h3>
            <ul className="space-y-2">
              {milestone.success_criteria.map((criteria, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  {criteria}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DetailedMilestoneModal;