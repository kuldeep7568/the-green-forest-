import { MapPin, TreePine, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import rajasthanImage from '@/assets/rajasthan-aerial.jpg';
import mangroveImage from '@/assets/mangrove-restoration.jpg';
import biodiversityImage from '@/assets/biodiversity-wildlife.jpg';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Rajasthan Arid Land Restoration',
      location: 'Rajasthan, India',
      image: rajasthanImage,
      status: 'Active',
      area: '15,000 hectares',
      treesPlanted: '300,000+',
      carbonSequestered: '450,000 tons CO₂',
      description: 'Transforming the Thar Desert region through systematic afforestation with drought-resistant native species.',
      keySpecies: ['Khejri', 'Neem', 'Babul', 'Arjun'],
      communityImpact: '2,500 families employed',
      features: [
        'Drip irrigation systems',
        'Soil conservation techniques',
        'Wildlife corridor creation',
        'Community skill development'
      ]
    },
    // {
    //   id: 2,
    //   title: 'Gujarat Mangrove Conservation',
    //   location: 'Gujarat Coast, India',
    //   image: mangroveImage,
    //   status: 'Expanding',
    //   area: '8,500 hectares',
    //   treesPlanted: '150,000+',
    //   carbonSequestered: '220,000 tons CO₂',
    //   description: 'Coastal restoration and mangrove conservation protecting against sea-level rise and storm surges.',
    //   keySpecies: ['Avicennia', 'Rhizophora', 'Sonneratia', 'Ceriops'],
    //   communityImpact: '1,800 fishing families supported',
    //   features: [
    //     'Coastal protection enhancement',
    //     'Fisheries habitat restoration',
    //     'Storm surge mitigation',
    //     'Ecotourism development'
    //   ]
    // },
    // {
    //   id: 3,
    //   title: 'Kerala Agroforestry Initiative',
    //   location: 'Kerala, India',
    //   image: biodiversityImage,
    //   status: 'Pilot',
    //   area: '5,200 hectares',
    //   treesPlanted: '75,000+',
    //   carbonSequestered: '95,000 tons CO₂',
    //   description: 'Integrating rubber plantations with native forest species to create sustainable agroforestry systems.',
    //   keySpecies: ['Rubber', 'Teak', 'Rosewood', 'Bamboo'],
    //   communityImpact: '1,200 farmer families',
    //   features: [
    //     'Sustainable rubber production',
    //     'Biodiversity enhancement',
    //     'Watershed protection',
    //     'Carbon-positive agriculture'
    //   ]
    // }
  ];

  const testimonials = [
    {
      name: 'Ramesh Kumar',
      role: 'Local Farmer, Rajasthan',
      quote: 'The Green Card Project has transformed our barren land into a thriving ecosystem. My family now has steady income from tree maintenance work.'
    },
    {
      name: 'Priya Sharma',
      role: 'Community Leader, Gujarat',
      quote: 'The mangrove restoration has protected our village from cyclones and created new livelihood opportunities for our fishing community.'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-gradient">Impact Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover how we're transforming landscapes across India, creating sustainable ecosystems 
            and generating verified carbon credits.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12 mb-16">
          {projects.map((project, index) => (
            <Card key={project.id} className="card-nature overflow-hidden">
              <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge 
                      variant={project.status === 'Active' ? 'default' : project.status === 'Expanding' ? 'secondary' : 'outline'}
                      className="bg-white/90 text-foreground"
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4" />
                      {project.location}
                    </div>
                    <CardTitle className="text-2xl lg:text-3xl">{project.title}</CardTitle>
                    <p className="text-muted-foreground text-lg">{project.description}</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    {/* Key Metrics */}
                    <div className="grid sm:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <TreePine className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="font-bold text-foreground">{project.area}</div>
                        <div className="text-sm text-muted-foreground">Area Covered</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="font-bold text-foreground">{project.treesPlanted}</div>
                        <div className="text-sm text-muted-foreground">Trees Planted</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="font-bold text-foreground">{project.carbonSequestered}</div>
                        <div className="text-sm text-muted-foreground">Carbon Sequestered</div>
                      </div>
                    </div>

                    {/* Key Species */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Key Species</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.keySpecies.map((species) => (
                          <Badge key={species} variant="outline" className="bg-accent/10">
                            {species}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Project Features</h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Community Impact */}
                    <div className="p-4 bg-accent/10 rounded-lg">
                      <div className="font-semibold text-foreground mb-1">Community Impact</div>
                      <div className="text-muted-foreground">{project.communityImpact}</div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="bg-primary/5 rounded-2xl p-8 sm:p-12">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">
            Community Voices
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-nature p-6">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground italic mb-4 text-lg leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;