import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About } from './sections/about/About';
import { Contact } from './sections/contact/Contact';
import { Credentials } from './sections/credentials/Credentials';
import { Experience } from './sections/experience/Experience';
import { Hero } from './sections/hero/Hero';
import { Projects } from './sections/projects/Projects';
import { Skills } from './sections/skills/Skills';

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Credentials />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
