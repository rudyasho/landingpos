import { Header } from '@/components/landing/header';
import { Features } from '@/components/landing/features';
import { Benefits } from '@/components/landing/benefits';
import { Testimonials } from '@/components/landing/testimonials';
import { Pricing } from '@/components/landing/pricing';
import { Cta } from '@/components/landing/cta';
import { Footer } from '@/components/landing/footer';
import { Preloader } from '@/components/landing/preloader';
import { BackToTopButton } from '@/components/landing/back-to-top';
import { AnimatedWrapper } from '@/components/landing/animated-wrapper';

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="flex min-h-screen flex-col items-center justify-between">
        <Header />
        
        <AnimatedWrapper>
          <Features />
        </AnimatedWrapper>

        <AnimatedWrapper>
          <Benefits />
        </AnimatedWrapper>

        <AnimatedWrapper>
          <Testimonials />
        </AnimatedWrapper>
        
        <AnimatedWrapper>
          <Pricing />
        </AnimatedWrapper>

        <AnimatedWrapper>
          <Cta />
        </AnimatedWrapper>
        
        <Footer />
        <BackToTopButton />
      </main>
    </>
  );
}
