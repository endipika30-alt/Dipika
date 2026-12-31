/** Dipika's clients. Home and the My Work page both read this list. A client without a website has no "site". */
export const clients: { name: string; icon: "plane" | "health" | "comb" | "car" | "book" | "star"; kind?: string; text?: string; site?: string }[] = [
  { name: "TravBull", icon: "plane", kind: "Travel", text: "A tour and travel company in Delhi for holidays in India and abroad.", site: "https://travbull.com/" },
  { name: "Cabelo Clinic", icon: "health", kind: "Healthcare", text: "A skin and hair transplant clinic in Jaipur.", site: "https://www.cabeloclinic.com/" },
  { name: "SAV Hair Solution", icon: "comb", kind: "Hair Solutions" },
  { name: "Detailing Fluid", icon: "car", kind: "Car Care", text: "Car detailing, ceramic coating, and paint protection film in Delhi NCR, Jaipur, and Amritsar.", site: "https://www.detailingfluid.com/" },
  { name: "G-SIL Educational Society", icon: "book", kind: "Non-Profit", text: "A society in Sonipat that helps children with free education and healthcare.", site: "https://gsiledusociety.com/" },
  { name: "Sanatan Path", icon: "star", site: "https://sanatanpath.com" },
];
