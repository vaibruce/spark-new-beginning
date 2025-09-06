import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Star, Send, Image as ImageIcon, Video, FileText, Share2, Camera } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  reviewType: z.enum(["text", "media", "social"]),
  rating: z.number().min(1, { message: "Please select a rating." }).max(5),
  title: z.string().min(5, { message: "Title must be at least 5 characters." }),
  message: z.string().optional(),
  images: z.instanceof(FileList).optional(),
  videoUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  socialUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
}).superRefine((data, ctx) => {
  switch (data.reviewType) {
    case "text":
      if (!data.message || data.message.length < 20) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "For a text review, the message must be at least 20 characters.",
          path: ["message"],
        });
      }
      break;
    case "media":
      if ((!data.images || data.images.length === 0) && !data.videoUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please upload at least one image or provide a video link for a media review.",
          path: ["images"],
        });
      }
      break;
    case "social":
      if (!data.socialUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please provide a link to your social media post.",
          path: ["socialUrl"],
        });
      }
      break;
  }
});

interface ReviewFormProps {
  onSubmit: (values: z.infer<typeof formSchema>) => void;
}

const ReviewForm = ({ onSubmit }: ReviewFormProps) => {
  const [hoverRating, setHoverRating] = useState(0);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reviewType: "text",
      rating: 0,
      title: "",
      message: "",
      videoUrl: "",
      socialUrl: "",
    },
  });

  const rating = form.watch("rating");
  const reviewType = form.watch("reviewType");
  const imageRef = form.register("images");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Review</CardTitle>
        <CardDescription>
          First, select your review type. Then, share your experience with the product.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="reviewType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="text-base font-semibold">Choose Review Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    >
                      <Label htmlFor="text" className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${field.value === 'text' ? 'border-primary bg-primary/5' : 'border-muted'}`}>
                        <RadioGroupItem value="text" id="text" className="sr-only" />
                        <FileText className="w-6 h-6" />
                        <span className="font-semibold">Text Review</span>
                      </Label>
                      <Label htmlFor="media" className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${field.value === 'media' ? 'border-primary bg-primary/5' : 'border-muted'}`}>
                        <RadioGroupItem value="media" id="media" className="sr-only" />
                        <Camera className="w-6 h-6" />
                        <span className="font-semibold">Media Review</span>
                      </Label>
                      <Label htmlFor="social" className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${field.value === 'social' ? 'border-primary bg-primary/5' : 'border-muted'}`}>
                        <RadioGroupItem value="social" id="social" className="sr-only" />
                        <Share2 className="w-6 h-6" />
                        <span className="font-semibold">Social Post</span>
                      </Label>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Overall Rating</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-8 h-8 cursor-pointer transition-colors ${
                            (hoverRating || rating) >= star
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-300"
                          }`}
                          onClick={() => field.onChange(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Review Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Amazing product!" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {reviewType === 'text' && (
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Review</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Share your experience with the product..."
                        className="min-h-[180px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {reviewType === 'media' && (
              <div className="space-y-8">
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description (optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Add a description for your media..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="images"
                    render={() => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <ImageIcon className="w-4 h-4" />
                          Upload Images
                        </FormLabel>
                        <FormControl>
                          <Input type="file" multiple {...imageRef} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="videoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Video className="w-4 h-4" />
                          Or Add Video Link
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="https://youtube.com/watch?v=..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            {reviewType === 'social' && (
              <div className="space-y-8">
                <FormField
                  control={form.control}
                  name="socialUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Social Media Post Link</FormLabel>
                      <FormControl>
                        <Input placeholder="https://instagram.com/p/..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comments (optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any additional comments about your post..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <Button type="submit" className="w-full btn-hero group">
              <Send className="w-4 h-4 mr-2" />
              Submit Review
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ReviewForm;