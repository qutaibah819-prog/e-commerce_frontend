"use client";

import { Avatar } from "@mui/material";
import { User2 } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/shared/store/user-store";

export function AccountLink() {
  const user = useUserStore((state) => state.user);
  
  return (
    (user?
      <Link href={'/profile'}>
      <Avatar >
        {user.username[0]}
      </Avatar>

      </Link>
      :
      <Link
      href="/createAcount"
      aria-label="Log in or create an account"
      className="relative flex gap-2 hover:text-blue-600"
    >
      <User2 className="h-10 w-10" aria-hidden="true" />
      <span>
        <span className="block text-sm">login/sign up</span>
        <span className="block text-sm font-bold">Account</span>
      </span>
    </Link>
    )
    
  );
}
