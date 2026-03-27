"use client"

import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto">
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="flex flex-col items-center text-center gap-6 max-w-xl">

        <div className="relative flex items-center justify-center select-none">
          <span className="text-[160px] md:text-[200px] font-extrabold text-slate-100 leading-none pointer-events-none">
            404
          </span>
          <h1 className="absolute text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
            Oops! Page not found.
          </h1>
        </div>

        <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-md">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable. Don&apos;t worry, our products
          are still here!
        </p>

        <div className="flex items-center gap-4 mt-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 text-white text-sm font-bold hover:bg-orange-600 transition-all shadow-md shadow-orange-200"
          >
            <Home size={15} />
            Back to Homepage
          </Link>
          <Link
            href="/products"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 border border-slate-200 text-sm font-bold hover:bg-slate-50 transition-all"
          >
            <Search size={15} />
            Browse Products
          </Link>
        </div>
        <p className="text-xs text-slate-400">
          Need help?{" "}
          <Link href="#" className="text-orange-500 font-semibold hover:underline">
            Contact Support
          </Link>
        </p>

      </div>
    </div>
    </div>
  );
}