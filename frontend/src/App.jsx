import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Problem from './components/Problem.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import WhyMindora from './components/WhyMindora.jsx';

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFF] text-[#111827]">
      <Header />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <WhyMindora />
        {/* TODO(Batch 3): FAQ, SignupCTA, Footer */}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* TODO(Batch 3): Add /login and /signup placeholder routes */}
      </Routes>
    </BrowserRouter>
  );
}
