import { Link } from "react-router-dom";
import { Smartphone, Trash2, Zap, Image, MessageSquare, Shield, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Landing = () => {
  const features = [
    {
      icon: Image,
      title: "Duplicate Media Cleaner",
      description: "Instantly find and remove duplicate photos and videos that waste your storage space.",
      gradient: "from-primary to-accent",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Junk Cleaner",
      description: "Clean up unnecessary WhatsApp files, old media, and cached data in one tap.",
      gradient: "from-accent to-primary",
    },
    {
      icon: Zap,
      title: "Boost Mode",
      description: "Free up RAM and optimize your phone's performance for lightning-fast speed.",
      gradient: "from-primary to-accent",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your data never leaves your device. We respect your privacy completely.",
      gradient: "from-accent to-primary",
    },
  ];

  const faqs = [
    {
      question: "Is PhoneDiet really free?",
      answer: "Yes! PhoneDiet is completely free to use. We believe everyone deserves a fast, clean phone.",
    },
    {
      question: "Will it delete important files?",
      answer: "Never! PhoneDiet intelligently identifies only junk files and duplicates. You always have final approval before deletion.",
    },
    {
      question: "How much storage can I free up?",
      answer: "Most users free up 2-5GB on their first clean. Some users with many photos have freed up over 20GB!",
    },
    {
      question: "Does it work on both Android and iOS?",
      answer: "Currently PhoneDiet works best on Android devices. iOS support is coming soon!",
    },
    {
      question: "Is my data safe?",
      answer: "Absolutely! All cleaning happens locally on your device. We never upload your photos, videos, or files to any server.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              PhoneDiet
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </a>
            <Link to="/privacy" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link to="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
          <Link to="/dashboard">
            <Button size="sm" className="bg-gradient-primary hover:opacity-90 transition-opacity">
              Open Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Zap className="h-4 w-4" />
            <span>AI-Powered Phone Cleaning</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Your Phone Deserves a{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Fresh Start
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Free up gigabytes of storage instantly. Remove duplicate photos, clean WhatsApp junk, and boost your phone's performance with AI-powered cleaning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Link to="/dashboard">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-medium text-base px-8">
                Start Cleaning Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-base px-8">
              Watch Demo
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-in fade-in duration-700 delay-500">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>100% Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <Trash2 className="h-4 w-4 text-primary" />
              <span>Free Forever</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>Instant Results</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for a{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Lighter Phone
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to optimize your phone's storage and performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="border-2 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="container mx-auto px-4 py-20 bg-secondary/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about PhoneDiet
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border rounded-lg px-6 shadow-soft"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 bg-gradient-hero text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
            <CardHeader className="text-center space-y-4 relative z-10">
              <CardTitle className="text-3xl md:text-4xl font-bold text-white">
                Ready to Free Up Space?
              </CardTitle>
              <CardDescription className="text-lg text-white/90">
                Join thousands of users who've already optimized their phones with PhoneDiet
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pb-10 relative z-10">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="text-base px-8 shadow-large hover:shadow-xl transition-all">
                  Open Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-primary" />
              <span className="font-semibold">PhoneDiet</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">
                Contact Us
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 PhoneDiet. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;