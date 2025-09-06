import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Curated list of 50 popular avatar seeds (25 female-presenting, 25 male-presenting)
const femaleAvatarSeeds = [
  "Abby", "Annie", "Bella", "Chloe", "Daisy", "Gracie", "Holly", "Jasmine", "Lily", "Lola", "Lucy", "Luna", "Mia", "Ruby", "Sophie", "Zoe", "Stella", "Penny", "Piper", "Willow", "Hazel", "Ellie", "Sadie", "Riley", "Aubrey"
];

const maleAvatarSeeds = [
  "Bob", "Buster", "Charlie", "Cooper", "Felix", "Finn", "George", "Jack", "Jasper", "Leo", "Max", "Milo", "Oliver", "Rocky", "Sam", "Oscar", "Toby", "Gus", "Winston", "Teddy", "Duke", "Bear", "Murphy", "Loki", "Zeus"
];

interface EditAvatarDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (seed: string) => void;
  currentSeed: string;
}

const EditAvatarDialog = ({ open, onOpenChange, onSave, currentSeed }: EditAvatarDialogProps) => {
  const [selectedSeed, setSelectedSeed] = useState(currentSeed);

  useEffect(() => {
    if (open) {
      setSelectedSeed(currentSeed);
    }
  }, [open, currentSeed]);

  const handleSelect = (seed: string) => {
    setSelectedSeed(seed);
  };

  const handleSave = () => {
    onSave(selectedSeed);
    onOpenChange(false);
  };

  const renderAvatars = (seeds: string[]) => (
    <ScrollArea className="h-96">
      <div className="grid grid-cols-5 gap-4 p-4 justify-items-center">
        {seeds.map((seed) => (
          <button
            key={seed}
            onClick={() => handleSelect(seed)}
            className={cn(
              "relative rounded-full p-1 transition-all duration-200",
              selectedSeed === seed && "ring-2 ring-primary"
            )}
          >
            <Avatar className="w-16 h-16 avatar-interactive">
              <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${seed}`} />
              <AvatarFallback>{seed.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            {selectedSeed === seed && (
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </ScrollArea>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-poppins">Choose Your Avatar</DialogTitle>
          <DialogDescription>
            Select a new avatar and click save.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="male" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="male">Male</TabsTrigger>
            <TabsTrigger value="female">Female</TabsTrigger>
          </TabsList>
          <TabsContent value="male">
            {renderAvatars(maleAvatarSeeds)}
          </TabsContent>
          <TabsContent value="female">
            {renderAvatars(femaleAvatarSeeds)}
          </TabsContent>
        </Tabs>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditAvatarDialog;