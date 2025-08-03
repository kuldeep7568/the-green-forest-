import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@greencardproject.com', 'invest@greencardproject.com'],
      description: 'General inquiries and investment opportunities'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 87654 32109'],
      description: 'Speak directly with our team'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Green Card Project HQ', 'Einon Tower, Sector 44', 'Gurgaon, Haryana 122003'],
      description: 'Schedule an office visit'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM'],
      description: 'We\'re here to help during business hours'
    }
  ];

  const offices = [
    {
      city: 'Gurgaon (Headquarters)',
      address: 'Einon Tower, Sector 44, Gurgaon, Haryana 122003',
      phone: '+91 98765 43210',
      email: 'hq@greencardproject.com'
    },
    {
      city: 'Jaipur (Rajasthan Operations)',
      address: 'Green Plaza, C-Scheme, Jaipur, Rajasthan 302001',
      phone: '+91 98765 43211',
      email: 'rajasthan@greencardproject.com'
    },
    {
      city: 'Ahmedabad (Gujarat Operations)',
      address: 'Mangrove Center, SG Highway, Ahmedabad, Gujarat 380015',
      phone: '+91 98765 43212',
      email: 'gujarat@greencardproject.com'
    },
    {
      city: 'Kochi (Kerala Operations)',
      address: 'Forest House, Marine Drive, Kochi, Kerala 682031',
      phone: '+91 98765 43213',
      email: 'kerala@greencardproject.com'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Carbon Credit Marketplace Webinar',
      date: 'February 15, 2024',
      time: '2:00 PM IST',
      type: 'Virtual Event'
    },
    {
      title: 'Rajasthan Project Site Visit',
      date: 'February 28, 2024',
      time: '10:00 AM IST',
      type: 'Field Visit'
    },
    {
      title: 'Sustainability Summit 2024',
      date: 'March 15, 2024',
      time: '9:00 AM IST',
      type: 'Conference'
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to join the Green Card Project? We're here to help you start your journey 
            towards carbon neutrality and environmental impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="card-nature">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="John" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Doe" className="mt-1" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="john@company.com" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" className="mt-1" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your Company Name" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="inquiry">Inquiry Type *</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="carbon-credits">Carbon Credits Purchase</SelectItem>
                        <SelectItem value="investment">Investment Opportunities</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                        <SelectItem value="site-visit">Site Visit Request</SelectItem>
                        <SelectItem value="media">Media Inquiry</SelectItem>
                        <SelectItem value="general">General Information</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your sustainability goals and how we can help..."
                    className="mt-1 min-h-[120px]"
                  />
                </div>

                <Button className="btn-hero w-full">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="card-nature p-4">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground text-sm mb-1">{detail}</p>
                        ))}
                        <p className="text-xs text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Upcoming Events */}
            <Card className="card-nature">
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                    <h5 className="font-medium text-foreground mb-1">{event.title}</h5>
                    <p className="text-sm text-muted-foreground">{event.date} • {event.time}</p>
                    <span className="inline-block mt-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {event.type}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">Our Offices</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index} className="card-nature p-4 text-center">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-foreground mb-3">{office.city}</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>{office.address}</p>
                    <p>{office.phone}</p>
                    <p>{office.email}</p>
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

export default Contact;