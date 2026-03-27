"use client"; 
import React, { useState } from 'react';
import { Search, Calendar, Eye } from "lucide-react";
import Link from "next/link";

export default function CustomerList({ customers }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers?.filter((customer) => {
    const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
    const searchLower = searchQuery.toLowerCase();
    
    return (
      fullName.includes(searchLower) || 
      customer.customerId.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="p-2 min-h-screen font-sans">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">List of All Customer</h1>
        </div>
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 bg-white text-sm transition-all shadow-xs"
          />
        </div>
      </div>
      
      <div className="bg-white rounded-[1.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-8 py-5 text-[11px] font-extrabold text-slate-900 uppercase">Customer Name</th>
              <th className="px-8 py-5 text-[11px] font-extrabold text-slate-900 uppercase">Birthdate</th>
              <th className="px-8 py-5 text-[11px] font-extrabold text-slate-900 uppercase text-center">Amount Spent</th>
              <th className="px-8 py-5 text-[11px] font-extrabold text-slate-900 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredCustomers?.map((customer) => (
              <tr key={customer.customerId} className="hover:bg-slate-50/30 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col">
                     <div className="flex gap-1">
                       <span className="font-bold text-slate-900 text-sm">{customer.firstName}</span>
                       <span className="font-bold text-slate-900 text-sm">{customer.lastName}</span>
                     </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                        ID: {customer.customerId.substring(0, 12)}...
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-sm font-medium">
                        {customer.birthDate ? new Date(customer.birthDate).toLocaleDateString() : "N/A"}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-center">
                  <span className="inline-flex items-center justify-center px-4 py-1 rounded-lg bg-emerald-50 text-emerald-600 font-bold text-lg border border-emerald-100/50">
                    ${customer.moneySpent || 0}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <Link href={`/view-customer-detail/${customer.customerId}`}>
                    <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-xs">
                      <Eye size={16} />
                      View Profile
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!filteredCustomers || filteredCustomers.length === 0) && (
            <div className="p-20 text-center flex flex-col items-center gap-2">
                <p className="text-slate-500 font-medium">No customers found</p>
            </div>
        )}
      </div>
    </div>
  );
}