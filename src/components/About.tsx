import { Shield, Users, Leaf, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import communityImage from '@/assets/community-planting.jpg';

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: 'Environmental Restoration',
      description: 'Transforming degraded lands into thriving ecosystems through scientific reforestation methods.'
    },
    {
      icon: Users,
      title: 'Community Engagement',
      description: 'Empowering local communities with sustainable livelihoods and environmental stewardship.'
    },
    {
      icon: Shield,
      title: 'Verified Impact',
      description: 'Ensuring transparency and accountability through certified carbon credit verification.'
    },
    {
      icon: Award,
      title: 'Sustainable Excellence',
      description: 'Committed to the highest standards of environmental and social responsibility.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About the <span className="text-gradient">Green Card Project</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          With Einon group we are passionate about
harnessing the power of nature to create a
sustainable future. Our mission is simple: to
combat climate change while offering
investors an opportunity to grow their wealth
in a meaningful way.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Our Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-justify">
              Our commitment goes beyond financial growth—we are
dedicated to restoring ecosystems, fostering biodiversity, and
contributing to a greener planet. By investing in our projects,
you're not only supporting the creation of sustainable forests
but also helping to reduce the carbon footprint of industries
worldwide.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-justify">
              With Einon group you can be part of a movement that makes
both environmental and economic sense. Together, we're
building forests, fighting climate change, and securing a
brighter, cleaner future for generations to come
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium">
                Rajasthan Projects
              </div>
              
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={communityImage} 
              alt="Community tree planting initiative"
              className="rounded-xl shadow-nature object-cover w-full h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="card-nature p-6 text-center">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-3">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;