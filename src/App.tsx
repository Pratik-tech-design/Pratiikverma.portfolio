/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Lenis from "lenis";
import EntryScreen from "./components/entry/EntryScreen";
import PortfolioPage from "./components/PortfolioPage";
import backgroundImage from "./assets/BGG.webp";

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  useEffect(() => {
    if (showPortfolio) {
      const lenis = new Lenis();
      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      
      // Cleanup
      return () => {
        lenis.destroy();
      };
    }
  }, [showPortfolio]);

  return (
    <main className="relative min-h-screen w-full">
      {!showPortfolio ? (
        <EntryScreen 
          onEnter={() => setShowPortfolio(true)} 
          bgImageUrl={backgroundImage} 
        />
      ) : (
        <PortfolioPage />
      )}
    </main>
  );
}

