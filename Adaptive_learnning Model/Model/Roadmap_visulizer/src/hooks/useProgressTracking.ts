import { useState, useEffect } from 'react';
import { useUser } from '@/contexts/UserProvider';

export const useProgressTracking = () => {
  const { userId, roadmapData, setRoadmapData } = useUser();
  const [completedMilestones, setCompletedMilestones] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (roadmapData && roadmapData.completed_milestones) {
      setCompletedMilestones(new Set(roadmapData.completed_milestones));
    }
  }, [roadmapData]);

  const toggleMilestone = (milestoneKey: string) => {
    setCompletedMilestones(prev => {
      const newSet = new Set(prev);
      if (newSet.has(milestoneKey)) {
        newSet.delete(milestoneKey);
      } else {
        newSet.add(milestoneKey);
      }
      updateRoadmap(Array.from(newSet));
      return newSet;
    });
  };

  const resetProgress = () => {
    setCompletedMilestones(new Set());
    updateRoadmap([]);
  };

  const updateRoadmap = async (milestones: string[]) => {
    if (!userId || !roadmapData) return;

    const updatedRoadmap = {
      ...roadmapData,
      completed_milestones: milestones,
    };

    try {
      const response = await fetch(`/users/${userId}.json`, {
        method: 'POST', // or 'PUT'
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedRoadmap),
      });
      if (response.ok) {
        setRoadmapData(updatedRoadmap);
      }
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const getPhaseProgress = (phaseIndex: number, milestonesCount: number) => {
    let completedInPhase = 0;
    for (let i = 0; i < milestonesCount; i++) {
      if (completedMilestones.has(`${phaseIndex}-milestone-${i}`)) {
        completedInPhase++;
      }
    }
    return (completedInPhase / milestonesCount) * 100;
  };

  const getOverallProgress = (totalMilestones: number) => {
    return (completedMilestones.size / totalMilestones) * 100;
  };

  return {
    completedMilestones,
    toggleMilestone,
    resetProgress,
    getPhaseProgress,
    getOverallProgress
  };
};

export default useProgressTracking;