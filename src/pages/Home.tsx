import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Activity, 
  Shield, 
  Award, 
  Users, 
  Stethoscope, 
  MonitorDot,
  Scan,
  ShieldCheck,
  Home as HospitalIcon,
  Wrench,
  CheckCircle,
  Globe,
  Zap,
  HeartPulse
} from "lucide-react";
import heroImage from "@/assets/hero-medical-equipment.jpg";

const services = [
  {
    icon: Stethoscope,
    title: "Diagnostic Equipment",
    description: "State-of-the-art diagnostic tools for accurate patient assessment and monitoring.",
    features: ["Blood pressure monitors", "ECG machines", "Thermometers", "Glucose meters"],
  },
  {
    icon: MonitorDot,
    title: "Patient Monitoring Systems",
    description: "Advanced monitoring solutions for continuous patient care and vital sign tracking.",
    features: ["Multi-parameter monitors", "Pulse oximeters", "Vital signs monitors", "Telemetry systems"],
  },
  {
    icon: Scan,
    title: "Medical Imaging",
    description: "High-quality imaging equipment for precise diagnosis and treatment planning.",
    features: ["Ultrasound systems", "X-ray machines", "Portable imaging", "PACS integration"],
  },
  {
    icon: ShieldCheck,
    title: "Personal Protective Equipment",
    description: "Comprehensive PPE solutions meeting international safety standards.",
    features: ["Surgical masks", "N95 respirators", "Face shields", "Protective gowns"],
  },
  {
    icon: HospitalIcon,
    title: "Hospital Furniture & Fixtures",
    description: "Durable and functional furniture designed for healthcare environments.",
    features: ["Hospital beds", "Examination tables", "Medical cabinets", "Waiting room seating"],
  },
  {
    icon: Wrench,
    title: "Installation & Training",
    description: "Professional installation services and comprehensive training for your team.",
    features: ["On-site installation", "Staff training", "Technical support", "Maintenance plans"],
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "International Standards",
    description: "All products meet CE, ISO, and FDA certifications where applicable.",
  },
  {
    icon: Globe,
    title: "Global Partnerships",
    description: "Trusted partnerships with leading manufacturers worldwide.",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Dedicated technical support and training for seamless operations.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Quick delivery and installation with extensive local inventory.",
  },
  {
    icon: Shield,
    title: "Competitive Pricing",
    description: "Best value solutions without compromising on quality.",
  },
  {
    icon: CheckCircle,
    title: "After-Sales Service",
    description: "Comprehensive warranty and maintenance support.",
  },
];

const testimonials = [
  {
    name: "Dr. Amina Hassan",
    role: "Chief Medical Officer, Central Hospital",
    content: "MedEquip Pro has been instrumental in upgrading our diagnostic capabilities. Their products are reliable, and the after-sales support is exceptional.",
  },
  {
    name: "Mr. Chukwu Okafor",
    role: "Hospital Administrator, St. Mary's Clinic",
    content: "The quality of equipment and professionalism of the team exceeded our expectations. Installation was seamless, and training was thorough.",
  },
  {
    name: "Dr. Fatima Ibrahim",
    role: "Head of Diagnostics, HealthPlus Medical Center",
    content: "We've been working with MedEquip Pro for over 5 years. Their commitment to quality and timely delivery makes them our preferred supplier.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[600px] flex items-center">
        <div 
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <SectionWrapper className="py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/20 text-white backdrop-blur-sm">
              <HeartPulse className="h-5 w-5" />
              <span className="text-sm font-medium">Trusted Healthcare Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              Empowering Healthcare with{" "}
              <span className="text-primary-glow">Precision & Quality</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Your trusted partner for medical and diagnostic equipment. Delivering excellence in healthcare technology across West Africa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="text-lg">
                <Link to="/contact">Request Quote</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg">
                <Link to="/products">View Products</Link>
              </Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      {/* About Section */}
      <SectionWrapper id="about" className="bg-muted/50">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Who We Are</h2>
          <p className="text-lg text-muted-foreground">
            MedEquip Pro is a leading supplier of medical and diagnostic equipment, dedicated to enhancing patient care across West Africa. With a commitment to quality and innovation, we partner with global manufacturers to bring world-class healthcare solutions to our region.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-12 text-left">
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="text-xl font-semibold flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-primary" />
                  Our Vision
                </h3>
                <p className="text-muted-foreground">
                  To be the market leader for excellent diagnostic solutions in West Africa, setting the standard for quality and reliability.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="text-xl font-semibold flex items-center">
                  <HeartPulse className="h-5 w-5 mr-2 text-primary" />
                  Our Mission
                </h3>
                <p className="text-muted-foreground">
                  To enhance patient care through high-quality diagnostic instruments, PPE, and medical devices, supported by exceptional service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* Services Section */}
      <SectionWrapper id="services">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare solutions tailored to meet your facility's needs
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Why Choose Us Section */}
      <SectionWrapper className="bg-muted/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner for quality medical equipment and exceptional service
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-3">
                <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Testimonials Section */}
      <SectionWrapper id="testimonials">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by healthcare professionals across the region
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                <div className="space-y-1">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Upgrade Your Healthcare Facility?</h2>
          <p className="text-lg opacity-90">
            Get in touch with our team to discuss your requirements and receive a customized quote.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Contact Us Today</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
