import { useState } from 'react';
import ProposalDashboard from '@/components/ProposalDashboard';
import ImageShowcase from '@/components/ImageShowcase';
import MessageCenter from '@/components/MessageCenter';
import MusicPlayer from '@/components/MusicPlayer';
import FinalProposal from '@/components/FinalProposal';
import ThemeToggle from '@/components/ThemeToggle';

type CurrentView = 'dashboard' | 'images' | 'messages' | 'music' | 'proposal';

export default function ProposalPage() {
  const [currentView, setCurrentView] = useState<CurrentView>('dashboard');

  const handleShowImages = () => setCurrentView('images');
  const handleShowMessages = () => setCurrentView('messages');
  const handlePlayMusic = () => setCurrentView('music');
  const handleShowProposal = () => setCurrentView('proposal');
  const handleBackToDashboard = () => setCurrentView('dashboard');

  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      
      {currentView === 'dashboard' && (
        <ProposalDashboard
          onShowImages={handleShowImages}
          onShowMessages={handleShowMessages}
          onPlayMusic={handlePlayMusic}
          onShowProposal={handleShowProposal}
        />
      )}
      
      {currentView === 'images' && (
        <ImageShowcase onBack={handleBackToDashboard} />
      )}
      
      {currentView === 'messages' && (
        <MessageCenter onBack={handleBackToDashboard} />
      )}
      
      {currentView === 'music' && (
        <MusicPlayer onBack={handleBackToDashboard} />
      )}
      
      {currentView === 'proposal' && (
        <FinalProposal onBack={handleBackToDashboard} />
      )}
    </div>
  );
}