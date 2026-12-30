import { apiInstance } from "./baseApi";

export type Product = {
  ID: number;
  CATEGORY_ID: number;
  NAME: string;
  DESCRIPTION: string | null;
  PRICE: number;
  STOCK: number;
  IMAGE_URL: string | null;
  AVG_RATING: number;
  RATINGS_COUNT: number;
  CREATED_AT: Date | string;
};




export const getAllProduct = async (): Promise<Product[]> => {
  const res = await apiInstance.get<{ products: Product[] }>("/product");
  return res.data.products;
};
