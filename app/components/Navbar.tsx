"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEmailSignup } from "@/app/components/EmailSignupProvider";

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;
  const { openSignup, isSignupEnabled } = useEmailSignup();

  return (
    // Increased height from h-20 to h-24 to fit the bigger logo
    <nav className="bg-slate-900 text-white shadow-[0_6px_0_#0f172a] sticky top-0 z-50 h-24 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          
          {/* 1. BIG LOGO */}
           <Link href="/" className="flex items-center gap-3 group">
             <div className="relative h-12 w-12 rounded-sm overflow-hidden border border-slate-600 hidden md:block">
               <Image src="/icon.jpg" alt="Penn Rock logo" fill className="object-cover" sizes="48px" priority />
             </div>

             <div className="flex flex-col">
               {/* Changed text-xl -> text-3xl (Big & Bold) */}
               <span className="font-black text-xl sm:text-2xl md:text-3xl uppercase tracking-tight leading-none whitespace-nowrap group-hover:text-gray-300 transition-colors">
                 Penn Rock
               </span>
               {/* Changed text-[10px] -> text-xs/sm (Readable) */}
               <span className="text-[10px] sm:text-xs md:text-sm text-gray-400 uppercase tracking-[0.3em] font-medium mt-1">
                 Industries
               </span>
             </div>
          </Link>

          {/* 2. NAVIGATION LINKS */}
          <div className="flex items-center gap-2 sm:gap-6 md:gap-10 text-[10.5px] sm:text-sm md:text-base font-bold uppercase tracking-normal sm:tracking-wide whitespace-nowrap">
            <Link 
              href="/" 
              className={`hover:text-white transition-colors ${isActive('/') ? 'text-white' : 'text-gray-300'}`}
            >
              Inventory
            </Link>
            
            <Link 
              href="/sell" 
              className={`hover:text-white transition-colors ${isActive('/sell') ? 'text-white' : 'text-gray-300'}`}
            >
              Sell<span className="hidden sm:inline"> With Us</span>
            </Link>

            <Link 
              href="/inspections" 
              className={`hover:text-white transition-colors ${isActive('/inspections') ? 'text-white' : 'text-gray-300'}`}
            >
              Inspections
            </Link>

            <Link 
              href="/about" 
              className={`hover:text-white transition-colors ${isActive('/about') ? 'text-white' : 'text-gray-300'}`}
            >
              About
            </Link>

            {/* Cart is disabled during the consignment pivot. On phones the signup lives in the footer, since the bar has no room. */}
            {isSignupEnabled && (
              <button
                type="button"
                onClick={openSignup}
                className="hidden md:inline-block rounded-none border-2 border-slate-900 bg-orange-500 px-3 py-1 text-white font-bold uppercase tracking-widest text-xs transition-colors hover:bg-orange-600"
              >
                Join List
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}