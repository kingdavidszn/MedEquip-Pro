import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { 
  Stethoscope, 
  MonitorDot, 
  Scan, 
  ShieldCheck, 
  Home, 
  Wrench,
  Package,
  GraduationCap,
  Headphones,
  Truck
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Diagnostic Equipment",
    description: "Comprehensive range of diagnostic tools for accurate patient assessment and monitoring.",
    features: [
      "Blood Pressure Monitors - Digital & Manual",
      "ECG Machines - 3, 6, 12-lead options",
      "Digital Thermometers - Contact & Non-contact",
      "Pulse Oximeters - Fingertip & Handheld",
      "Glucose Meters & Test Strips",
      "Stethoscopes - Acoustic & Electronic"
    ],
  },
  {
    icon: MonitorDot,
    title: "Patient Monitoring Systems",
    description: "Advanced monitoring solutions for continuous patient care and vital sign tracking.",
    features: [
      "Multi-parameter Vital Signs Monitors",
      "Bedside Patient Monitors",
      "Central Monitoring Systems",
      "Telemetry Systems",
      "Fetal Monitors",
      "Portable Monitoring Devices"
    ],
  },
  {
    icon: Scan,
    title: "Medical Imaging",
    description: "High-quality imaging equipment for precise diagnosis and treatment planning.",
    features: [
      "Ultrasound Systems - 2D, 3D, 4D",
      "Portable Ultrasound Devices",
      "X-ray Machines - Digital & Analog",
      "C-arm Systems",
      "PACS Integration Solutions",
      "Image Archiving Systems"
    ],
  },
  {
    icon: ShieldCheck,
    title: "Personal Protective Equipment",
    description: "Comprehensive PPE solutions meeting international safety standards.",
    features: [
      "Surgical Masks - 3-ply & 4-ply",
      "N95 Respirators - NIOSH Certified",
      "Face Shields & Eye Protection",
      "Surgical Gowns & Isolation Gowns",
      "Medical Gloves - Latex & Nitrile",
      "Protective Coveralls"
    ],
  },
  {
    icon: Home,
    title: "Hospital Furniture & Fixtures",
    description: "Durable and functional furniture designed for healthcare environments.",
    features: [
      "Electric & Manual Hospital Beds",
      "Examination Tables & Couches",
      "Medical Trolleys & Carts",
      "Bedside Cabinets & Lockers",
      "Waiting Room Seating",
      "Medical Storage Solutions"
    ],
  },
  {
    icon: Package,
    title: "Medical Supplies & Consumables",
    description: "Essential medical supplies and consumables for daily healthcare operations.",
    features: [
      "Syringes & Needles",
      "IV Sets & Catheters",
      "Surgical Instruments",
      "Bandages & Dressings",
      "Laboratory Supplies",
      "Sterilization Products"
    ],
  },
];

const supportServices = [
  {
    icon: Wrench,
    title: "Installation Services",
    description: "Professional on-site installation by certified technicians ensuring optimal setup and configuration.",
  },
  {
    icon: GraduationCap,
    title: "Training & Education",
    description: "Comprehensive training programs for healthcare professionals on equipment operation and maintenance.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "24/7 technical support hotline and remote assistance for troubleshooting and guidance.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Efficient logistics network ensuring timely delivery across West Africa with tracking capabilities.",
  },
];

export default function Services() {
  return (
    <div className="flex flex-col">
      <SectionWrapper className="bg-muted/50">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold">Our Services & Expertise</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive healthcare solutions tailored to meet your facility's unique needs
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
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

      <SectionWrapper className="bg-muted/50">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Support & Installation Services</h2>
          <p className="text-lg text-muted-foreground">
            End-to-end support ensuring seamless integration and operation
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportServices.map((service, index) => (
            <div key={index} className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow text-center space-y-4">
              <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary">
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-muted-foreground text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
