import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  HelpCircle, 
  Car, 
  MapPin, 
  CreditCard, 
  Shield,
  Phone,
  Mail,
  MessageCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const faqCategories = [
    {
      id: "car-rental",
      title: "Car Rental",
      icon: Car,
      faqs: [
        {
          question: "What documents do I need to rent a car?",
          answer: "You'll need a valid international driving license or UAE driving license, original passport with UAE entry stamp, and a credit card in the driver's name. The minimum age requirement is typically 21-25 years depending on the vehicle category."
        },
        {
          question: "Can I rent a car with a tourist visa?",
          answer: "Yes, tourists can rent cars in Dubai with a valid tourist visa, international driving license, and passport. Your passport must have the UAE entry stamp, and you must meet the minimum age requirements."
        },
        {
          question: "What's included in the rental price?",
          answer: "Our rental prices typically include comprehensive insurance, 24/7 roadside assistance, free delivery and pickup within Dubai city limits, and basic maintenance. Additional services like chauffeur service or extended coverage may incur extra charges."
        },
        {
          question: "Can I extend my rental period?",
          answer: "Yes, you can extend your rental period subject to vehicle availability. Please contact us at least 24 hours before your original return date to arrange an extension. Additional charges will apply based on our current rates."
        },
        {
          question: "What happens if the car breaks down?",
          answer: "All our vehicles come with 24/7 roadside assistance. In case of a breakdown, call our emergency hotline immediately. We'll arrange for immediate assistance and provide a replacement vehicle if needed at no extra cost."
        },
        {
          question: "Are there mileage restrictions?",
          answer: "Most of our rentals come with unlimited mileage within the UAE. However, some specialty vehicles may have daily mileage limits. Any restrictions will be clearly mentioned in your rental agreement."
        }
      ]
    },
    {
      id: "tours",
      title: "Tours & Experiences",
      icon: MapPin,
      faqs: [
        {
          question: "What's included in tour packages?",
          answer: "Our tour packages typically include transportation, professional guide, entrance fees to attractions, refreshments, and hotel pickup/drop-off within Dubai city limits. Specific inclusions vary by tour and are detailed in each package description."
        },
        {
          question: "Can I customize a tour package?",
          answer: "Absolutely! We offer customizable tour packages to suit your preferences, schedule, and budget. Contact our tour specialists to create a personalized itinerary that matches your interests and requirements."
        },
        {
          question: "What should I wear for desert safari?",
          answer: "Wear comfortable, loose-fitting clothing and closed shoes. Avoid white or light colors as they show sand easily. Bring sunglasses, sunscreen, and a light jacket for evening tours as desert temperatures can drop significantly after sunset."
        },
        {
          question: "Are tours suitable for children?",
          answer: "Most of our tours are family-friendly and suitable for children. However, some adventure activities like dune bashing may have age restrictions. Children under 3 years typically travel free, and we provide child seats when needed."
        },
        {
          question: "What languages do your guides speak?",
          answer: "Our professional guides are multilingual and typically speak English, Arabic, Hindi, and Urdu. For other languages, please inform us in advance, and we'll arrange a suitable guide based on availability."
        },
        {
          question: "What's your weather policy?",
          answer: "Tours operate in most weather conditions. In case of extreme weather that affects safety, we'll reschedule your tour or provide a full refund. Indoor attractions and experiences continue as normal regardless of weather."
        }
      ]
    },
    {
      id: "booking",
      title: "Booking & Payment",
      icon: CreditCard,
      faqs: [
        {
          question: "How do I make a booking?",
          answer: "You can book online through our website, call our booking hotline, or visit our office. Online bookings receive instant confirmation, and you can pay securely using major credit cards or bank transfers."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, MasterCard, American Express), cash payments, bank transfers, and digital payment methods like Apple Pay and Google Pay. Payment can be made online or upon vehicle delivery."
        },
        {
          question: "Can I cancel or modify my booking?",
          answer: "Yes, you can cancel or modify your booking up to 24 hours before the scheduled pickup time for a full refund. Cancellations within 24 hours may incur charges. Modifications are subject to availability."
        },
        {
          question: "Do you require a security deposit?",
          answer: "Yes, a security deposit is required for all car rentals. The amount varies by vehicle category and is temporarily blocked on your credit card. The deposit is released within 7-10 business days after the vehicle is returned in good condition."
        },
        {
          question: "Is advance booking necessary?",
          answer: "While walk-in bookings are accepted subject to availability, we highly recommend advance booking, especially for luxury vehicles and during peak seasons (October to April) to ensure your preferred vehicle is available."
        },
        {
          question: "Can someone else pick up the car on my behalf?",
          answer: "The primary driver listed in the booking must be present during pickup with all required documents. Additional drivers can be added to the rental agreement for an extra fee, provided they meet our requirements."
        }
      ]
    },
    {
      id: "policies",
      title: "Policies & Insurance",
      icon: Shield,
      faqs: [
        {
          question: "What insurance coverage is provided?",
          answer: "All our vehicles come with comprehensive insurance covering third-party liability, collision damage, and theft protection. The coverage includes emergency roadside assistance and replacement vehicle service."
        },
        {
          question: "What's your fuel policy?",
          answer: "Vehicles are provided with a full tank of fuel and should be returned with a full tank. If returned with less fuel, refueling charges will apply at current market rates plus a service fee."
        },
        {
          question: "Are there any driving restrictions?",
          answer: "Vehicles should not be driven off-road, used for racing, or taken outside the UAE without prior permission. Smoking is prohibited in all vehicles. Violation of these terms may result in additional charges."
        },
        {
          question: "What happens in case of an accident?",
          answer: "In case of an accident, immediately contact the police (999) and our emergency hotline. Do not admit fault or move the vehicle unless instructed by authorities. We'll guide you through the process and arrange assistance."
        },
        {
          question: "Can I take the car outside Dubai?",
          answer: "Yes, you can drive anywhere within the UAE. For travel to other GCC countries, special permits and additional insurance may be required. Please inform us in advance for cross-border travel arrangements."
        },
        {
          question: "What are the penalties for traffic violations?",
          answer: "Any traffic fines incurred during the rental period are the responsibility of the renter. We'll notify you of any violations, and payment must be made before vehicle return. Administrative fees may apply for processing fines."
        }
      ]
    }
  ];

  const allFaqs = faqCategories.flatMap(category => 
    category.faqs.map(faq => ({ ...faq, category: category.title, categoryId: category.id }))
  );

  const filteredFaqs = searchQuery 
    ? allFaqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allFaqs;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Help Center
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Frequently Asked
              <br />
              <span className="text-gold">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed mb-8">
              Find quick answers to common questions about our services
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
                <Input
                  placeholder="Search for answers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 bg-white/10 backdrop-blur-md border-white/30 text-white placeholder:text-white/60 text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gold mb-2">50+</div>
              <div className="text-muted-foreground">Common Questions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">4</div>
              <div className="text-muted-foreground">Service Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">99%</div>
              <div className="text-muted-foreground">Questions Resolved</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {searchQuery ? (
            /* Search Results */
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="font-playfair text-3xl font-bold mb-4">
                  Search Results for "{searchQuery}"
                </h2>
                <p className="text-muted-foreground">
                  Found {filteredFaqs.length} result{filteredFaqs.length !== 1 ? 's' : ''}
                </p>
              </div>
              
              {filteredFaqs.length > 0 ? (
                <Accordion type="single" collapsible className="space-y-4">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem key={index} value={`search-${index}`} className="border rounded-lg px-6">
                      <AccordionTrigger className="text-left hover:no-underline">
                        <div>
                          <div className="font-semibold mb-1">{faq.question}</div>
                          <Badge variant="secondary" className="text-xs">
                            {faq.category}
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-12">
                  <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try different keywords or browse our categories below
                  </p>
                  <Button onClick={() => setSearchQuery("")} variant="outline">
                    Clear Search
                  </Button>
                </div>
              )}
            </div>
          ) : (
            /* Category Tabs */
            <div className="max-w-6xl mx-auto">
              <Tabs defaultValue="car-rental" className="w-full">
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
                  {faqCategories.map(category => (
                    <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                      <category.icon className="h-4 w-4" />
                      <span className="hidden sm:inline">{category.title}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
                
                {faqCategories.map(category => (
                  <TabsContent key={category.id} value={category.id}>
                    <div className="mb-8">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                          <category.icon className="h-6 w-6 text-gold" />
                        </div>
                        <div>
                          <h2 className="font-playfair text-3xl font-bold">{category.title}</h2>
                          <p className="text-muted-foreground">
                            {category.faqs.length} frequently asked questions
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <Accordion type="single" collapsible className="space-y-4">
                      {category.faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`${category.id}-${index}`} className="border rounded-lg px-6">
                          <AccordionTrigger className="text-left hover:no-underline font-semibold">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is here to help you 24/7.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover-lift shadow-card">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                <p className="text-muted-foreground mb-4">
                  Speak directly with our support team
                </p>
                <p className="font-medium mb-4">+971 50 123 4567</p>
                <Button className="w-full">Call Now</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift shadow-card">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Live Chat</h3>
                <p className="text-muted-foreground mb-4">
                  Get instant help through live chat
                </p>
                <p className="font-medium mb-4">Available 24/7</p>
                <Button className="w-full">Start Chat</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift shadow-card">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Email Support</h3>
                <p className="text-muted-foreground mb-4">
                  Send us a detailed message
                </p>
                <p className="font-medium mb-4">info@jmtdubai.com</p>
                <Link to="/contact">
                  <Button className="w-full" variant="outline">Send Email</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Resources */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">Popular Resources</h2>
            <p className="text-muted-foreground text-lg">
              Helpful guides and information for your Dubai experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Dubai Driving Guide",
                description: "Essential tips for driving in Dubai",
                link: "/blog/dubai-driving-guide"
              },
              {
                title: "Best Routes",
                description: "Scenic routes for luxury car drives",
                link: "/blog/best-routes-dubai"
              },
              {
                title: "Travel Tips",
                description: "Make the most of your Dubai visit",
                link: "/blog/dubai-travel-tips"
              },
              {
                title: "Safety Guidelines",
                description: "Stay safe during your adventures",
                link: "/blog/safety-guidelines"
              }
            ].map((resource, index) => (
              <Card key={index} className="hover-lift shadow-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{resource.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{resource.description}</p>
                  <Link to={resource.link}>
                    <Button variant="outline" size="sm" className="w-full">
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;