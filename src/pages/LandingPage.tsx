import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { usePricing } from '@/hooks/usePricing';
import { BOX_CATEGORIES, FAQ_ITEMS, SUBSCRIPTION_TIERS } from '@/lib/constants';
import { Check, Package, Truck, Gift, Heart, Star, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import splashIcon from '@/assets/splash-icon.png';
import logoHorizontal from '@/assets/logo-horizontal.png';

export default function LandingPage() {
  const { getCatPricing, getDogPricing, isLoading } = usePricing();
  const { theme, setTheme } = useTheme();

  const catPricing = getCatPricing();
  const dogPricing = getDogPricing();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <img src={logoHorizontal} alt="Toto's Bureau" className="h-10" />
          
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('how-it-works')} className="text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left space-y-6">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                🎉 Now delivering across all UAE Emirates!
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Surprise boxes your{' '}
                <span className="text-gradient-primary">pet will love</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg">
                Monthly curated boxes packed with premium treats, toys, and accessories for your cats and dogs. Safety-first personalization included.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/signup">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
                    Subscribe Now
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto text-lg px-8 py-6"
                  onClick={() => scrollToSection('how-it-works')}
                >
                  Learn More
                </Button>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">5,000+ happy pets</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground">4.9/5 rating</span>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <img 
                src={splashIcon} 
                alt="Toto's Bureau Mascot" 
                className="relative z-10 w-80 md:w-96 drop-shadow-2xl animate-fade-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Three simple steps to pet happiness</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center card-hover">
              <CardHeader>
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>1. Add Your Pet</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Tell us about your furry friend - their type, age, and any allergies or preferences.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center card-hover">
              <CardHeader>
                <div className="mx-auto w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Package className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>2. Choose Your Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Pick a subscription tier that fits your budget. Save more with longer commitments!
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center card-hover">
              <CardHeader>
                <div className="mx-auto w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <Truck className="h-8 w-8 text-success" />
                </div>
                <CardTitle>3. Enjoy Monthly Surprises</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Receive a curated box every month, delivered right to your door across the UAE.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What's In The Box */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What's In The Box?</h2>
            <p className="text-xl text-muted-foreground">
              A delightful surprise every month! Here's what to expect:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {BOX_CATEGORIES.map((category, index) => (
              <Card key={index} className="text-center card-hover">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-semibold mb-2">{category.label}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center mt-8 text-muted-foreground italic">
            <Gift className="inline h-4 w-4 mr-2" />
            Exact contents are a surprise! Each box is tailored to your pet's type and age.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">Choose your commitment, unlock savings</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Cat Pricing */}
            <Card>
              <CardHeader className="text-center border-b border-border">
                <div className="text-4xl mb-2">🐱</div>
                <CardTitle className="text-2xl">Cat Box</CardTitle>
                <CardDescription>Perfect for feline friends</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {SUBSCRIPTION_TIERS.map(tier => {
                  const price = catPricing.find(p => p.tier_duration_months === tier.months)?.price_aed;
                  return (
                    <div key={tier.months} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div>
                        <span className="font-semibold">{tier.label}</span>
                        {tier.savings > 0 && (
                          <Badge variant="secondary" className="ml-2 bg-success/10 text-success">
                            Save {tier.savings}%
                          </Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold">{price ?? '...'}</span>
                        <span className="text-muted-foreground"> AED</span>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Dog Pricing */}
            <Card>
              <CardHeader className="text-center border-b border-border">
                <div className="text-4xl mb-2">🐕</div>
                <CardTitle className="text-2xl">Dog Box</CardTitle>
                <CardDescription>Tailored for pups of all sizes</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {SUBSCRIPTION_TIERS.map(tier => {
                  const price = dogPricing.find(p => p.tier_duration_months === tier.months)?.price_aed;
                  return (
                    <div key={tier.months} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div>
                        <span className="font-semibold">{tier.label}</span>
                        {tier.savings > 0 && (
                          <Badge variant="secondary" className="ml-2 bg-success/10 text-success">
                            Save {tier.savings}%
                          </Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold">{price ?? '...'}</span>
                        <span className="text-muted-foreground"> AED</span>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/signup">
              <Button size="lg" className="text-lg px-8 py-6">
                Start Your Subscription
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Got questions? We've got answers!</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make Your Pet's Day?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of happy pet parents across the UAE. Start your subscription today!
          </p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <img src={logoHorizontal} alt="Toto's Bureau" className="h-8" />
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} Toto's Bureau</span>
              <span>•</span>
              <span>UAE Pet Subscription Service</span>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">
                Login
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
