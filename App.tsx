import { useState, useRef, useEffect } from 'react';
import Background from './components/Background';
import TopBar from './components/TopBar';
import Footer from './components/Footer';

import Welcome from './pages/Welcome';
import UserInfo from './pages/UserInfo';
import PainQuestions from './pages/PainQuestions';
import RedFlagDemo from './pages/RedFlagDemo';
import CoreIntake from './pages/CoreIntake';
import StartIntake from './pages/StartIntake';
import PersonIntake from './pages/PersonIntake';
import LifeEventIntake from './pages/LifeEventIntake';
import RelationshipsIntake from './pages/RelationshipsIntake';
import AssetsIntake from './pages/AssetsIntake';
import LiabilitiesIntake from './pages/LiabilitiesIntake';
import DocumentsIntake from './pages/DocumentsIntake';
import IntakeReview from './pages/IntakeReview';
import Feedback from './pages/Feedback';

import { DemoState } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [isSampleClient, setIsSampleClient] = useState(false);
  const [demoState, setDemoState] = useState<DemoState>({
    userInfo: {},
    painQuestions: {},
    coreIntake: {},
    feedback: {},
  });

  const next = () => setCurrentPage((p) => Math.min(p + 1, 13));
  const prev = () => setCurrentPage((p) => Math.max(p - 1, 0));

  const updateUserInfo = (data: Partial<DemoState['userInfo']>) => 
    setDemoState(s => ({ ...s, userInfo: { ...s.userInfo, ...data } }));
    
  const updatePainQuestions = (data: Partial<DemoState['painQuestions']>) => 
    setDemoState(s => ({ ...s, painQuestions: { ...s.painQuestions, ...data } }));
    
  const updateCoreIntake = (data: Partial<DemoState['coreIntake']>) => 
    setDemoState(s => ({ ...s, coreIntake: { ...s.coreIntake, ...data } }));
    
  const updateFeedback = (data: Partial<DemoState['feedback']>) => 
    setDemoState(s => ({ ...s, feedback: { ...s.feedback, ...data } }));

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen w-full flex flex-col font-sans relative text-white" ref={scrollRef}>
      <Background isFirstPage={currentPage === 0} />
      <TopBar />
      
      <div className="flex-1 flex flex-col relative z-10 pt-32">
        <div className="flex flex-col min-h-full">
          <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12 flex-1 flex flex-col">
            {currentPage === 0 && <Welcome key="0" onNext={next} />}
            
            {currentPage === 1 && (
              <UserInfo 
                key="1" 
                data={demoState.userInfo} 
                updateData={updateUserInfo} 
                onNext={next} 
                onPrev={prev} 
              />
            )}
            
            {currentPage === 2 && (
              <PainQuestions 
                key="2" 
                data={demoState.painQuestions} 
                updateData={updatePainQuestions} 
                onNext={next} 
                onPrev={prev} 
              />
            )}
            
            {currentPage === 3 && (
              <CoreIntake 
                key="3" 
                data={demoState.coreIntake} 
                updateData={updateCoreIntake} 
                onNext={next} 
                onPrev={prev} 
              />
            )}
            
            {currentPage === 4 && (
              <RedFlagDemo 
                key="4" 
                onNext={next} 
                onPrev={prev} 
              />
            )}
            
            {currentPage === 5 && (
              <StartIntake 
                key="5" 
                onNext={(isSample) => { setIsSampleClient(!!isSample); next(); }} 
                onPrev={prev} 
                onFeedback={() => setCurrentPage(13)}
              />
            )}
            
            {currentPage === 6 && (
              <PersonIntake 
                key="6" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 7 && (
              <LifeEventIntake 
                key="7" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 8 && (
              <RelationshipsIntake 
                key="8" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 9 && (
              <AssetsIntake 
                key="9" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 10 && (
              <LiabilitiesIntake 
                key="10" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 11 && (
              <DocumentsIntake 
                key="11" 
                onNext={next} 
                onPrev={prev} 
                isSampleClient={isSampleClient}
              />
            )}
            
            {currentPage === 12 && (
              <IntakeReview 
                key="12" 
                onNext={next} 
                onPrev={prev} 
              />
            )}
            
            {currentPage === 13 && (
              <Feedback 
                key="13" 
                data={demoState.feedback} 
                updateData={updateFeedback} 
                onPrev={prev} 
              />
            )}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
