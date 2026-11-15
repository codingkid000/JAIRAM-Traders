export interface Product {
  id: string;
  name: string;
  description: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}

export interface ContactSubmission {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}
