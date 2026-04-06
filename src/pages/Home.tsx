import Spotlight from "../components/home/Spotlight";
import CTA from "../components/home/CTA";
import Hero from "../components/home/Hero";
import Featured from "../components/home/Featured";
import DailyBrief from "../components/home/DailyBrief";
import ProgramsPreview from "../components/home/ProgramsPreview";
import ProgramNarrative from "../components/home/ProgramNarrative";
import HomeFAQ from "../components/home/HomeFAQ";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <DailyBrief />
      <ProgramNarrative />
      <ProgramsPreview />
      <Featured />
      <HomeFAQ />
      <Spotlight />
      <CTA />
    </main>
  );
}
