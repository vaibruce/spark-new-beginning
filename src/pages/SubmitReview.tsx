import { useParams, useNavigate, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import ReviewForm from "@/components/ReviewForm";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Camera, Share2, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const SubmitReview = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    const { data: product, isLoading, isError } = useQuery({
        queryKey: ['product', Number(orderId)],
        queryFn: () => getProductById(Number(orderId)),
        enabled: !!orderId,
    });

    if (!isLoggedIn) {
        return <Navigate to="/" />;
    }

    if (isLoading) {
        return <div>Loading...</div>; // Add skeleton loader
    }

    if (isError || !product) {
        return <NotFound />;
    }

    const handleReviewSubmit = (data: any) => {
        console.log("Review Submitted:", data);
        alert("Thank you for your review!");
        navigate("/orders");
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />
            <main className="container mx-auto px-6 py-12">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-poppins font-bold text-foreground">Write a Review</h1>
                        <p className="text-xl text-muted-foreground mt-4">Share your thoughts on the product you claimed.</p>
                    </div>

                    <Card className="mb-8 bg-primary/5 border-primary/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-primary" />
                                Earn Bonus Credits!
                            </CardTitle>
                            <CardDescription>
                                Provide a more detailed review to earn more credits for your next claim.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid sm:grid-cols-3 gap-4 text-center">
                            <div className="p-4 rounded-lg bg-background">
                                <FileText className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                                <p className="font-semibold">Text Review</p>
                                <p className="text-sm font-bold text-primary">+50-100 Credits</p>
                            </div>
                            <div className="p-4 rounded-lg bg-background">
                                <Camera className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                                <p className="font-semibold">Media Review</p>
                                <p className="text-sm font-bold text-primary">+100-500 Credits</p>
                            </div>
                            <div className="p-4 rounded-lg bg-background">
                                <Share2 className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                                <p className="font-semibold">Social Post</p>
                                <p className="text-sm font-bold text-primary">+150-300 Credits</p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex items-center gap-6 p-6 rounded-xl bg-white border mb-8">
                        <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" />
                        <div>
                            <p className="text-sm text-muted-foreground">You are reviewing:</p>
                            <h2 className="text-2xl font-poppins font-bold text-foreground">{product.name}</h2>
                            <p className="text-muted-foreground">{product.category}</p>
                        </div>
                    </div>

                    <ReviewForm onSubmit={handleReviewSubmit} />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SubmitReview;