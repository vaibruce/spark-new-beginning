import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { Calendar, User, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getBlogBySlug } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['blog', slug],
    queryFn: () => getBlogBySlug(slug!),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="bg-white min-h-screen">
        <Header />
        <main className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-5 w-64 mb-8" />
            <header className="mb-8">
              <Skeleton className="h-6 w-24 mb-4" />
              <Skeleton className="h-12 w-full mb-2" />
              <Skeleton className="h-10 w-3/4 mb-4" />
              <div className="flex items-center gap-6">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-32" />
              </div>
            </header>
            <Skeleton className="aspect-video w-full mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isError || !post) {
    return <NotFound />;
  }

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <Link to="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span className="font-medium text-foreground truncate w-64">{post.title}</span>
          </div>

          <article>
            <header className="mb-8">
              <Badge variant="secondary" className="mb-4">{post.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">{post.title}</h1>
              <div className="flex items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{post.date}</span>
                </div>
              </div>
            </header>

            <div className="aspect-video rounded-xl overflow-hidden mb-8 border">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div 
              className="prose lg:prose-xl max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetail;