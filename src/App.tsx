import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { IntroVideo } from './components/IntroVideo';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { Auth } from './components/Auth';
import { VideoSurvey } from './components/VideoSurvey';
import { PersonalDetails } from './components/PersonalDetails';
import { ProfilePreview } from './components/ProfilePreview';
import { Discover } from './components/Discover';
import { ResponsiveContainer } from './components/ResponsiveContainer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'splash' | 'intro' | 'features' | 'auth' | 'survey' | 'details' | 'preview' | 'discover'>('splash');
  const [user, setUser] = useState<any>(null);
  const [surveyData, setSurveyData] = useState<any>(null);

  useEffect(() => {
    // Apply dark theme by default
    document.documentElement.classList.add('dark');
  }, []);

  const handleSplashComplete = () => {
    setCurrentScreen('intro');
  };

  const handleIntroComplete = () => {
    setCurrentScreen('features');
  };

  const handleFeaturesComplete = () => {
    setCurrentScreen('auth');
  };

  const handleAuthComplete = (userData: any) => {
    setUser(userData);
    setCurrentScreen('survey');
  };

  const handleSurveyComplete = (data: any) => {
    setSurveyData(data);
    setCurrentScreen('details');
  };

  const handleDetailsComplete = () => {
    setCurrentScreen('preview');
  };

  const handlePreviewComplete = () => {
    setCurrentScreen('discover');
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {currentScreen === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}
      {currentScreen === 'intro' && <IntroVideo onComplete={handleIntroComplete} />}
      {currentScreen === 'features' && <FeaturesShowcase onComplete={handleFeaturesComplete} />}
      {currentScreen === 'auth' && <Auth onComplete={handleAuthComplete} />}
      {currentScreen === 'survey' && <VideoSurvey onComplete={handleSurveyComplete} />}
      {currentScreen === 'details' && <PersonalDetails user={user} surveyData={surveyData} onComplete={handleDetailsComplete} />}
      {currentScreen === 'preview' && <ProfilePreview user={user} onComplete={handlePreviewComplete} />}
      {currentScreen === 'discover' && <Discover user={user} />}
      <Toaster />
    </div>
  );
}
