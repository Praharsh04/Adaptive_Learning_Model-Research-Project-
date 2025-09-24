import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, AlertTriangle, Lightbulb, Heart } from "lucide-react";

interface AnalysisSectionProps {
  analysis: {
    career_alignment_score: number;
    personality_strengths: string[];
    potential_challenges: string[];
    learning_style_recommendations: string[];
    psychological_considerations: string;
  };
}

const AnalysisSection = ({ analysis }: AnalysisSectionProps) => {
  return (
    <section id="analysis" className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Personalized Career Analysis</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Based on your psychometric profile, here's a detailed analysis of your fit for an AI/ML Engineer career path.
            </p>
          </div>

          {/* Career Alignment Score */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                Career Alignment Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl font-bold text-primary">
                  {analysis.career_alignment_score}/10
                </div>
                <div className="flex-1">
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div 
                      className="bg-primary h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${analysis.career_alignment_score * 10}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {analysis.career_alignment_score >= 8 ? "Excellent match" : 
                     analysis.career_alignment_score >= 6 ? "Good match" : "Moderate match"}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground">{analysis.psychological_considerations}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personality Strengths */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-success">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-success" />
                  </div>
                  Your Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysis.personality_strengths.map((strength, index) => (
                    <div key={index} className="p-4 bg-success/5 border border-success/20 rounded-lg">
                      <p className="text-sm">{strength}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Potential Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-warning">
                  <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                  </div>
                  Areas for Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysis.potential_challenges.map((challenge, index) => (
                    <div key={index} className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                      <p className="text-sm">{challenge}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Learning Style Recommendations */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-accent" />
                </div>
                Personalized Learning Strategy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Badge variant="outline" className="mb-4">
                  <Heart className="w-3 h-3 mr-1" />
                  Auditory Learning Style Detected
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.learning_style_recommendations.map((recommendation, index) => (
                  <div key={index} className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <p className="text-sm">{recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AnalysisSection;