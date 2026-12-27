import { CharacterSection } from './components/CharacterSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MemorialSection } from './components/MemorialSection';
import { SystemSection } from './components/SystemSection';
import { WeaponRecommenderSection } from './components/WeaponRecommenderSection';
import { WorldSection } from './components/WorldSection';
import { ASSETS } from './data/worldData';

export default function App() {
  return (
    <div className="relative min-h-screen text-[#ECEAE4]">
      {/* Fixed full-page moonlit background (z-0 sits above body background, below z-10 content) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070D24]"
        aria-hidden="true"
      >
        {/* Soft full-bleed ambient fill for wide screens */}
        <img
          src={ASSETS.heroMoonlight}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-110 object-cover object-center opacity-60 blur-2xl"
        />
        {/* Crisp uncropped vertical moonlit artwork seamlessly feathered at horizontal edges */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
          }}
        >
          <img
            src={ASSETS.heroMoonlight}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center md:w-auto md:max-w-none md:object-contain"
          />
        </div>
        {/* Subtle atmospheric veil for legibility */}
        <div className="absolute inset-0 bg-[#060A18]/20" />
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <WorldSection />
          <SystemSection />
          <CharacterSection />
          <WeaponRecommenderSection />
          <MemorialSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
