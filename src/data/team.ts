export interface TeamMember {
  id: number;
  name: string;
  title: string;
  bio: string;
  expertise: string[];
  qualifications: string[];
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Emmanuel Okonkwo",
    title: "Chief Executive Officer & Biomedical Engineer",
    bio: "Dr. Okonkwo brings over 15 years of experience in medical technology and healthcare management. He founded MedEquip Pro with a vision to transform healthcare delivery in West Africa through access to quality diagnostic equipment.",
    expertise: [
      "Medical device integration",
      "Healthcare systems design",
      "Quality assurance protocols",
      "Strategic partnerships"
    ],
    qualifications: [
      "Ph.D. in Biomedical Engineering, Imperial College London",
      "MBA in Healthcare Management",
      "ISO 13485 Lead Auditor Certification",
      "Member, International Society for Quality in Health Care"
    ],
    image: "/src/assets/1.jpg"
  },
  {
    id: 2,
    name: "Eng. Sarah Adebayo",
    title: "Chief Technical Officer",
    bio: "Sarah leads our technical operations with expertise in medical imaging systems and diagnostic equipment. Her passion for innovation ensures our clients receive cutting-edge solutions tailored to their specific needs.",
    expertise: [
      "Medical imaging technology",
      "Equipment installation & calibration",
      "Preventive maintenance programs",
      "Technical training delivery"
    ],
    qualifications: [
      "M.Sc. Biomedical Engineering, University of Lagos",
      "AAMI Certified Biomedical Equipment Technician (CBET)",
      "Siemens Healthcare Systems Certification",
      "15+ years field experience"
    ],
    image: "/src/assets/1.jpg"
  },
  {
    id: 3,
    name: "Mr. David Mensah",
    title: "Head of Sales & Client Relations",
    bio: "David has built strong relationships with healthcare facilities across West Africa. His consultative approach helps clients identify the right equipment solutions for their patient care objectives and budget requirements.",
    expertise: [
      "Healthcare needs assessment",
      "Solution design & specification",
      "Tender & procurement support",
      "After-sales relationship management"
    ],
    qualifications: [
      "B.Sc. in Medical Laboratory Science",
      "Professional Certificate in Medical Sales",
      "10+ years in medical equipment sales",
      "Extensive network across ECOWAS healthcare sector"
    ],
    image: "/src/assets/1.jpg"
  },
  {
    id: 4,
    name: "Dr. Fatima Diallo",
    title: "Quality & Regulatory Compliance Manager",
    bio: "Dr. Diallo ensures all our products meet international quality standards and regulatory requirements. Her meticulous approach to compliance gives our clients confidence in the safety and reliability of our equipment.",
    expertise: [
      "ISO 13485 & CE compliance",
      "FDA regulatory pathways",
      "Product safety documentation",
      "Risk management systems"
    ],
    qualifications: [
      "Pharm.D., University of Dakar",
      "Regulatory Affairs Certification (RAC)",
      "Quality Management Systems Lead Auditor",
      "8+ years regulatory affairs experience"
    ],
    image: "/src/assets/1.jpg"
  },
  {
    id: 5,
    name: "Eng. Michael Adeyemi",
    title: "Service & Support Manager",
    bio: "Michael leads our after-sales service team, ensuring rapid response to technical issues and preventive maintenance schedules. His team's expertise keeps our clients' equipment running at peak performance.",
    expertise: [
      "Equipment troubleshooting & repair",
      "Preventive maintenance planning",
      "Spare parts management",
      "Technical support coordination"
    ],
    qualifications: [
      "B.Eng. Electronics Engineering",
      "Multiple manufacturer service certifications",
      "ITIL Service Management Certification",
      "12+ years medical equipment service"
    ],
    image: "/src/assets/1.jpg"
  },
  {
    id: 6,
    name: "Mrs. Grace Osei",
    title: "Training & Development Coordinator",
    bio: "Grace develops and delivers comprehensive training programs for healthcare professionals. Her hands-on approach ensures our clients' staff can confidently operate and maintain their new equipment.",
    expertise: [
      "Clinical equipment training",
      "User manual development",
      "Competency assessment",
      "Continuing education programs"
    ],
    qualifications: [
      "B.Sc. Nursing, Registered Nurse",
      "Certificate in Clinical Training & Education",
      "Certified Healthcare Simulation Educator",
      "9+ years clinical & training experience"
    ],
    image: "/src/assets/1.jpg"
  }
];
