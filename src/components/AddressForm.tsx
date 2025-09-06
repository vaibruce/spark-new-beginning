import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  address1: z.string().min(5, { message: "Please enter a valid address." }),
  address2: z.string().optional(),
  cityStateZip: z.string().min(5, { message: "Please enter a valid city, state, and ZIP." }),
});

export type AddressFormValues = z.infer<typeof formSchema>;

interface AddressFormProps {
  onSubmit: (values: AddressFormValues) => void;
  onCancel: () => void;
  initialValues?: AddressFormValues; // Added initialValues prop
}

const AddressForm = ({ onSubmit, onCancel, initialValues }: AddressFormProps) => {
  const form = useForm<AddressFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialValues || { // Use initialValues if provided
      name: "",
      phone: "",
      address1: "",
      address2: "",
      cityStateZip: "",
    },
  });

  // Reset form with new initialValues if they change (e.g., when opening dialog for different address)
  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues);
    }
  }, [initialValues, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="555-123-4567" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="address1"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 1</FormLabel>
              <FormControl>
                <Input placeholder="123 Main St" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="address2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 2 (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="Apt, suite, etc." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cityStateZip"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City, State & ZIP Code</FormLabel>
              <FormControl>
                <Input placeholder="San Francisco, CA 94105" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Address</Button>
        </div>
      </form>
    </Form>
  );
};

export default AddressForm;