import WaitlistForm from '@/components/WaitlistForm';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px] animate-pulse-slow" />
      </div>

      {/* Header */}
      <header className="relative z-10 py-6">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary">
              <span className="text-xl font-black text-primary-foreground">B</span>
            </div>
            <span className="text-2xl font-bold text-foreground">bekkio</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <div className="mx-auto max-w-4xl">
              <div className="mb-6 inline-block animate-fade-up">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  🚀 Coming Soon
                </span>
              </div>
              
              <h1 className="mb-6 text-4xl font-black leading-tight text-foreground md:text-6xl lg:text-7xl animate-fade-up-delay">
                Post Your Need.
                <br />
                <span className="text-gradient">Let Businesses Compete.</span>
              </h1>
              
              <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl animate-fade-up-delay-2">
                Bekkio flips the script. You describe what you need, and verified businesses compete with their best offers. 
                Compare, choose, and get exactly what you want—at the right price.
              </p>
              
              <div className="flex justify-center animate-fade-up-delay-2">
                <WaitlistForm />
              </div>
              
              <p className="mt-4 text-sm text-muted-foreground">
                Join 1,200+ early adopters. No spam, ever.
              </p>
            </div>
          </div>
        </section>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
