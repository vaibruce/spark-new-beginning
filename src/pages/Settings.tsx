import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MapPin, Edit } from "lucide-react";
import EditAddressDialog from "@/components/EditAddressDialog";
import { AddressFormValues } from "@/components/AddressForm";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import EditAvatarDialog from "@/components/EditAvatarDialog";

const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email."),
});

const passwordFormSchema = z.object({
    currentPassword: z.string().min(8, "Password must be at least 8 characters."),
    newPassword: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Password must be at least 8 characters."),
}).refine(data => data.newPassword === data.confirmPassword, {
    message: "New passwords don't match",
    path: ["confirmPassword"],
});


const Settings = () => {
  const { user, isLoggedIn, updateUser } = useAuth();
  const [isEditAddressDialogOpen, setIsEditAddressDialogOpen] = useState(false);
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);

  const profileForm = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });

  const passwordForm = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    },
  });

  if (!isLoggedIn || !user) {
    return <Navigate to="/" />;
  }

  function onProfileSubmit(values: z.infer<typeof profileFormSchema>) {
    console.log("Profile updated:", values);
    updateUser(values);
  }

  function onPasswordSubmit(values: z.infer<typeof passwordFormSchema>) {
    console.log("Password change requested:", values);
  }

  const handleSaveAddress = (values: AddressFormValues) => {
    updateUser({ address: values });
    console.log("Address updated:", values);
  };

  const handleSaveAvatar = (seed: string) => {
    updateUser({ avatar: seed });
    setIsAvatarDialogOpen(false);
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <main className="container mx-auto px-6 py-12 max-w-4xl">
          <div className="space-y-8">
            <div className="mb-12">
              <h1 className="text-4xl font-poppins font-bold text-foreground">Account Settings</h1>
              <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
            </div>

            {/* Profile Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal details.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...profileForm}>
                  <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                    <FormField
                      control={profileForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={profileForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end">
                      <Button type="submit">Save Changes</Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Avatar Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Avatar</CardTitle>
                <CardDescription>Change your profile picture.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-6">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatar}`} />
                  <AvatarFallback className="text-3xl">{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <Button variant="outline" onClick={() => setIsAvatarDialogOpen(true)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Change Avatar
                </Button>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Shipping Address
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setIsEditAddressDialogOpen(true)}>
                    <Edit className="w-4 h-4 mr-2" /> Edit Address
                  </Button>
                </CardTitle>
                <CardDescription>Manage your default shipping address.</CardDescription>
              </CardHeader>
              <CardContent>
                {user.address ? (
                  <div className="space-y-1 text-muted-foreground">
                    <p className="font-semibold text-foreground">{user.address.name}</p>
                    <p>{user.address.address1}</p>
                    {user.address.address2 && <p>{user.address.address2}</p>}
                    <p>{user.address.cityStateZip}</p>
                    <p>{user.address.phone}</p>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No shipping address set. Click "Edit Address" to add one.</p>
                )}
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Change your password.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Form {...passwordForm}>
                      <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
                          <FormField
                              control={passwordForm.control}
                              name="currentPassword"
                              render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Current Password</FormLabel>
                                  <FormControl>
                                  <Input type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                              )}
                          />
                          <FormField
                              control={passwordForm.control}
                              name="newPassword"
                              render={({ field }) => (
                              <FormItem>
                                  <FormLabel>New Password</FormLabel>
                                  <FormControl>
                                  <Input type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                              )}
                          />
                          <FormField
                              control={passwordForm.control}
                              name="confirmPassword"
                              render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Confirm New Password</FormLabel>
                                  <FormControl>
                                  <Input type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                              )}
                          />
                          <div className="flex justify-end">
                              <Button type="submit">Update Password</Button>
                          </div>
                      </form>
                  </Form>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage how you receive notifications.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="new-products" className="font-semibold">New Product Drops</Label>
                    <p className="text-sm text-muted-foreground">Get notified when new products are available to claim.</p>
                  </div>
                  <Switch id="new-products" defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="weekly-digest" className="font-semibold">Weekly Digest</Label>
                    <p className="text-sm text-muted-foreground">Receive a weekly summary of top products and news.</p>
                  </div>
                  <Switch id="weekly-digest" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="community-updates" className="font-semibold">Community Updates</Label>
                    <p className="text-sm text-muted-foreground">Notifications about replies and mentions in the community hub.</p>
                  </div>
                  <Switch id="community-updates" defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
      {user.address && (
        <EditAddressDialog
          open={isEditAddressDialogOpen}
          onOpenChange={setIsEditAddressDialogOpen}
          onSave={handleSaveAddress}
          initialValues={user.address}
        />
      )}
      <EditAvatarDialog
        open={isAvatarDialogOpen}
        onOpenChange={setIsAvatarDialogOpen}
        onSave={handleSaveAvatar}
        currentSeed={user.avatar}
      />
    </>
  );
};

export default Settings;