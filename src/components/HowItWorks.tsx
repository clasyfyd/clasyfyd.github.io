import { FileText, Users, Trophy } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    title: 'Post Your Need',
    description: 'Describe what you need—marketing, design, development, or any service.',
  },
  {
    icon: Users,
    title: 'Businesses Compete',
    description: 'Verified businesses pitch their best offers and pricing to win your project.',
  },
  {
    icon: Trophy,
    title: 'You Choose',
    description: 'Compare proposals, reviews, and prices. Pick the perfect match for you.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="mb-16 text-center text-3xl font-bold text-foreground md:text-4xl animate-fade-up">
          How <span className="text-gradient">Bekkio</span> Works
        </h2>
        
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:bg-secondary"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary">
                <step.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              
              <div className="absolute -top-3 right-6 flex h-7 w-7 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
                {index + 1}
              </div>
              
              <h3 className="mb-3 text-xl font-bold text-foreground">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
