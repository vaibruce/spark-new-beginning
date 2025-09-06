import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PostCard from "@/components/PostCard";
import CommunityPostForm from "@/components/CommunityPostForm";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import BrandPostCard from "@/components/BrandPostCard";
import { useQuery } from "@tanstack/react-query";
import { getCommunityPosts, getBrandPosts } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const Community = () => {
  const { data: initialPosts, isLoading: isLoadingPosts } = useQuery({ queryKey: ['communityPosts'], queryFn: getCommunityPosts });
  const { data: initialBrandPosts, isLoading: isLoadingBrandPosts } = useQuery({ queryKey: ['brandPosts'], queryFn: getBrandPosts });

  const [posts, setPosts] = useState<any[]>([]);
  const { user, isFollowingBrand } = useAuth();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  useEffect(() => {
    if (initialPosts) {
      setPosts(initialPosts);
    }
  }, [initialPosts]);

  const handlePostSubmit = (data: { title: string; content: string }) => {
    if (!user) return;

    const newPost = {
      id: `post-${Date.now()}`,
      author: {
        name: user.name,
        username: user.username,
        avatar: user.avatar,
      },
      time: "Just now",
      title: data.title,
      content: data.content,
      initialLikes: 0,
      comments: [],
      tags: ["new"],
    };
    setPosts([newPost, ...posts]);
    setIsCreatePostOpen(false);
  };

  const handleCommentSubmit = (postId: string, commentText: string) => {
    if (!user) return;

    const newComment = {
        id: `comment-${Date.now()}`,
        author: { name: user.name, username: user.username },
        text: commentText,
    };

    setPosts(currentPosts => 
        currentPosts.map(post => {
            if (post.id === postId) {
                return { ...post, comments: [...post.comments, newComment] };
            }
            return post;
        })
    );
  };

  const popularPosts = [...posts].sort((a, b) => b.initialLikes - a.initialLikes);
  const followedBrandPosts = (initialBrandPosts || []).filter(post => isFollowingBrand(post.brandId));

  const PostSkeleton = () => (
    <div className="p-6 bg-white rounded-lg border space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton className="w-12 h-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-poppins font-bold text-foreground">Freebee Hub</h1>
          <p className="text-xl text-muted-foreground mt-4">Join the conversation, share reviews, and connect with others.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {user && (
            <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
              <DialogTrigger asChild>
                <Button className="fixed bottom-10 right-10 btn-hero rounded-full h-14 px-6 shadow-lg z-40 flex items-center justify-center text-lg">
                  <PlusCircle className="w-6 h-6 mr-2" />
                  Create Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Share Your Thoughts</DialogTitle>
                  <DialogDescription>
                    Create a new post to share with the community.
                  </DialogDescription>
                </DialogHeader>
                <CommunityPostForm onPostSubmit={handlePostSubmit} />
              </DialogContent>
            </Dialog>
          )}

          <Tabs defaultValue="latest">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="latest">Latest</TabsTrigger>
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="brands">Brand Updates</TabsTrigger>
            </TabsList>
            <TabsContent value="latest" className="space-y-8">
              {isLoadingPosts ? Array.from({ length: 3 }).map((_, i) => <PostSkeleton key={i} />) : posts.map((post) => (
                <PostCard key={post.id} post={post} onCommentSubmit={handleCommentSubmit} />
              ))}
            </TabsContent>
            <TabsContent value="popular" className="space-y-8">
              {isLoadingPosts ? Array.from({ length: 3 }).map((_, i) => <PostSkeleton key={i} />) : popularPosts.map((post) => (
                <PostCard key={post.id} post={post} onCommentSubmit={handleCommentSubmit} />
              ))}
            </TabsContent>
            <TabsContent value="brands" className="space-y-8">
                {isLoadingBrandPosts ? <PostSkeleton /> : followedBrandPosts.length > 0 ? (
                    followedBrandPosts.map((post) => (
                        <BrandPostCard key={post.id} post={post} />
                    ))
                ) : (
                    <p className="text-center text-muted-foreground py-12">Updates from brands you follow will appear here.</p>
                )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Community;