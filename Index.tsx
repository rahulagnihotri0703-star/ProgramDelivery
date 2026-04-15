import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Cpu, HeartPulse, Factory } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { title: "Large-Scale Program Delivery", desc: "Multi-year enterprise transformation programs delivered on time and on budget." },
  { title: "Technology Transformation", desc: "Cloud migration, ERP implementations, and digital modernization." },
  { title: "ERP / Finance / M&A Integrations", desc: "Seamless system integration for mergers, acquisitions, and finance platforms." },
  { title: "PMO Governance", desc: "Establishing frameworks for portfolio management and reporting." },
  { title: "Program Recovery", desc: "Diagnosing and recovering failing projects with proven methodologies." },
];

const industries = [
  { icon: Building2, label: "Financial Services" },
  { icon: Factory, label: "Manufacturing" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: Cpu, label: "Technology" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 hero-overlay opacity-80" />
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in">
          Enterprise Program &<br />Project Delivery Consulting
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Senior-level expertise for large-scale transformation, technology modernization, and program governance.
        </p>
        <Link to="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold px-8 py-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Start a Project Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>

    {/* Value Proposition */}
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4">What We Deliver</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Proven expertise across enterprise transformation, technology delivery, and program governance.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-card rounded-lg p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow border border-border">
              <div className="w-10 h-1 bg-accent rounded mb-4" />
              <h3 className="font-serif text-lg font-semibold text-card-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className="section-padding bg-muted">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Industries We Serve</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {industries.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <span className="font-semibold text-foreground text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding hero-overlay text-center">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Deliver Your Next Initiative?</h2>
        <p className="text-primary-foreground/80 mb-8">Let's discuss how we can drive your program forward with confidence and clarity.</p>
        <Link to="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold px-8 py-6">
            Start a Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Index;
