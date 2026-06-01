export interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

export interface Property {
  id: string;
  title: string;
  type: string; // آپارتمان، ویلا، سوله
  location: string;
  price: string;
  rent?: string; // برای املاک اجاره‌ای
  image: string;
  features: string[];
}
