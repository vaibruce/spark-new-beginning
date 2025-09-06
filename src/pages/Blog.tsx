import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const Blog = () => {
  const { data: blogs, isLoading } = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs,
  });

  const articles = (blogs || []).filter(post => post.category !== 'Success Story');
  const successStories = (blogs || []).filter(post => post.category === 'Success Story');

  const BlogCardSkeleton = () => (
    <Card className="flex flex-col">
      <Skeleton className="aspect-video w-full" />
      <CardContent className="p-6 flex flex-col flex-grow">
        <Skeleton className="h-6 w-3/4 mb-3" />
        <div className="flex items-center gap-4 mb-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="space-y-2 flex-grow">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <Skeleton className="h-10 w-32 mt-6" />
      </CardContent>
    </Card>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-poppins font-bold text-foreground">The FreeBee Blog</h1>
          <p className="text-xl text-muted-foreground mt-4">News, tips, and stories from the FreeBee community.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="articles">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="articles">Latest Articles</TabsTrigger>
              <TabsTrigger value="stories">Success Stories</TabsTrigger>
            </TabsList>
            <TabsContent value="articles">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isLoading ? Array.from({ length: 3 }).map((_, i) => <BlogCardSkeleton key={i} />) : articles.map((post) => (
                  <Card key={post.id} className="overflow-hidden group transition-all hover:shadow-lg hover:border-primary/20 bg-white flex flex-col">
                    <Link to={`/blog/${post.slug}`} className="block">
                      <CardHeader className="p-0">
                        <div className="aspect-video overflow-hidden">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                      </CardHeader>
                    </Link>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-poppins font-semibold text-foreground mb-3">
                        <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground flex-grow">{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`} className="mt-6">
                        <Button variant="outline" className="group-hover:bg-primary/5 group-hover:border-primary/20">
                          Read More <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="stories">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isLoading ? Array.from({ length: 2 }).map((_, i) => <BlogCardSkeleton key={i} />) : successStories.map((post) => (
                  <Card key={post.id} className="overflow-hidden group transition-all hover:shadow-lg hover:border-primary/20 bg-white flex flex-col">
                    <Link to={`/blog/${post.slug}`} className="block">
                      <CardHeader className="p-0 relative">
                        <div className="aspect-video overflow-hidden">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-primary to-primary-glow text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          SUCCESS STORY
                        </div>
                      </CardHeader>
                    </Link>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-poppins font-semibold text-foreground mb-3">
                        <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground flex-grow">{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`} className="mt-6">
                        <Button variant="outline" className="group-hover:bg-primary/5 group-hover:border-primary/20">
                          Read Story <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;