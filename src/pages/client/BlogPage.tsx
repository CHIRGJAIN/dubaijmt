import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ArrowRight, Tag, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "Ultimate Guide to Luxury Car Rental in Dubai",
      slug: "ultimate-guide-luxury-car-rental-dubai",
      excerpt: "Everything you need to know about renting luxury cars in Dubai, from documentation to the best routes for your dream drive.",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
      category: "Car Rental",
      author: "Ahmed Al-Mansouri",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-15",
      readTime: "8 min read",
      tags: ["Luxury Cars", "Dubai", "Travel Tips"],
      featured: true
    },
    {
      id: 2,
      title: "Top 10 Must-Visit Places in Dubai",
      slug: "top-10-must-visit-places-dubai",
      excerpt: "Discover Dubai's most iconic attractions and hidden gems that should be on every traveler's bucket list.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
      category: "Travel Guide",
      author: "Sarah Johnson",
      authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-12",
      readTime: "6 min read",
      tags: ["Dubai", "Tourism", "Attractions"],
      featured: true
    },
    {
      id: 3,
      title: "Desert Safari: What to Expect and How to Prepare",
      slug: "desert-safari-what-to-expect-how-to-prepare",
      excerpt: "A comprehensive guide to Dubai's desert safari experience, including what to wear, what to bring, and what to expect.",
      image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=600&h=400&fit=crop",
      category: "Adventure",
      author: "Mohammed Hassan",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-10",
      readTime: "5 min read",
      tags: ["Desert Safari", "Adventure", "Dubai"],
      featured: false
    },
    {
      id: 4,
      title: "Luxury vs. Standard Car Rentals: Making the Right Choice",
      slug: "luxury-vs-standard-car-rentals-making-right-choice",
      excerpt: "Compare luxury and standard car rentals to help you make the best decision for your Dubai trip based on your needs and budget.",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&h=400&fit=crop",
      category: "Car Rental",
      author: "Emma Thompson",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-08",
      readTime: "7 min read",
      tags: ["Car Rental", "Luxury", "Budget"],
      featured: false
    },
    {
      id: 5,
      title: "Dubai's Best Photography Spots for Instagram",
      slug: "dubai-best-photography-spots-instagram",
      excerpt: "Capture the perfect shot at Dubai's most photogenic locations. A photographer's guide to the city's most Instagram-worthy spots.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
      category: "Photography",
      author: "David Wilson",
      authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-05",
      readTime: "4 min read",
      tags: ["Photography", "Instagram", "Dubai"],
      featured: false
    },
    {
      id: 6,
      title: "Cultural Etiquette: Respecting Local Customs in Dubai",
      slug: "cultural-etiquette-respecting-local-customs-dubai",
      excerpt: "Learn about Dubai's cultural norms and etiquette to ensure a respectful and enjoyable visit to this diverse city.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      category: "Culture",
      author: "Priya Sharma",
      authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
      publishDate: "2024-01-03",
      readTime: "6 min read",
      tags: ["Culture", "Etiquette", "Dubai"],
      featured: false
    }
  ];

  const categories = ["all", "Car Rental", "Travel Guide", "Adventure", "Photography", "Culture"];
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.slice(0, 5);
  const allTags = [...new Set(blogPosts.flatMap(post => post.tags))];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Travel Insights
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Dubai Travel
              <br />
              <span className="text-gold">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Expert insights, travel tips, and guides for your perfect Dubai experience
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-4xl font-bold mb-4">Featured Articles</h2>
              <p className="text-muted-foreground text-lg">Our most popular and insightful posts</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover-lift shadow-elegant">
                  <div className="aspect-video relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-gold text-gold-foreground">
                      Featured
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="text-sm text-muted-foreground">{post.readTime}</span>
                    </div>
                    <h3 className="font-playfair text-xl font-semibold mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img 
                          src={post.authorAvatar} 
                          alt={post.author}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-medium">{post.author}</p>
                          <p className="text-xs text-muted-foreground">{post.publishDate}</p>
                        </div>
                      </div>
                      <Link to={`/blog/${post.slug}`}>
                        <Button variant="ghost" size="sm">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30 border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredPosts.length} of {blogPosts.length} articles
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Blog Posts */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover-lift shadow-card">
                    <div className="grid md:grid-cols-3 gap-0">
                      <div className="aspect-video md:aspect-square relative">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:col-span-2 p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary">{post.category}</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        
                        <h3 className="font-playfair text-xl font-semibold mb-3 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {post.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img 
                              src={post.authorAvatar} 
                              alt={post.author}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-sm font-medium">{post.author}</p>
                              <p className="text-xs text-muted-foreground">{post.publishDate}</p>
                            </div>
                          </div>
                          <Link to={`/blog/${post.slug}`}>
                            <Button variant="ghost" size="sm">
                              Read More <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              
              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
                  <Button 
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className="mt-4"
                    variant="outline"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Recent Posts */}
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentPosts.map((post) => (
                      <div key={post.id} className="flex gap-3">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <Link to={`/blog/${post.slug}`}>
                            <h4 className="font-medium text-sm line-clamp-2 hover:text-gold transition-colors">
                              {post.title}
                            </h4>
                          </Link>
                          <p className="text-xs text-muted-foreground mt-1">{post.publishDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Categories */}
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.slice(1).map((category) => {
                      const count = blogPosts.filter(post => post.category === category).length;
                      return (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`flex items-center justify-between w-full p-2 rounded-lg text-left transition-colors ${
                            selectedCategory === category 
                              ? "bg-gold/10 text-gold" 
                              : "hover:bg-muted"
                          }`}
                        >
                          <span className="text-sm">{category}</span>
                          <Badge variant="secondary" className="text-xs">
                            {count}
                          </Badge>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs hover:bg-gold hover:text-gold-foreground cursor-pointer">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="shadow-card bg-gradient-gold text-gold-foreground">
                <CardContent className="p-6 text-center">
                  <h3 className="font-playfair text-xl font-semibold mb-2">Stay Updated</h3>
                  <p className="text-sm opacity-90 mb-4">
                    Get the latest travel tips and Dubai insights delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <Input 
                      placeholder="Your email address" 
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                    />
                    <Button className="w-full bg-white text-gold hover:bg-white/90">
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;