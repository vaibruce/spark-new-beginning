import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Edit, Star, Gift, MessageSquare, MapPin, Heart, Share2 } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useAuth } from "@/context/AuthContext";
import { Navigate, Link, useSearchParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/context/WishlistContext";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const Profile = () => {
  const { user } = useAuth();
  const { wishlist } = useWishlist();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const claimedProducts = (products || []).slice(0, 4);
  const wishlistProducts = (products || []).filter(product => wishlist.includes(product.id));

  const mockProfileData = {
    joined: "January 2024",
    reviews: 15,
    claimed: 42,
  };

  const userPosts = [
    {
      id: 1,
      author: user?.name || "You",
      avatar: user?.avatar || "U",
      time: "3 days ago",
      title: "My honest thoughts on the FitLife Smart Scale",
      content: "Been using this for a week. The app integration is seamless and it tracks so much more than just weight. A must-have for fitness enthusiasts!",
      likes: 95,
      comments: 21,
      tags: ["fitness", "tech", "health"],
    },
    {
      id: 2,
      author: user?.name || "You",
      avatar: user?.avatar || "U",
      time: "1 week ago",
      title: "AuraBeauty's new serum is a game changer!",
      content: "My skin has never felt so soft. I was skeptical at first, but this stuff really works. Highly recommend for anyone with sensitive skin.",
      likes: 256,
      comments: 88,
      tags: ["beauty", "skincare"],
    },
  ];

  if (!user) {
    return <Navigate to="/" />;
  }

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatar}`} />
                  <AvatarFallback className="text-3xl">{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-poppins font-bold text-foreground">{user.name}</h2>
                <p className="text-muted-foreground text-sm">@{user.username} • Joined {mockProfileData.joined}</p>
                <Link to="/settings">
                  <Button variant="outline" size="sm" className="mt-4">
                    <Edit className="w-3 h-3 mr-2" /> Edit Profile
                  </Button>
                </Link>
              </CardContent>
              <div className="border-t p-6 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex items-center gap-2"><Star className="w-4 h-4 text-primary" /> Credits</span>
                  <span className="font-bold text-primary">{user.credits.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex items-center gap-2"><Gift className="w-4 h-4" /> Products Claimed</span>
                  <span className="font-semibold text-foreground">{mockProfileData.claimed}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Reviews Written</span>
                  <span className="font-semibold text-foreground">{mockProfileData.reviews}</span>
                </div>
                {user.address && (
                  <div className="flex flex-col items-start text-sm pt-4 border-t">
                    <span className="text-muted-foreground flex items-center gap-2 mb-2"><MapPin className="w-4 h-4" /> Default Address</span>
                    <p className="font-semibold text-foreground">{user.address.name}</p>
                    <p className="text-muted-foreground">{user.address.address1}</p>
                    {user.address.address2 && <p className="text-muted-foreground">{user.address.address2}</p>}
                    <p className="text-muted-foreground">{user.address.cityStateZip}</p>
                  </div>
                )}
              </div>
            </Card>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue={searchParams.get("tab") || "claimed"} onValueChange={handleTabChange}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="claimed">Claimed Products</TabsTrigger>
                <TabsTrigger value="reviews">My Reviews</TabsTrigger>
                <TabsTrigger value="posts">My Posts</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              </TabsList>
              <TabsContent value="claimed" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Claimed Products</CardTitle>
                    <CardDescription>Products you've claimed and can review.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                      {isLoading ? Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-white rounded-xl overflow-hidden border">
                          <Skeleton className="aspect-square w-full" />
                          <div className="p-6 space-y-4">
                            <Skeleton className="h-5 w-20" />
                            <Skeleton className="h-6 w-3/4" />
                          </div>
                        </div>
                      )) : claimedProducts.map(product => (
                        <ProductCard key={product.id} product={product} showClaimButton={false} showWishlistButton={false} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="reviews">
                <p className="text-center text-muted-foreground py-24">Your submitted reviews will appear here.</p>
              </TabsContent>
              <TabsContent value="posts" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>My Community Posts</CardTitle>
                    <CardDescription>Posts you've shared in the FreeBee community.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {userPosts.length > 0 ? (
                      userPosts.map((post, index) => (
                        <Card key={index}>
                          <CardHeader className="flex flex-row items-center gap-4">
                            <Avatar>
                              <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${post.author}`} />
                              <AvatarFallback>{post.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground">{post.author}</p>
                              <p className="text-sm text-muted-foreground">{post.time}</p>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <h2 className="text-xl font-poppins font-semibold mb-2">{post.title}</h2>
                            <p className="text-muted-foreground mb-4">{post.content}</p>
                            <div className="flex gap-2">
                              {post.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                            </div>
                          </CardContent>
                          <CardContent className="flex justify-between border-t pt-4 mt-4">
                            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                              <Heart className="w-4 h-4 mr-2" /> {post.likes}
                            </Button>
                            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                              <MessageSquare className="w-4 h-4 mr-2" /> {post.comments}
                            </Button>
                            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                              <Share2 className="w-4 h-4 mr-2" /> Share
                            </Button>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-12">You haven't made any community posts yet.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="wishlist" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>My Wishlist</CardTitle>
                    <CardDescription>Products you've saved for later.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? <p>Loading...</p> : wishlistProducts.length > 0 ? (
                      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                        {wishlistProducts.map(product => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-24">Your saved items will appear here.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;