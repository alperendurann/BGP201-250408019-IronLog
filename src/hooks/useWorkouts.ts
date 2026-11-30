import { useContext } from 'react';
import { WorkoutContext, type WorkoutContextValue } from '../context/WorkoutContext';

export function useWorkouts(): WorkoutContextValue {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkouts hook WorkoutProvider bileşeni içinde kullanılmalıdır.');
  }
  return context;
}
