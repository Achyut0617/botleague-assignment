import Header from "./components/Header";
import Hero from "./components/Hero";
import CompetitionsEvents from "./components/CompetitionsEvents";
import UserJourney from "./components/UserJourney";
import WhatIsBotLeague from "./components/WhatIsBotLeague";
import Categories from "./components/Categories";
import CompetitionDisciplines from "./components/CompetitionDisciplines";
import WhyRegister from "./components/WhyRegister";
import JoinEcosystem from "./components/JoinEcosystem";
import Sponsors from "./components/Sponsors";
import Footer from "./components/Footer";

/**
 * App
 * -----------------------------------------------------------------------
 * The root component. Its ONLY job is to lay out the page's sections in
 * order -- it doesn't hold any data or logic itself. Keeping App.tsx a
 * simple list of <Section /> components (instead of one giant file with
 * everything inline) is a core React pattern: it makes the page easy to
 * scan, easy to reorder, and easy for two people to work on different
 * sections without touching the same file.
 */
function App() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Header />
      <main>
        <Hero />
        <CompetitionsEvents />
        <UserJourney />
        <WhatIsBotLeague />
        <Categories />
        <CompetitionDisciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  );
}

export default App;
