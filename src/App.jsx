import Header from './components/Header.jsx';
import NotebookPage from './components/NotebookPage.jsx';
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
      <main id="top" className="relative">
        <NotebookPage pageNumber="01" tint="cream" zIndex={10} isFirst>
          <Hero />
        </NotebookPage>
        <NotebookPage pageNumber="02" tint="peach" zIndex={11}>
          <StoriesWorthKeeping />
        </NotebookPage>
        <NotebookPage pageNumber="03" tint="aqua" zIndex={12}>
          <MoreOfYou />
        </NotebookPage>
        <NotebookPage pageNumber="04" tint="cream" zIndex={13}>
          <FindYourVoice />
        </NotebookPage>
        <NotebookPage pageNumber="05" tint="blush" zIndex={14}>
          <TheIdea />
        </NotebookPage>
        <NotebookPage pageNumber="06" tint="peach" zIndex={15}>
          <WhoItsFor />
        </NotebookPage>
        <NotebookPage pageNumber="07" tint="cream" zIndex={16}>
          <HowItWorks />
        </NotebookPage>
        <NotebookPage pageNumber="08" tint="aqua" zIndex={17}>
          <BeforeAndAfter />
        </NotebookPage>
        <NotebookPage pageNumber="09" tint="cream" zIndex={18}>
          <WhatWeDo />
        </NotebookPage>
        <NotebookPage pageNumber="10" tint="blush" zIndex={19}>
          <Studio />
        </NotebookPage>
        <NotebookPage pageNumber="11" tint="peach" zIndex={20}>
          <ClosingLetter />
        </NotebookPage>
      </main>
      <div className="relative z-[21] md:static">
        <Footer />
      </div>
    </>
  );
}
