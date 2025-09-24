
import { createContext, useContext, useState, useEffect } from 'react';
import roadmapSchema from '@/data/roadmap.json';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmapData = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/users/${userId}.json`);
        if (response.ok) {
          const data = await response.json();
          setRoadmapData(data);
        } else {
          // Create a new roadmap file for the user
          const newRoadmap = { ...roadmapSchema };
          // You might want to customize the new roadmap based on the user ID
          setRoadmapData(newRoadmap);
          // Save the new roadmap to the server
          await fetch(`/users/${userId}.json`, {
            method: 'POST', // or 'PUT'
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(newRoadmap),
          });
        }
      } catch (error) {
        console.error('Error fetching roadmap data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmapData();
  }, [userId]);

  const value = {
    userId,
    setUserId,
    roadmapData,
    setRoadmapData,
    loading,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
