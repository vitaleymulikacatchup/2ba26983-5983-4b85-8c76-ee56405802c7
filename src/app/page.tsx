"use client";
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import NavbarBase from '@/components/navigation/NavbarBase';
import SplitHero from '@/components/sections/layouts/hero/SplitHero';
import CtaAbout from '@/components/sections/layouts/about/CtaAbout';
import HowToBuy3D from '@/components/sections/layouts/howtobuy/3DHTB';
import ExpandingGridTokenomics from '@/components/sections/layouts/tokenomics/ExpandingGridTokenomics';
import FooterLogo from '@/components/footer/FooterLogo';

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: "funAndTrendy", colorTemplate: 2, textAnimation: "highlight" }}>
      <div id="nav" data-section="nav">
        <NavbarBase
          logoSrc="/images/logo.svg"
          logoAlt="MemePulse Logo"
          logoWidth={120}
          logoHeight={40}
          leftButtonText="Join Meme"
          onLeftButtonClick={() => console.log('Left button clicked')}
          className=""
          buttonBgColor=""
          buttonHoverBgColor=""
          buttonTextColor=""
          buttonHoverTextColor=""
        />
      </div>
      <div id="hero" data-section="hero">
        <SplitHero
          title="Welcome to MemePulse"
          subtitle="Join our playful memecoin community"
          primaryButtonText="Get Started"
          secondaryButtonText="Learn More"
          onPrimaryButtonClick={() => console.log('Primary clicked')}
          onSecondaryButtonClick={() => console.log('Secondary clicked')}
        />
      </div>
      <div id="about" data-section="about">
        <CtaAbout
          title="What is MemePulse?"
          descriptions={["MemePulse is a community-driven memecoin.", "Join us in this playful adventure!"]}
        />
      </div>
      <div id="how-to-buy" data-section="how-to-buy">
        <HowToBuy3D
          title="How to Buy MemePulse"
          steps={[
            { title: "Step 1", description: "Connect your wallet.", image: "/images/placeholder1.avif", position: "left", isCenter: false },
            { title: "Step 2", description: "Select your amount.", image: "/images/placeholder2.avif", position: "center", isCenter: true },
            { title: "Step 3", description: "Confirm your transaction.", image: "/images/placeholder3.avif", position: "right", isCenter: false }
          ]}
        />
      </div>
      <div id="tokenomics" data-section="tokenomics">
        <ExpandingGridTokenomics
          title="Tokenomics Overview"
          description="Our tokenomics are designed for community growth."
          cardItems={[
            { id: 1, title: "Supply", description: "1 billion tokens available" },
            { id: 2, title: "Liquidity", description: "50% liquidity locked" },
            { id: 3, title: "Community Fund", description: "30% for community rewards" }
          ]}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogo
          logoSrc="/images/logo.svg"
          logoAlt="MemePulse Logo"
          logoText="MemePulse"
          className=""
          svgClassName=""
        />
      </div>
    </SiteThemeProvider>
  );
}