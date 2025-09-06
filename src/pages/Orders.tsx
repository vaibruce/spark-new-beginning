import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Navigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PenSquare, AlertTriangle, ChevronDown, Package, Truck, Home, ClipboardCopy } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const Orders = () => {
  const { isLoggedIn } = useAuth();
  const [openOrderId, setOpenOrderId] = useState<string | null>(null);

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });
  
  // Mocking orders based on fetched products, now with tracking details
  const orders = products ? [
    { 
      ...products[0], 
      orderId: "ORD001", 
      date: "2024-07-20", 
      status: "Delivered", 
      reviewSubmitted: false 
    },
    { 
      ...products[2], 
      orderId: "ORD002", 
      date: "2024-07-15", 
      status: "Delivered", 
      reviewSubmitted: true 
    },
    { 
      ...products[4], 
      orderId: "ORD003", 
      date: "2024-07-10", 
      status: "Shipped", 
      reviewSubmitted: false,
      trackingDetails: {
        trackingNumber: '1Z999AA10123456784',
        history: [
          { status: 'In Transit', date: '2024-07-12', location: 'Regional Hub, CA' },
          { status: 'Shipped', date: '2024-07-10', location: 'Warehouse, NV' },
        ]
      }
    },
    { 
      ...products[1], 
      orderId: "ORD004", 
      date: "2024-07-05", 
      status: "Processing", 
      reviewSubmitted: false,
      trackingDetails: {
        trackingNumber: '1Z999AA10198765432',
        history: [
          { status: 'Processing', date: '2024-07-05', location: 'Warehouse, NV' },
        ]
      }
    },
    { 
      ...products[3], 
      orderId: "ORD005", 
      date: "2024-07-22", 
      status: "Delivered", 
      reviewSubmitted: false 
    },
  ].filter(p => p.id) : [];

  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }

  const pendingReviews = orders.filter(order => order.status === 'Delivered' && !order.reviewSubmitted);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return <Badge variant="default">Delivered</Badge>;
      case 'Shipped':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Shipped</Badge>;
      case 'Processing':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">Processing</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTimelineIcon = (status: string) => {
    if (status.includes('Delivered')) return <Home className="w-5 h-5 text-white" />;
    if (status.includes('Transit')) return <Truck className="w-5 h-5 text-white" />;
    return <Package className="w-5 h-5 text-white" />;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-poppins font-bold text-foreground">My Orders</h1>
            <p className="text-xl text-muted-foreground mt-4">Here's a history of all the products you've claimed.</p>
          </div>

          {pendingReviews.length > 0 && (
            <Alert className="mb-8 bg-amber-50 border-amber-300 text-amber-800 [&>svg]:text-amber-600">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="font-bold text-amber-900">Action Required: Reviews Pending</AlertTitle>
              <AlertDescription>
                You have <strong>{pendingReviews.length} product(s)</strong> waiting for a review. Please submit your feedback within 30 days of delivery to keep your account in good standing.
              </AlertDescription>
            </Alert>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Order History</CardTitle>
              <CardDescription>You have claimed {orders.length} products.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[400px]">Product</TableHead>
                    <TableHead>Date Claimed</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Credit Cost</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><div className="flex items-center gap-4"><Skeleton className="w-16 h-16 rounded-md" /><Skeleton className="h-5 w-48" /></div></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-8 w-28 ml-auto" /></TableCell>
                    </TableRow>
                  )) : orders.map((order) => (
                    <>
                      <TableRow key={order.orderId} className={cn(openOrderId === order.orderId && "bg-gray-50")}>
                        <TableCell>
                          <div className="flex items-center gap-4">
                            <img src={order.image} alt={order.name} className="w-16 h-16 rounded-md object-cover" />
                            <Link to={`/products/${order.id}`} className="font-medium hover:underline">{order.name}</Link>
                          </div>
                        </TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell className="text-right font-semibold text-primary">{order.creditCost.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          {order.status === 'Delivered' && !order.reviewSubmitted && (
                              <Button asChild variant="outline" size="sm"><Link to={`/submit-review/${order.id}`}><PenSquare className="w-4 h-4 mr-2" />Write Review</Link></Button>
                          )}
                          {order.status === 'Delivered' && order.reviewSubmitted && (
                              <span className="text-sm text-muted-foreground">Review Submitted</span>
                          )}
                          {order.trackingDetails && (
                            <Button variant="ghost" size="sm" onClick={() => setOpenOrderId(openOrderId === order.orderId ? null : order.orderId)}>
                              Track Order
                              <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", openOrderId === order.orderId && "rotate-180")} />
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                      {openOrderId === order.orderId && order.trackingDetails && (
                        <TableRow>
                          <TableCell colSpan={5} className="p-0">
                            <div className="p-6 bg-gray-50">
                              <div className="flex justify-between items-center mb-6">
                                <div>
                                  <h4 className="font-semibold text-lg">Tracking Details</h4>
                                  <p className="text-muted-foreground text-sm">Tracking Number: {order.trackingDetails.trackingNumber}</p>
                                </div>
                                <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(order.trackingDetails.trackingNumber)}>
                                  <ClipboardCopy className="w-3 h-3 mr-2" /> Copy
                                </Button>
                              </div>
                              
                              <div className="relative pl-8">
                                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200"></div>
                                {order.trackingDetails.history.map((item, index) => (
                                  <div key={index} className="flex items-start gap-4 mb-6 last:mb-0">
                                    <div className="relative z-10">
                                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", index === 0 ? "bg-primary" : "bg-gray-300")}>
                                        {getTimelineIcon(item.status)}
                                      </div>
                                    </div>
                                    <div>
                                      <p className="font-semibold">{item.status}</p>
                                      <p className="text-sm text-muted-foreground">{item.location}</p>
                                      <p className="text-xs text-muted-foreground">{item.date}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Orders;