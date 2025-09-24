import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, Target, TrendingUp, Users } from "lucide-react";

interface RoadmapHeroProps {
  career: string;
  duration: string;
  alignmentScore: number;
  timeCommitment: string;
}

const RoadmapHero = ({ career, duration, alignmentScore, timeCommitment }: RoadmapHeroProps) => {
  const completionPercentage = 0; // This will be dynamic based on progress

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4">
            Personalized Learning Path
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {career} Roadmap
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A comprehensive {duration} learning journey designed specifically for your profile, 
            with {timeCommitment} weekly commitment to transform you into an AI/ML professional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Target className="w-5 h-5 mr-2" />
              Start Learning Journey
            </Button>
            <Button variant="outline" size="lg">
              <TrendingUp className="w-5 h-5 mr-2" />
              View Progress Analytics
            </Button>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Career Alignment</h3>
                <p className="text-2xl font-bold text-primary">{alignmentScore}/10</p>
                <p className="text-sm text-muted-foreground">Perfect match for your profile</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-success" />
                </div>
                <h3 className="font-semibold mb-2">Time Investment</h3>
                <p className="text-2xl font-bold text-success">{timeCommitment}</p>
                <p className="text-sm text-muted-foreground">Weekly commitment</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-warning" />
                </div>
                <h3 className="font-semibold mb-2">Learning Style</h3>
                <p className="text-2xl font-bold text-warning">Auditory</p>
                <p className="text-sm text-muted-foreground">Personalized approach</p>
              </CardContent>
            </Card>
          </div>

          {/* Overall Progress */}
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Overall Progress</h3>
                <span className="text-sm text-muted-foreground">{completionPercentage}% Complete</span>
              </div>
              <Progress value={completionPercentage} className="h-2 mb-2" />
              <p className="text-sm text-muted-foreground">
                {completionPercentage === 0 ? "Ready to begin your journey!" : `${Math.round((100 - completionPercentage) / 100 * 18)} months remaining`}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default RoadmapHero;