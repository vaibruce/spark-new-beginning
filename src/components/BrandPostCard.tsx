import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getBrandById } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

interface BrandPost {
  id: string;
  brandId: string;
  title: string;
  content: string;
  date: string;
  image?: string;
}

interface BrandPostCardProps {
  post: BrandPost;
}

const BrandPostCard = ({ post }: BrandPostCardProps) => {
  const { data: brand, isLoading } = useQuery({
    queryKey: ['brand', post.brandId],
    queryFn: () => getBrandById(post.brandId),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Skeleton className="w-12 h-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!brand) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src={brand.logo} alt={brand.name} />
          <AvatarFallback>{brand.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle>{brand.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{post.date}</p>
        </div>
      </CardHeader>
      <CardContent>
        {post.image && (
          <div className="aspect-video rounded-lg overflow-hidden mb-4 border">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <h3 className="text-xl font-poppins font-semibold mb-2">{post.title}</h3>
        <p className="text-muted-foreground">{post.content}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="link" className="p-0 h-auto">
          <Link to={`/brands/${brand.id}`}>
            Visit Brand Page <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BrandPostCard;