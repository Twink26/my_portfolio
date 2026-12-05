import Landscape from './journal/Landscape';
import { AltitudeMeter, JournalNav } from './journal/Chrome';
import Venture from './journal/camps/Venture';
import FieldWork from './journal/camps/FieldWork';
import ReadingRoom from './journal/camps/ReadingRoom';
import Climber from './journal/camps/Climber';
import FieldNotes from './journal/camps/FieldNotes';
import Summit from './journal/camps/Summit';
import Postcard from './journal/camps/Postcard';

export default function Page() {
  return (
    <div className="starfield text-pine">
      <div className="page-glow" aria-hidden="true" />
      <JournalNav />
      <AltitudeMeter />
      <main>
        <Landscape />
        {/* on wide screens this leaves room for the climber sidebar */}
        <div className="xl:pl-24">
          <Venture />
          <FieldWork />
          <ReadingRoom />
          <Climber />
          <FieldNotes />
          <Summit />
        </div>
      </main>
      <Postcard />
    </div>
  );
}
