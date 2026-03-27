"use client";

import { useState } from "react";
import { Bell, ShoppingCart, ChevronDown, User, CreditCard, Settings } from "lucide-react";
import { SidebarTrigger } from "./ui/sidebar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex w-full items-center justify-between px-6 py-4 bg-white border-b border-slate-100 sticky top-0 z-1000">

      <SidebarTrigger />
      <div className="flex items-center gap-5">
        <button className="relative text-slate-600 hover:text-slate-900 transition-colors">
          <Bell size={22} />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 rounded-full" />
        </button>
        <button className="relative text-slate-600 hover:text-slate-900 transition-colors">
          <ShoppingCart size={22} />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>
        <div className="w-px h-8 bg-slate-200" />
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 hover:bg-slate-50 px-2 py-1.5 rounded-xl transition-colors"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/8792/8792047.png"
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800 leading-tight">Admin User</p>
              <p className="text-[11px] text-slate-400 font-medium">KSHRD</p>
            </div>
            <ChevronDown
              size={14}
              className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isOpen && (
            <div className="absolute right-0 mt-3 w-60 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <p className="text-sm font-bold text-slate-800">Admin User</p>
                <p className="text-xs text-slate-400 mt-0.5">admin@hrdshop.com</p>
              </div>
              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
                  <User size={17} className="text-slate-400" />
                  My Profile
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
                  <CreditCard size={17} className="text-slate-400" />
                  Billing
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
                  <Settings size={17} className="text-slate-400" />
                  Settings
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}