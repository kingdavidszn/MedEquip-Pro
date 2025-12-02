export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  features: string[];
}

export const productCategories = [
  "All",
  "Diagnostic Equipment",
  "Patient Monitoring",
  "Medical Imaging",
  "PPE",
  "Hospital Furniture",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Digital Blood Pressure Monitor",
    category: "Diagnostic Equipment",
    description: "Professional-grade digital BP monitor with advanced accuracy and memory storage.",
    image: "/src/assets/Blood Pressure Monitor.jpg",
    features: ["Automatic inflation", "Irregular heartbeat detection", "Memory for 2 users", "WHO indicator"],
  },
  {
    id: 2,
    name: "Patient Vital Signs Monitor",
    category: "Patient Monitoring",
    description: "Multi-parameter monitor tracking ECG, SpO2, NIBP, temperature, and respiration.",
    image: "/src/assets/Patient Vital Signs Monitor.jpg",
    features: ["12.1-inch display", "Real-time waveforms", "Alarm system", "Data export capability"],
  },
  {
    id: 3,
    name: "Portable Ultrasound System",
    category: "Medical Imaging",
    description: "High-resolution portable ultrasound with multiple probe options for various applications.",
    image: "/src/assets/Portable Ultrasound System.jpg",
    features: ["Color Doppler", "Multiple probes", "Built-in battery", "DICOM compatible"],
  },
  {
    id: 4,
    name: "N95 Respirator Masks",
    category: "PPE",
    description: "NIOSH-certified N95 respirator masks providing superior protection.",
    image: "/src/assets/N95 Respirator Masks.jpg",
    features: ["95% filtration", "Adjustable nose clip", "Comfortable fit", "Box of 20"],
  },
  {
    id: 5,
    name: "Hospital Bed Electric",
    category: "Hospital Furniture",
    description: "Fully electric hospital bed with adjustable positions and side rails.",
    image: "/src/assets/Hospital Bed Electric.jpg",
    features: ["3-function electric", "Lockable wheels", "Side rails", "Mattress included"],
  },
  {
    id: 6,
    name: "Pulse Oximeter",
    category: "Diagnostic Equipment",
    description: "Fingertip pulse oximeter for quick SpO2 and pulse rate measurements.",
    image: "/src/assets/Pulse Oximeter.jpg",
    features: ["OLED display", "Low battery indicator", "Auto power-off", "Portable design"],
  },
  {
    id: 7,
    name: "ECG Machine 12-Lead",
    category: "Diagnostic Equipment",
    description: "12-lead ECG machine with automatic interpretation and thermal printer.",
    image: "/src/assets/ECG Machine 12-Lead.jpg",
    features: ["12-lead ECG", "Auto interpretation", "Thermal printer", "USB connectivity"],
  },
  {
    id: 8,
    name: "Surgical Face Masks",
    category: "PPE",
    description: "3-ply surgical masks with fluid resistance and bacterial filtration.",
    image: "/src/assets/Surgical Face Masks.jpg",
    features: ["3-ply protection", "Fluid resistant", "Ear loops", "Box of 50"],
  },
  {
    id: 9,
    name: "Examination Light LED",
    category: "Hospital Furniture",
    description: "LED examination light with adjustable intensity and flexible arm.",
    image: "/src/assets/Examination Light LED.jpg",
    features: ["LED technology", "Adjustable intensity", "Flexible arm", "Low heat emission"],
  },
];
