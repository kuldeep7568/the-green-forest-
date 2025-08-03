import { DollarSign, Shield, TrendingUp, FileText, Calculator, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const InvestorPortal = () => {
  const [creditAmount, setCreditAmount] = useState(100);
  const pricePerCredit = 25; // USD

  const investmentHighlights = [
    {
      icon: TrendingUp,
      title: 'Competitive Returns',
      description: '5-15% annual returns with positive environmental impact',
      value: '5-15% APR'
    },
    {
      icon: Shield,
      title: 'Verified & Certified',
      description: 'All credits verified by international standards (VCS, Gold Standard)',
      value: '100% Verified'
    },
    {
      icon: Globe,
      title: 'Global Marketplace',
      description: 'Trade on major carbon credit exchanges worldwide',
      value: 'Global Access'
    },
    {
      icon: FileText,
      title: 'Transparent Reporting',
      description: 'Regular impact reports and satellite monitoring updates',
      value: 'Full Transparency'
    }
  ];

  const pricingTiers = [
    {
      name: 'Startup',
      credits: '10-100',
      price: '$30',
      features: ['Basic impact reporting', 'Certificate of purchase', 'Email support'],
      recommended: false
    },
    {
      name: 'Corporate',
      credits: '100-1,000',
      price: '$25',
      features: ['Detailed impact reporting', 'Custom certificates', 'Priority support', 'Bulk discounts'],
      recommended: true
    },
    {
      name: 'Enterprise',
      credits: '1,000+',
      price: 'Custom',
      features: ['Comprehensive ESG reporting', 'Site visits', 'Dedicated account manager', 'Custom projects'],
      recommended: false
    }
  ];

  return (
    <section id="investor" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            <span className="text-gradient">Investor Portal</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join forward-thinking businesses in the transition to a sustainable economy. 
            Purchase verified carbon credits and make a measurable impact on climate change.
          </p>
        </div>

        {/* Investment Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {investmentHighlights.map((highlight, index) => (
            <Card key={index} className="card-nature p-6 text-center">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{highlight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary mb-2">{highlight.value}</div>
                <p className="text-muted-foreground text-sm">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Carbon Credit Calculator */}
        <Card className="card-nature mb-16">
          <CardHeader className="text-center pb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Carbon Credit Calculator</CardTitle>
            <p className="text-muted-foreground">Calculate your investment and environmental impact</p>
          </CardHeader>
          <CardContent>
            <div className="max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <Label htmlFor="credits" className="text-base font-medium">Number of Credits</Label>
                  <Input
                    id="credits"
                    type="number"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(Number(e.target.value))}
                    className="mt-2 text-lg"
                    min="1"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    1 credit = 1 ton of CO₂ sequestered
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg">
                    <span className="font-medium">Total Investment:</span>
                    <span className="text-2xl font-bold text-primary">
                      ${(creditAmount * pricePerCredit).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-accent/10 rounded-lg">
                    <span className="font-medium">CO₂ Impact:</span>
                    <span className="text-xl font-bold text-accent-foreground">
                      {creditAmount} tons
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <Button className="btn-hero text-lg px-8 py-4">
                  Purchase {creditAmount} Carbon Credits
                  <DollarSign className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing Tiers */}
        {/* <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">
            Choose Your Impact Level
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card 
                key={index} 
                className={`card-nature p-6 text-center relative ${
                  tier.recommended ? 'ring-2 ring-primary scale-105' : ''
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <div className="text-muted-foreground">{tier.credits} credits</div>
                  <div className="text-4xl font-bold text-primary">
                    {tier.price}
                    {tier.price !== 'Custom' && <span className="text-lg text-muted-foreground">/credit</span>}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={tier.recommended ? 'btn-hero w-full' : 'btn-earth w-full'}
                    variant={tier.recommended ? 'default' : 'outline'}
                  >
                    {tier.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Call to Action */}
        <div className="bg-primary/5 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Ready to Make an Impact?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of companies already investing in verified carbon credits 
            and contributing to a sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero text-lg px-8 py-4">
              Start Purchasing Credits
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorPortal;