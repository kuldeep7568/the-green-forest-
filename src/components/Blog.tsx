import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Science Behind Carbon Sequestration in Arid Forests',
      excerpt: 'Discover how trees in arid regions capture and store carbon dioxide, contributing to climate change mitigation while restoring degraded landscapes.',
      author: 'Dr. Priya Mehta',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Science',
      featured: true,
      image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Community-Led Reforestation: Success Stories from Rajasthan',
      excerpt: 'Meet the local communities transforming barren lands into thriving ecosystems and creating sustainable livelihoods in the process.',
      author: 'Rahul Singh',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Impact',
      featured: false,
      image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Mangrove Restoration: Protecting Coastlines and Communities',
      excerpt: 'Learn how mangrove conservation in Gujarat is creating natural barriers against climate change while supporting local fishing communities.',
      author: 'Anjali Patel',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'Conservation',
      featured: false,
      image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'The Economics of Carbon Credits: A Business Perspective',
      excerpt: 'Understanding how carbon credit investments provide both environmental benefits and financial returns for forward-thinking businesses.',
      author: 'Vikram Sharma',
      date: '2024-01-01',
      readTime: '5 min read',
      category: 'Business',
      featured: false,
      image: 'https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      title: 'Biodiversity Gains: Wildlife Returns to Restored Forests',
      excerpt: 'Documenting the remarkable return of native wildlife species to areas where the Green Card Project has restored natural habitats.',
      author: 'Dr. Arjun Kumar',
      date: '2023-12-28',
      readTime: '9 min read',
      category: 'Wildlife',
      featured: false,
      image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      title: 'Technology in Forest Monitoring: Satellites and Sensors',
      excerpt: 'Exploring the cutting-edge technology we use to monitor forest growth, carbon sequestration, and ecosystem health in real-time.',
      author: 'Tech Team',
      date: '2023-12-25',
      readTime: '6 min read',
      category: 'Technology',
      featured: false,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop'
    }
  ];

  const categories = ['All', 'Science', 'Impact', 'Conservation', 'Business', 'Wildlife', 'Technology'];
  
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Sustainability <span className="text-gradient">Blog</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest insights on reforestation, carbon sequestration, 
            and sustainable development from our experts and field teams.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={category === 'All' ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card className="card-nature mb-16 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <Badge variant="outline">{featuredPost.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(featuredPost.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{featuredPost.author}</div>
                      <div className="text-sm text-muted-foreground">Contributing Author</div>
                    </div>
                  </div>
                  
                  <Button className="btn-hero">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {regularPosts.map((post) => (
            <Card key={post.id} className="card-nature overflow-hidden group cursor-pointer">
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-foreground">
                    {post.category}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </div>
                </div>
                <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{post.author}</span>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-primary/5 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Stay Updated on Our Progress
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for monthly updates on reforestation progress, 
            new carbon credit releases, and sustainability insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="btn-hero px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;