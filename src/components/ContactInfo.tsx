import { Mail, Phone, MapPin } from "lucide-react";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      content: "hello@freebee.com",
      description: "For general inquiries and support.",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      description: "Mon-Fri, 9am - 5pm PST.",
    },
    {
      icon: MapPin,
      title: "Our Office",
      content: "123 FreeBee Street, San Francisco, CA 94105",
      description: "We'd love to see you. Please schedule a visit.",
    },
  ];

  return (
    <div className="space-y-8">
        <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground">
                Get in Touch
            </h2>
            <p className="text-xl font-inter text-muted-foreground">
                We're here to help and answer any question you might have. We look forward to hearing from you.
            </p>
        </div>
        <div className="space-y-6">
            {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                    <div key={index} className="flex items-start gap-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                            <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="font-poppins font-semibold text-xl text-foreground">
                                {detail.title}
                            </h3>
                            <p className="font-inter text-primary text-lg my-1">{detail.content}</p>
                            <p className="font-inter text-muted-foreground text-sm">
                                {detail.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  );
};

export default ContactInfo;