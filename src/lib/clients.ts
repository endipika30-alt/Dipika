/** Dipika's clients. Home and the My Work page both read this list. A client without a website has no "site". */
export const clients: { name: string; icon: "plane" | "health" | "comb" | "car" | "book" | "om" | "people" | "heart"; kind?: string; text?: string; site?: string }[] = [
  { name: "TravBull", icon: "plane", kind: "Travel", text: "A tour and travel company in Delhi for holidays in India and abroad.", site: "https://travbull.com/" },
  { name: "Cabelo Clinic", icon: "health", kind: "Healthcare", text: "A skin and hair transplant clinic in Jaipur.", site: "https://www.cabeloclinic.com/" },
  { name: "SAV Hair Solution", icon: "comb", kind: "Hair Transplant", text: "A business that provides hair transplant services." },
  { name: "Detailing Fluid", icon: "car", kind: "Car Care", text: "Car detailing, ceramic coating, and paint protection film in Delhi NCR, Jaipur, and Amritsar.", site: "https://www.detailingfluid.com/" },
  { name: "G-SIL Educational Society", icon: "book", kind: "Non-Profit", text: "A society in Sonipat that helps children with free education and healthcare.", site: "https://gsiledusociety.com/" },
  { name: "Sanatan Path", icon: "om", kind: "Spiritual", text: "Dedicated to the service of Sanatan Dharma.", site: "https://sanatanpath.com" },
  { name: "AIAIC", icon: "people", kind: "Influencers", text: "An organization that brings influencers and creators together to work for the good of society." },
  { name: "Neki Ki Raah NGO", icon: "heart", kind: "Social Work", text: "A non-governmental organization that works for social causes." },
];
