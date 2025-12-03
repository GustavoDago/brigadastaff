import React, { useState, useEffect } from 'react';
import { RadarView } from './components/RadarView';
import { BookingForm } from './components/BookingForm';
import { SearchingOverlay } from './components/SearchingOverlay';
import { MatchCard } from './components/MatchCard';
import { WalletView } from './components/WalletView';
import { AppView, Candidate, ShiftDetails } from './types';
import { MOCK_DATA } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.RADAR);
  const [shiftDetails, setShiftDetails] = useState<ShiftDetails | null>(null);
  const [matchedCandidate, setMatchedCandidate] = useState<Candidate | null>(null);

  const handleRequestStaff = () => {
    setCurrentView(AppView.BOOKING);
  };

  const handleBookingSubmit = (details: ShiftDetails) => {
    setShiftDetails(details);
    setCurrentView(AppView.SEARCHING);

    // Simulate finding a candidate based on role preference roughly
    // In a real app, this would be an API call
    setTimeout(() => {
      // Logic to pick the best mock candidate
      const candidate = MOCK_DATA.candidatos_demo.find(c => 
        details.role.toLowerCase().includes(c.rol.split(' ')[0].toLowerCase())
      ) || MOCK_DATA.candidatos_demo[0];
      
      setMatchedCandidate(candidate);
      setCurrentView(AppView.MATCH);
    }, 2500); // 2.5s simulated search delay
  };

  const handleMatchAccept = () => {
    setCurrentView(AppView.WALLET);
  };

  const handleMatchReject = () => {
    // In a real app, this would blacklist the current ID and search again
    // For prototype, we just go back to search to simulate "Trying another"
    setCurrentView(AppView.SEARCHING);
    setTimeout(() => {
       // Just pick the other mock candidate for demo purposes if available
       const otherCandidate = MOCK_DATA.candidatos_demo.find(c => c.id !== matchedCandidate?.id);
       setMatchedCandidate(otherCandidate || matchedCandidate);
       setCurrentView(AppView.MATCH);
    }, 2000);
  };

  const handleReset = () => {
    setShiftDetails(null);
    setMatchedCandidate(null);
    setCurrentView(AppView.RADAR);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.RADAR:
        return (
          <RadarView 
            onRequestStaff={handleRequestStaff} 
            locationName={MOCK_DATA.restaurante}
          />
        );
      case AppView.BOOKING:
        return (
          <BookingForm 
            onSubmit={handleBookingSubmit} 
            onBack={() => setCurrentView(AppView.RADAR)}
          />
        );
      case AppView.SEARCHING:
        return <SearchingOverlay />;
      case AppView.MATCH:
        if (!matchedCandidate) return null;
        return (
          <MatchCard 
            candidate={matchedCandidate} 
            onAccept={handleMatchAccept}
            onReject={handleMatchReject}
          />
        );
      case AppView.WALLET:
        if (!matchedCandidate || !shiftDetails) return null;
        return (
          <WalletView 
            candidate={matchedCandidate} 
            shiftDetails={shiftDetails}
            onReset={handleReset}
          />
        );
      default:
        return <div>Error: View not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center font-sans">
      {/* Mobile Container wrapper to simulate phone screen on desktop */}
      <div className="w-full max-w-md h-[100dvh] bg-white overflow-hidden shadow-2xl relative md:rounded-[2.5rem] md:h-[90vh] md:border-[8px] md:border-slate-800">
        
        {/* iOS-like Status Bar Shim (visual only) */}
        <div className="h-8 bg-transparent w-full absolute top-0 z-50 pointer-events-none hidden md:block">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-800 rounded-b-xl"></div>
        </div>

        {renderView()}

      </div>
    </div>
  );
};

export default App;
