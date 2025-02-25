"use client";
import React from "react";
import { Button } from "./ui/button";
import { useState } from "react";
import { User, Search } from "lucide-react";
import { redirect } from "next/navigation";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import SearchInput from "./SearchInput";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full h-16 bg-black">
      <div className="max-w-6xl mx-auto flex justify-between items-center h-full px-4">
        <div className="flex items-center">
          <Link href="/">
            <h1 className="text-white text-xl md:text-2xl text-nowrap font-bold ml-3">
              The Book Club
            </h1>
          </Link>
        </div>
        <div className="flex items-center flex-shrink">
          <SearchInput dark={true} />
          <div className="flex items-center justify-center">
            <div className="ml-3">
              <SignedOut>
                <SignInButton>
                  <Button>Sign In</Button>
                </SignInButton>
              </SignedOut>
            </div>

            <div className="ml-3 pt-1">
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
