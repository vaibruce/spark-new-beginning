import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import AddressForm, { AddressFormValues } from "./AddressForm";

interface EditAddressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (values: AddressFormValues) => void;
  initialValues: AddressFormValues;
}

const EditAddressDialog = ({ open, onOpenChange, onSave, initialValues }: EditAddressDialogProps) => {
  const handleSave = (values: AddressFormValues) => {
    onSave(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-poppins">Edit Shipping Address</DialogTitle>
          <DialogDescription>
            Update your shipping details below.
          </DialogDescription>
        </DialogHeader>
        <AddressForm onSubmit={handleSave} onCancel={() => onOpenChange(false)} initialValues={initialValues} />
      </DialogContent>
    </Dialog>
  );
};

export default EditAddressDialog;