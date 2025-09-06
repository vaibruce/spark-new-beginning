import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageSquare, Heart, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "./ui/input";

interface Author {
  name: string;
  username: string;
  avatar: string;
}

interface Comment {
    id: string;
    author: { name: string; username: string };
    text: string;
}

interface Post {
  id: string;
  author: Author;
  time: string;
  title: string;
  content: string;
  initialLikes: number;
  comments: Comment[];
  tags: string[];
}

interface PostCardProps {
  post: Post;
  onCommentSubmit: (postId: string, commentText: string) => void;
}

const PostCard = ({ post, onCommentSubmit }: PostCardProps) => {
  const { user, isLoggedIn, openAuthDialog } = useAuth();
  const [likes, setLikes] = useState(post.initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => {
    if (!isLoggedIn) {
      openAuthDialog('login');
      return;
    }
    setLikes(isLiked ? likes - 1 : likes + 1);
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/community/post/${post.id}`);
    toast.success("Post link copied to clipboard!");
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
        onCommentSubmit(post.id, newComment);
        setNewComment("");
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4">
        <Avatar className="avatar-interactive">
          <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${post.author.avatar}`} />
          <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-foreground">{post.author.name}</p>
            <p className="text-sm text-muted-foreground">@{post.author.username}</p>
          </div>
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
      <CardFooter className="flex justify-between border-t pt-4 mt-4">
        <Button variant="ghost" className={`text-muted-foreground hover:text-primary ${isLiked ? 'text-primary' : ''}`} onClick={handleLike}>
          <Heart className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} /> {likes}
        </Button>
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                    <MessageSquare className="w-4 h-4 mr-2" /> {post.comments.length}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Comments on {post.author.name}'s post</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4">
                    {post.comments.map(comment => (
                        <div key={comment.id} className="flex items-start gap-3">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${comment.author.name}`} />
                                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="bg-gray-100 rounded-lg p-3 flex-1">
                                <p className="font-semibold text-sm">{comment.author.name}</p>
                                <p className="text-sm text-muted-foreground">{comment.text}</p>
                            </div>
                        </div>
                    ))}
                    {post.comments.length === 0 && (
                        <p className="text-muted-foreground text-center py-4">No comments yet. Be the first to reply!</p>
                    )}
                </div>
                {isLoggedIn && (
                    <form onSubmit={handleCommentSubmit} className="flex gap-2 pt-4 border-t">
                        <Input 
                            placeholder="Write a comment..." 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                        <Button type="submit">Reply</Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
        <Button variant="ghost" className="text-muted-foreground hover:text-primary" onClick={handleShare}>
          <Share2 className="w-4 h-4 mr-2" /> Share
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;