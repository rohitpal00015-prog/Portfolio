import Hero from '../components/Hero';
import About from '../components/About';
import Work from '../components/Work';
import Dossiers from '../components/Dossiers';
import Timeline from '../components/Timeline';
import Stack from '../components/Stack';
import Credentials from '../components/Credentials';
import Contact from '../components/Contact';

export default function Home({ reduced }) {
  return (
    <>
      <Hero reduced={reduced} />
      <About reduced={reduced} />
      <Work />
      <Dossiers />
      <Timeline />
      <Stack />
      <Credentials />
      <Contact />
    </>
  );
}
