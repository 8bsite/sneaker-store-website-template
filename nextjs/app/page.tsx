import Nav from '@/components/sections/Nav';
import Drop from '@/components/sections/Drop';
import Lookbook from '@/components/sections/Lookbook';
import WearTest from '@/components/sections/WearTest';
import Repair from '@/components/sections/Repair';
import Stores from '@/components/sections/Stores';
import Club from '@/components/sections/Club';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Drop />
        <Lookbook />
        <WearTest />
        <Repair />
        <Stores />
        <Club />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
