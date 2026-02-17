import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CurveSeparator } from './components/CurveSeparator';
import { TrendingSection } from './components/TrendingSection';
import { ReasonsSection } from './components/ReasonsSection';
import { SignInModal } from './components/SignInModal';
import { FeaturedVideo } from './components/FeaturedVideo';
import { CategoriesSection } from './components/CategoriesSection';
import { ProgressDashboard } from './components/ProgressDashboard';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      <Header onSignInClick={() => setIsSignInOpen(true)} />
      <HeroSection />
      <CurveSeparator />
      <FeaturedVideo />
      <TrendingSection />
      <CategoriesSection />
      <ProgressDashboard />
      <TestimonialsSection />
      <ReasonsSection />
      <Footer />
      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
    </div>
  );
}