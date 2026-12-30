
import { HomePage } from "@/_pages";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Home Store',
  description: 'Welcome to Home Store. Browse our latest products, exclusive deals, and enjoy a seamless online shopping experience.',
  keywords: ['online store', 'ecommerce', 'shopping', 'products', 'Home Store'],
  openGraph: {
    title: 'Home Store | Online Shopping',
    description: 'Browse our products and enjoy shopping at Home Store!',
    type: 'website',
  },
}; 
export default function Page() {
 return <HomePage />;
}