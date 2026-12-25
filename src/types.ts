export type AppView =
  | 'home'
  | 'gallery'
  | 'custom'
  | 'delivery'
  | 'review'
  | 'success';

export type WeightOption = 0.5 | 1 | 1.5 | 2;

export type CakeShape = 'Round' | 'Square' | 'Heart' | 'Custom Shape';

export type CakeCategory =
  | 'All'
  | 'Chocolate'
  | 'Classic'
  | 'Fruit & Floral'
  | 'Luxe & Specialty';

export interface Cake {
  id: string;
  name: string;
  pricePerKg: number;
  img: string;
  thumbnails: string[];
  shortDesc: string;
  detailDesc: string;
  category: Exclude<CakeCategory, 'All'>;
}

export interface DeliveryDetails {
  customerName: string;
  phoneNumber: string;
  deliveryDate: string;
  deliveryWindow: string;
  deliveryAddress: string;
  specialInstructions: string;
}

export interface CustomCakeRequest {
  customerName: string;
  phoneNumber: string;
  flavourId: string;
  flavourName: string;
  pricePerKg: number;
  weight: WeightOption;
  shape: CakeShape;
  designDescription: string;
  requiredDate: string;
  deliveryWindow: string;
  specialMessage: string;
  referenceImageName: string | null;
  referenceImageDataUrl: string | null;
}

export type OrderDraft =
  | {
      kind: 'signature';
      cake: Cake;
      weight: WeightOption;
      delivery: DeliveryDetails;
    }
  | {
      kind: 'custom';
      request: CustomCakeRequest;
    };

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}
