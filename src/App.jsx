import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import StoriesWorthKeeping from './components/StoriesWorthKeeping.jsx';
import MoreOfYou from './components/MoreOfYou.jsx';
import FindYourVoice from './components/FindYourVoice.jsx';
import TheIdea from './components/TheIdea.jsx';
import WhoItsFor from './components/WhoItsFor.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import BeforeAndAfter from './components/BeforeAndAfter.jsx';
import WhatWeDo from './components/WhatWeDo.jsx';
import Studio from './components/Studio.jsx';
import ClosingLetter from './components/ClosingLetter.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <StoriesWorthKeeping />
        <MoreOfYou />
        <FindYourVoice />
        <TheIdea />
        <WhoItsFor />
        <HowItWorks />
        <BeforeAndAfter />
        <WhatWeDo />
        <Studio />
        <ClosingLetter />
      </main>
      <Footer />
    </>
  );
}
