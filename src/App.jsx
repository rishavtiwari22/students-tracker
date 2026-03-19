import React, { useState } from 'react';
import { useProgress } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { UserModal } from './components/UserModal';
import { Calendar } from './components/Calendar';
import { DateModal } from './components/DateModal';
import { Dashboard } from './components/Dashboard';
import { AIReview } from './components/AIReview';

function App() {
  const { user } = useProgress();
  const [view, setView] = useState('calendar');
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateSelect = (day, dateKey) => {
    setSelectedDate({ day, dateKey });
  };

  return (
    <>
      <UserModal />
      <Layout view={view} setView={setView} userName={user?.name || 'Student'}>
        {view === 'calendar' ? (
          <div className="h-full flex flex-col relative">
            <Calendar onDateSelect={handleDateSelect} />
            {selectedDate && (
              <DateModal 
                date={selectedDate.day} 
                dateKey={selectedDate.dateKey} 
                onClose={() => setSelectedDate(null)} 
              />
            )}
          </div>
        ) : view === 'dashboard' ? (
          <Dashboard setView={setView} />
        ) : view === 'ai' ? (
          <AIReview setView={setView} />
        ) : null}
      </Layout>
    </>
  );
}

export default App;
