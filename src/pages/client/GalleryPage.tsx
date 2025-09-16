import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, 
  Play, 
  Eye, 
  Download,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const galleryItems = [
    {
      id: 1,
      type: "image",
      src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
      title: "Lamborghini Huracán",
      category: "cars",
      description: "Luxury sports car in Dubai Marina",
      likes: 234,
      views: 1520
    },
    {
      id: 2,
      type: "image",
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop",
      title: "Burj Khalifa at Sunset",
      category: "tours",
      description: "Iconic Dubai skyline during golden hour",
      likes: 456,
      views: 2340
    },
    {
      id: 3,
      type: "image",
      src: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=400&h=300&fit=crop",
      title: "Desert Safari Adventure",
      category: "tours",
      description: "Thrilling dune bashing experience",
      likes: 189,
      views: 987
    },
    {
      id: 4,
      type: "image",
      src: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
      title: "Rolls Royce Ghost",
      category: "cars",
      description: "Ultimate luxury vehicle",
      likes: 312,
      views: 1876
    },
    {
      id: 5,
      type: "image",
      src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      title: "Dubai Marina Skyline",
      category: "tours",
      description: "Modern architecture and waterfront views",
      likes: 278,
      views: 1654
    },
    {
      id: 6,
      type: "image",
      src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      title: "BMW X7 SUV",
      category: "cars",
      description: "Premium family vehicle",
      likes: 156,
      views: 892
    },
    {
      id: 7,
      type: "image",
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      title: "Traditional Dubai Creek",
      category: "tours",
      description: "Historic heart of Dubai",
      likes: 203,
      views: 1234
    },
    {
      id: 8,
      type: "image",
      src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop",
      title: "Ferrari 488 GTB",
      category: "cars",
      description: "Italian supercar excellence",
      likes: 389,
      views: 2156
    },
    {
      id: 9,
      type: "image",
      src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
      title: "Yacht Marina Experience",
      category: "tours",
      description: "Luxury yacht cruise in Dubai Marina",
      likes: 267,
      views: 1543
    },
    {
      id: 10,
      type: "image",
      src: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
      title: "Mercedes S-Class",
      category: "cars",
      description: "Executive luxury sedan",
      likes: 198,
      views: 1098
    },
    {
      id: 11,
      type: "image",
      src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
      title: "Dubai Fountain Show",
      category: "tours",
      description: "Spectacular water and light show",
      likes: 445,
      views: 2789
    },
    {
      id: 12,
      type: "image",
      src: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop",
      title: "Range Rover Vogue",
      category: "cars",
      description: "Luxury SUV for all terrains",
      likes: 176,
      views: 934
    }
  ];

  const categories = [
    { id: "all", label: "All Photos", count: galleryItems.length },
    { id: "cars", label: "Luxury Cars", count: galleryItems.filter(item => item.category === "cars").length },
    { id: "tours", label: "Tours & Experiences", count: galleryItems.filter(item => item.category === "tours").length }
  ];

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const nextImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
      const nextIndex = (currentIndex + 1) % filteredItems.length;
      setSelectedImage(filteredItems[nextIndex].id);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
      const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedImage(filteredItems[prevIndex].id);
    }
  };

  const selectedImageData = galleryItems.find(item => item.id === selectedImage);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Visual Journey
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Photo
              <br />
              <span className="text-gold">Gallery</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Explore Dubai's luxury through our curated collection of stunning photography
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gold mb-2">{galleryItems.length}+</div>
              <div className="text-muted-foreground">Photos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">50K+</div>
              <div className="text-muted-foreground">Views</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">2.5K+</div>
              <div className="text-muted-foreground">Likes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold mb-2">100+</div>
              <div className="text-muted-foreground">Locations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-6">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
              {categories.map(category => (
                <TabsTrigger key={category.id} value={category.id} className="text-sm">
                  {category.label} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Dialog key={item.id}>
                <DialogTrigger asChild>
                  <Card 
                    className="overflow-hidden hover-lift shadow-card group cursor-pointer"
                    onClick={() => setSelectedImage(item.id)}
                  >
                    <div className="aspect-square relative">
                      <img 
                        src={item.thumbnail} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                          <Button size="sm" variant="secondary" className="bg-white/90 text-black">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                      
                      {/* Category Badge */}
                      <Badge className="absolute top-3 left-3 bg-gold text-gold-foreground capitalize">
                        {item.category}
                      </Badge>
                      
                      {/* Stats */}
                      <div className="absolute bottom-3 right-3 flex gap-2">
                        <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                          <Heart className="h-3 w-3 text-white" />
                          <span className="text-white text-xs">{item.likes}</span>
                        </div>
                        <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                          <Eye className="h-3 w-3 text-white" />
                          <span className="text-white text-xs">{item.views}</span>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-1 truncate">{item.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">{item.description}</p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                
                <DialogContent className="max-w-4xl w-full p-0">
                  {selectedImageData && (
                    <div className="relative">
                      {/* Image */}
                      <div className="aspect-video relative">
                        <img 
                          src={selectedImageData.src} 
                          alt={selectedImageData.title}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Navigation */}
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                          onClick={prevImage}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                          onClick={nextImage}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Info */}
                      <div className="p-6 bg-white">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h2 className="font-playfair text-2xl font-bold mb-2">{selectedImageData.title}</h2>
                            <p className="text-muted-foreground">{selectedImageData.description}</p>
                          </div>
                          <Badge className="bg-gold text-gold-foreground capitalize">
                            {selectedImageData.category}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4 text-red-500" />
                              <span className="text-sm">{selectedImageData.likes} likes</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{selectedImageData.views} views</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 mr-1" />
                              Share
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No photos found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Create Your Own Memories
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Book your luxury Dubai experience and create unforgettable moments that will last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
              Book Experience
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              View Tours
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;