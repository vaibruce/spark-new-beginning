import { User, Linkedin, Twitter } from "lucide-react";

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Maria Garcia",
    role: "Head of Product",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "James Smith",
    role: "Lead Engineer",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Priya Patel",
    role: "Community Manager",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
];

const Team = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-accent/20 via-white to-primary/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            About FreeBee
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto">
            Our mission is to make product discovery accessible, fun, and rewarding for everyone.
          </p>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="text-lg font-inter text-muted-foreground leading-relaxed">
                Founded in 2023, FreeBee was born from a simple idea: what if everyone could try new products from their favorite brands without the cost? We set out to build a platform that connects curious consumers with innovative brands, creating a powerful community built on honest feedback. Today, FreeBee is the leading destination for product discovery, helping thousands of people find their next favorite thing, completely free.
            </p>
        </div>

        <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-poppins font-bold text-foreground mb-4">
                Meet the Team
            </h3>
            <p className="text-lg font-inter text-muted-foreground max-w-2xl mx-auto">
                The passionate people behind FreeBee, dedicated to connecting you with amazing products.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="card-glass p-6 text-center space-y-4 hover-glow"
            >
              <div className="relative w-32 h-32 mx-auto">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center">
                  <User className="w-16 h-16 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-xl text-foreground">
                  {member.name}
                </h3>
                <p className="font-inter text-primary">{member.role}</p>
              </div>
              <div className="flex justify-center space-x-4">
                <a
                  href={member.social.linkedin}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={member.social.twitter}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;