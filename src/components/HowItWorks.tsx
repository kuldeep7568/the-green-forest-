import { Sprout, TreePine, BarChart3, HandCoins } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import forestCanopyImage from '@/assets/forest-canopy.jpg';

const HowItWorks = () => {
  const steps = [
    {
      icon: Sprout,
      title: 'Land Assessment & Preparation',
      description: 'We identify degraded lands and prepare them for restoration using scientific methods and native species selection.',
      details: ['Soil analysis and testing', 'Native species selection (Khejri, Neem, Babul)', 'Water conservation planning']
    },
    {
      icon: TreePine,
      title: 'Sustainable Planting & Growth',
      description: 'Systematic tree planting with community involvement, ensuring long-term survival and ecosystem development.',
      details: ['Community-led planting initiatives', 'Drip irrigation systems', 'Biodiversity corridor creation']
    },
    {
      icon: BarChart3,
      title: 'Carbon Sequestration Monitoring',
      description: 'Continuous monitoring and verification of carbon capture through advanced measurement technologies.',
      details: ['Satellite monitoring systems', 'Regular ground verification', 'Third-party certification']
    },
    {
      icon: HandCoins,
      title: 'Carbon Credit Generation',
      description: 'Verified carbon credits are generated and made available for purchase by environmentally conscious businesses.',
      details: ['International standard compliance', 'Transparent marketplace trading', 'Impact reporting for buyers']
    }
  ];

  const benefits = [
    { metric: '1 Credit', description: '= 1 Ton CO₂ Sequestered' },
    { metric: '10 Years', description: 'Monitoring & Verification' },
    { metric: '100%', description: 'Transparent Tracking' },
    { metric: '5-15%', description: 'Annual Returns for Investors' }
  ];

  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            How <span className="text-gradient">Carbon Credits</span> Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our systematic approach to forest restoration creates verified carbon credits while 
            supporting local communities and restoring biodiversity.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative mb-16">
          <img 
            src={forestCanopyImage}
            alt="Forest canopy showing carbon sequestration"
            className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-xl shadow-nature"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent rounded-xl"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">Nature-Based Carbon Solutions</h3>
              <p className="text-lg opacity-90">Turning forests into climate action</p>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <Card key={index} className="card-nature p-6 text-center">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {index + 1}
                </div>
                <CardTitle className="text-lg">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{step.description}</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="bg-primary/5 rounded-2xl p-8 sm:p-12">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">
            Carbon Credit Benefits
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  {benefit.metric}
                </div>
                <div className="text-muted-foreground">
                  {benefit.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;