"use client";

import { getAllProduct } from "@/shared/api/product";
import { Product } from "@/shared/api/product";
import { Search } from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

export function SearchField() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let isActive = true;

    getAllProduct()
      .then((items) => {
        if (isActive) {
          setProducts(items);
        }
      })
      .catch(() => {
        if (isActive) {
          setIsError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const matchingProducts = products
    ?.filter((product) =>
      product.NAME.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    )
    .slice(0, 5);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsOpen(true);
  };

  return (
    <div className="relative min-w-0 flex-1">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 rounded-sm bg-[#D9D9D9] p-2"
      >
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          aria-label="Search products"
          placeholder="search product"
          className="h-10 w-full bg-transparent outline-none"
        />
        <button type="submit" aria-label="Search" className="shrink-0">
          <Search aria-hidden="true" />
        </button>
      </form>

      {isOpen && query.trim() && (
        <div className="absolute left-0 right-0 top-full z-[60] mt-1 rounded-lg bg-white p-2 shadow-lg">
          {isLoading && <p className="p-2 text-sm text-gray-500">Searching...</p>}
          {isError && (
            <p className="p-2 text-sm text-red-600">
              Unable to load search results.
            </p>
          )}
          {!isLoading && !isError && matchingProducts?.length === 0 && (
            <p className="p-2 text-sm text-gray-500">No products found.</p>
          )}
          {!isLoading && !isError && matchingProducts?.map((product) => (
            <Link
              key={product.ID}
              href={`/#product-${product.ID}`}
              onClick={() => setIsOpen(false)}
              className="block rounded-md p-2 text-sm text-gray-800 hover:bg-gray-100"
            >
              <span>{product.NAME}</span>
              <span className="ml-2 text-gray-500">${product.PRICE}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-full p-2 text-left text-xs text-gray-500"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
