/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

export default function App() {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {!isReady && <SplashScreen onComplete={() => setIsReady(true)} />}
      <Navbar />
      <main>
        <Hero isReady={isReady} />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
