"use client";

import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  RedditIcon,
  Select,
  TwitterIcon,
  YoutubeIcon,
} from "@/shared/ui";
import { Button } from "@/shared/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AccountLink } from "./account-link";
import { CartLink } from "./cart-link";
import { FavoriteLink } from "./favorite-link";
import { SearchField } from "./search-field";

function HeaderActions() {
  return (
    <div className="flex items-center justify-between gap-5">
      <FavoriteLink />
      <CartLink />
      <AccountLink />
    </div>
  );
}

function HeaderSearch() {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-sm bg-[#D9D9D9] p-2">
      <Select label="All" options={["men", "kids", "women", "toys"]} />
      <div className="h-10 w-px bg-[#8B8B8B]" />
      <SearchField />
    </div>
  );
}

export default function Header() {
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateStickyHeader = () => {
      setIsStickyVisible(window.scrollY > 180);
    };

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  if (pathname === "/login" || pathname === "/createAcount") {
    return null;
  }

  return (
    <>
      <header className="px-5 py-5 md:px-[50px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" aria-label="Home">
            <span className="-rotate-3 bg-[#170F49] px-2 py-1 text-xl font-semibold text-white">
              black
            </span>
            <span className="text-xl font-semibold text-[#6F6C8F]">
              fraiday
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-[#6F6C8F]">up to</span>
            <span className="text-3xl font-semibold text-[#796DFF]">50%</span>
            <span className="text-2xl font-semibold text-[#6F6C8F]">OFF</span>
          </div>

          <Button variant="primary">Shop now</Button>
        </div>

        <hr className="my-3 border-t-2 text-[#D8D5FB]" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#8B8B8B]">
            Welcome to Clicon online eCommerce store.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-[#8B8B8B]">FOLLOW US:</p>
              <ul className="flex items-center gap-2">
                {[
                  [TwitterIcon, "Twitter"],
                  [FacebookIcon, "Facebook"],
                  [PinterestIcon, "Pinterest"],
                  [RedditIcon, "Reddit"],
                  [YoutubeIcon, "Youtube"],
                  [InstagramIcon, "Instagram"],
                ].map(([SocialIcon, name]) => (
                  <li key={name as string}>
                    <Link
                      href="https://www.facebook.com/"
                      aria-label={name as string}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#170F49] transition-colors duration-300 hover:text-[#796DFF]"
                    >
                      <SocialIcon className="h-5 w-5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-10 w-px bg-[#8B8B8B]" />
            <div className="flex gap-3">
              <Select label="LANG" options={["ENG", "AR"]} />
              <Select label="USD" options={["USD", "JD"]} />
            </div>
          </div>
        </div>

        <hr className="my-3 border-t-2 text-[#D8D5FB]" />

        <div className="grid items-center gap-5 md:grid-cols-6">
          <Image
            src="/logo.png"
            alt="logo"
            height={120}
            width={120}
            className="col-span-1"
          />
          <div className="md:col-span-3">
            <HeaderSearch />
          </div>
          <div className="md:col-span-2">
            <HeaderActions />
          </div>
        </div>
      </header>

      {isStickyVisible && (
        <div className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white px-5 py-3 shadow-md md:px-[50px]">
          <div className="mx-auto flex max-w-screen-2xl items-center gap-5">
            <Link href="/" aria-label="Home" className="hidden shrink-0 md:block">
              <Image src="/logo.png" alt="logo" height={72} width={72} />
            </Link>
            <div className="min-w-0 flex-1">
              <HeaderSearch />
            </div>
            <HeaderActions />
          </div>
        </div>
      )}
    </>
  );
}
