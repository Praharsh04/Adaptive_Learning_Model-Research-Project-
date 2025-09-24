import { useUser } from "@/contexts/UserProvider";
import RoadmapHeader from "@/components/RoadmapHeader";
import RoadmapHero from "@/components/RoadmapHero";
import AnalysisSection from "@/components/AnalysisSection";
import RoadmapSection from "@/components/RoadmapSection";
import { useProgressTracking } from "@/hooks/useProgressTracking";

const Roadmap = () => {
  const { roadmapData } = useUser();
  const { completedMilestones, toggleMilestone, resetProgress } = useProgressTracking();

  if (!roadmapData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Loading your personalized roadmap...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoadmapHeader />
      
      <RoadmapHero 
        career={roadmapData.roadmap.career}
        duration={roadmapData.roadmap.total_duration}
        alignmentScore={roadmapData.analysis.career_alignment_score}
        timeCommitment={roadmapData.roadmap.time_commitment}
      />

      <AnalysisSection analysis={roadmapData.analysis} />
      
      <RoadmapSection 
        phases={roadmapData.roadmap.phases}
        completedMilestones={completedMilestones}
        onMilestoneToggle={toggleMilestone}
        onResetProgress={resetProgress}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold mb-4">Ready to Begin Your Journey?</h3>
            <p className="text-muted-foreground mb-6">
              This roadmap is personalized based on your unique profile. Track your progress, 
              access curated resources, and build the skills needed for a successful AI/ML career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-medium transition-colors">
                Start Learning Today
              </button>
              <button className="border border-border hover:bg-muted/50 px-6 py-3 rounded-md font-medium transition-colors">
                Join Community
              </button>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border text-sm text-muted-foreground">
              <p>&copy; 2024 AI/ML Career Roadmap. Built with personalized learning in mind.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Roadmap;