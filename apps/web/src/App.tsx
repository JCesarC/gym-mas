import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { EditExerciseScreen } from './screens/EditExerciseScreen';
import { EditRoutineScreen } from './screens/EditRoutineScreen';
import { ExercisesScreen } from './screens/ExercisesScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { NewExerciseScreen } from './screens/NewExerciseScreen';
import { NewRoutineScreen } from './screens/NewRoutineScreen';
import { RoutinesScreen } from './screens/RoutinesScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TodayScreen } from './screens/TodayScreen';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<TodayScreen />} />
        <Route path="routines" element={<RoutinesScreen />} />
        <Route path="routines/new" element={<NewRoutineScreen />} />
        <Route path="routines/:id" element={<EditRoutineScreen />} />
        <Route path="exercises" element={<ExercisesScreen />} />
        <Route path="exercises/new" element={<NewExerciseScreen />} />
        <Route path="exercises/:id" element={<EditExerciseScreen />} />
        <Route path="history" element={<HistoryScreen />} />
        <Route path="settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
