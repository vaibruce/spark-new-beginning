import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import AddressForm, { AddressFormValues } from "./AddressForm";

interface AddAddressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (values: AddressFormValues) => void;
}

const AddAddressDialog = ({ open, onOpenChange, onSave }: AddAddressDialogProps) => {
  const handleSave = (values: AddressFormValues) => {
    onSave(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-poppins">Add New Shipping Address</DialogTitle>
          <DialogDescription>
            Enter your shipping details below. This address will be used for future claims.
          </DialogDescription>
        </DialogHeader>
        <AddressForm onSubmit={handleSave} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default AddAddressDialog;