import { useState } from 'react';
import WelcomeGate from './components/WelcomeGate';
import SideDecorations from './components/SideDecorations';
import AudioControls from './components/AudioControls';
import HeroSection from './components/HeroSection';
import LoveBubbles from './components/LoveBubbles';
import DateInvite from './components/DateInvite';
import DatePlanner from './components/DatePlanner';
import FinalSurprise from './components/FinalSurprise';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [stage, setStage] = useState('story');
  const [datePlan, setDatePlan] = useState({
    date: '',
    time: '16:30',
    places: [],
    customPlace: '',
    note: '',
  });

  const goToStage = (nextStage) => {
    soundEngine.playClick();
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAcceptDate = () => {
    setStage('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmPlan = (plan) => {
    soundEngine.playYes();
    setDatePlan(plan);
    setStage('surprise');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const steps = [
    { id: 'story', label: '1. Ucapan & Ajakan' },
    { id: 'planner', label: '2. Jadwal Date' },
    { id: 'surprise', label: '3. Kejutan Akhir' },
  ];

  return (
    <div className="app-shell">
      <SideDecorations />

      {!entered && <WelcomeGate onEnter={() => setEntered(true)} />}

      {entered && (
        <>
          <header className="top-nav">
            <div className="step-pills">
              {steps.map((step) => {
                const isActive = stage === step.id;
                const isUnlocked =
                  step.id === 'story' ||
                  (step.id === 'planner' && (stage === 'planner' || stage === 'surprise')) ||
                  (step.id === 'surprise' && stage === 'surprise');

                return (
                  <button
                    key={step.id}
                    type="button"
                    className={`step-pill ${isActive ? 'active' : ''}`}
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && goToStage(step.id)}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          </header>

          <main className="main-container">
            {stage === 'story' && (
              <div className="story-flow fade-in">
                <HeroSection />
                <LoveBubbles />
                <DateInvite onAccept={handleAcceptDate} />
              </div>
            )}

            {stage === 'planner' && (
              <div className="screen-stage fade-in">
                <DatePlanner
                  initialPlan={datePlan}
                  onBack={() => goToStage('story')}
                  onSubmit={handleConfirmPlan}
                />
              </div>
            )}

            {stage === 'surprise' && (
              <div className="screen-stage fade-in">
                <FinalSurprise
                  datePlan={datePlan}
                  onEditPlan={() => goToStage('planner')}
                />
              </div>
            )}
          </main>

          <AudioControls />
        </>
      )}
    </div>
  );
}