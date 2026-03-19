import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ProgressContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useProgress = () => useContext(ProgressContext);

export const ProgressProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('user', { name: '' });
  const [goals, setGoals] = useLocalStorage('goals', {}); // { "YYYY-MM-DD": [{ id, text }] }
  const [reflections, setReflections] = useLocalStorage('reflections', {}); // { "YYYY-MM-DD": { goals: [{ goalId, text, hours }], extra: { text, hours } } }

  const addGoal = (dateKey, text) => {
    setGoals((prev) => {
      const dayGoals = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: [...dayGoals, { id: Date.now().toString(), text }]
      };
    });
  };

  const deleteGoal = (dateKey, goalId) => {
    setGoals((prev) => {
      const dayGoals = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: dayGoals.filter((g) => g.id !== goalId)
      };
    });
  };

  const updateGoal = (dateKey, goalId, updates) => {
    setGoals((prev) => {
      const dayGoals = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: dayGoals.map((g) => g.id === goalId ? { ...g, ...updates } : g)
      };
    });
  };

  const updateReflection = (dateKey, newReflectionData) => {
    setReflections((prev) => ({
      ...prev,
      [dateKey]: newReflectionData
    }));
  };

  return (
    <ProgressContext.Provider value={{
      user, setUser,
      goals, addGoal, updateGoal, deleteGoal,
      reflections, updateReflection
    }}>
      {children}
    </ProgressContext.Provider>
  );
};
