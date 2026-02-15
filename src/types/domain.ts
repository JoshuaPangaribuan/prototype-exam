export type ImageProvider = "pexels" | "pixabay";

export type ImageAsset = {
  provider: ImageProvider;
  sourceUrl: string;
  licenseUrl: string;
  attribution: string;
  alt: string;
};

export type ProductCategoryId = "Velg" | "Cat" | "Sparepart" | "Aksesoris";

export type Product = {
  id: number;
  name: string;
  price: number;
  category: ProductCategoryId;
  rating: number;
  reviewCount: number;
  emoji: string;
  isCompatible: boolean;
  badge: string;
  colors: string[];
  image: ImageAsset;
};

export type PersonaType = "Enthusiast" | "Practical" | "Beginner" | "Workshop" | "Creator";

export type Persona = {
  id: string;
  name: string;
  car: string;
  type: PersonaType;
  icon: string;
};

export type Category = {
  id: "all" | ProductCategoryId;
  label: string;
  icon: string;
};

export type CartItem = {
  productId: Product["id"];
  quantity: number;
  selectedColor?: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};
