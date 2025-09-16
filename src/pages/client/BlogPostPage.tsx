import { useParams, Link } from "react-router-dom";
import { Calendar, User, Clock, Tag, Share2, Heart, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const BlogPostPage = () => {
  const { slug } = useParams();

  // Mock blog post data - in real app, fetch based on slug
  const post = {
    id: 1,
    title: "Ultimate Guide to Luxury Car Rental in Dubai",
    slug: "ultimate-guide-luxury-car-rental-dubai",
    content: `
      <p>Dubai, the jewel of the United Arab Emirates, is synonymous with luxury, innovation, and unparalleled experiences. For travelers seeking to explore this magnificent city in style, luxury car rental offers the perfect solution. This comprehensive guide will walk you through everything you need to know about renting luxury vehicles in Dubai.</p>

      <h2>Why Choose Luxury Car Rental in Dubai?</h2>
      <p>Dubai's infrastructure is designed with luxury in mind. The city boasts world-class roads, stunning architecture, and attractions that are best experienced from behind the wheel of a premium vehicle. Here are compelling reasons to opt for luxury car rental:</p>

      <ul>
        <li><strong>Status and Style:</strong> Make a statement as you cruise through Dubai's iconic streets</li>
        <li><strong>Comfort and Performance:</strong> Experience superior comfort and cutting-edge technology</li>
        <li><strong>Perfect for Special Occasions:</strong> Ideal for business meetings, romantic getaways, or celebrations</li>
        <li><strong>Instagram-Worthy Moments:</strong> Create unforgettable memories with stunning backdrops</li>
      </ul>

      <h2>Documentation Requirements</h2>
      <p>Before you can drive your dream car in Dubai, ensure you have the following documents:</p>

      <ul>
        <li>Valid international driving license or UAE driving license</li>
        <li>Original passport with UAE entry stamp</li>
        <li>Credit card in the driver's name</li>
        <li>Minimum age requirement (usually 21-25 years depending on the vehicle)</li>
      </ul>

      <h2>Top Luxury Car Categories</h2>
      
      <h3>Sports Cars</h3>
      <p>Experience the thrill of driving iconic sports cars like Ferrari, Lamborghini, and McLaren. These vehicles offer unmatched performance and head-turning aesthetics perfect for Dubai's glamorous lifestyle.</p>

      <h3>Luxury Sedans</h3>
      <p>For business travelers or those preferring refined elegance, luxury sedans like Mercedes S-Class, BMW 7 Series, and Rolls Royce Ghost provide ultimate comfort and sophistication.</p>

      <h3>Premium SUVs</h3>
      <p>Perfect for families or groups, luxury SUVs like Range Rover, BMW X7, and Cadillac Escalade offer space, comfort, and capability for both city driving and desert adventures.</p>

      <h2>Best Routes for Luxury Driving</h2>
      
      <h3>Sheikh Zayed Road</h3>
      <p>Dubai's main artery offers stunning skyline views and is perfect for showcasing your luxury vehicle against the backdrop of iconic skyscrapers.</p>

      <h3>Palm Jumeirah</h3>
      <p>Drive along this man-made island for breathtaking coastal views and photo opportunities with luxury resorts and the Atlantis hotel.</p>

      <h3>Dubai Marina</h3>
      <p>Navigate through this modern district with its impressive marina, upscale restaurants, and vibrant nightlife scene.</p>

      <h2>Tips for First-Time Luxury Car Renters</h2>
      
      <ul>
        <li><strong>Book in Advance:</strong> Popular luxury vehicles get booked quickly, especially during peak seasons</li>
        <li><strong>Understand Insurance:</strong> Ensure you have comprehensive coverage for peace of mind</li>
        <li><strong>Inspect the Vehicle:</strong> Document any existing damage before driving off</li>
        <li><strong>Know the Traffic Rules:</strong> Familiarize yourself with UAE traffic laws and speed limits</li>
        <li><strong>Plan Your Route:</strong> Use GPS navigation and plan stops for fuel and parking</li>
      </ul>

      <h2>Cost Considerations</h2>
      <p>Luxury car rental prices in Dubai vary based on several factors:</p>
      
      <ul>
        <li>Vehicle category and brand</li>
        <li>Rental duration (daily, weekly, monthly rates)</li>
        <li>Season and demand</li>
        <li>Additional services (chauffeur, delivery, etc.)</li>
        <li>Insurance coverage level</li>
      </ul>

      <h2>Making the Most of Your Experience</h2>
      <p>To maximize your luxury car rental experience in Dubai:</p>
      
      <ul>
        <li>Visit iconic locations like Burj Khalifa, Dubai Mall, and Jumeirah Beach</li>
        <li>Take advantage of valet parking at luxury hotels and malls</li>
        <li>Capture memorable photos at scenic spots</li>
        <li>Respect local customs and driving etiquette</li>
        <li>Consider professional photography services for special occasions</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Luxury car rental in Dubai offers an unparalleled way to experience this extraordinary city. From the moment you slide behind the wheel of your chosen vehicle, you'll understand why Dubai is considered the ultimate destination for luxury travel. Whether you're here for business, pleasure, or celebration, a luxury car rental will elevate your Dubai experience to new heights.</p>

      <p>Ready to embark on your luxury driving adventure? Contact our team of experts to find the perfect vehicle for your Dubai journey. Your dream car awaits!</p>
    `,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
    category: "Car Rental",
    author: "Ahmed Al-Mansouri",
    authorBio: "Ahmed is a luxury travel expert with over 10 years of experience in Dubai's premium car rental industry. He has helped thousands of travelers create unforgettable experiences in the UAE.",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    publishDate: "January 15, 2024",
    readTime: "8 min read",
    tags: ["Luxury Cars", "Dubai", "Travel Tips", "Car Rental"],
    likes: 234,
    shares: 45,
    views: 1520
  };

  const relatedPosts = [
    {
      id: 2,
      title: "Top 10 Must-Visit Places in Dubai",
      slug: "top-10-must-visit-places-dubai",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop",
      category: "Travel Guide",
      readTime: "6 min read"
    },
    {
      id: 3,
      title: "Desert Safari: What to Expect and How to Prepare",
      slug: "desert-safari-what-to-expect-how-to-prepare",
      image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=300&h=200&fit=crop",
      category: "Adventure",
      readTime: "5 min read"
    },
    {
      id: 4,
      title: "Luxury vs. Standard Car Rentals: Making the Right Choice",
      slug: "luxury-vs-standard-car-rentals-making-right-choice",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      category: "Car Rental",
      readTime: "7 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-foreground">{post.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="max-w-4xl">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-gold text-gold-foreground">{post.category}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  {post.title}
                </h1>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={post.authorAvatar} alt={post.author} />
                      <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{post.author}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{post.publishDate}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Heart className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Share2 className="h-4 w-4" />
                      <span>{post.shares}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>

              {/* Featured Image */}
              <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div 
                className="prose prose-lg max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{
                  lineHeight: '1.8',
                }}
              />

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>

              <Separator className="mb-8" />

              {/* Author Bio */}
              <Card className="mb-8 shadow-card">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={post.authorAvatar} alt={post.author} />
                      <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">About {post.author}</h3>
                      <p className="text-muted-foreground mb-4">{post.authorBio}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Follow</Button>
                        <Button variant="outline" size="sm">View Profile</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Link to="/blog">
                  <Button variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Blog
                  </Button>
                </Link>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Article Stats */}
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Article Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Views</span>
                    <span className="font-medium">{post.views.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Likes</span>
                    <span className="font-medium">{post.likes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shares</span>
                    <span className="font-medium">{post.shares}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Read Time</span>
                    <span className="font-medium">{post.readTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Posts */}
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <div key={relatedPost.id} className="flex gap-3">
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title}
                        className="w-20 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Link to={`/blog/${relatedPost.slug}`}>
                          <h4 className="font-medium text-sm line-clamp-2 hover:text-gold transition-colors mb-1">
                            {relatedPost.title}
                          </h4>
                        </Link>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {relatedPost.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{relatedPost.readTime}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card className="shadow-card bg-gradient-gold text-gold-foreground">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-lg mb-2">Never Miss an Update</h3>
                <p className="text-sm opacity-90 mb-4">
                  Subscribe to get the latest travel tips and Dubai insights.
                </p>
                <Button className="w-full bg-white text-gold hover:bg-white/90">
                  Subscribe Now
                </Button>
              </CardContent>
            </Card>

            {/* Share */}
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Share This Article</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="justify-start">
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    LinkedIn
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;