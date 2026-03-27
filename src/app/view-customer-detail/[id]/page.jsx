"use client"

import { useState, useEffect } from "react";
import { getCustomerById } from "../../services/CustomerService";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, User, Calendar, Wallet, } from "lucide-react";

export default function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      const data = await getCustomerById(id);
      setCustomer(data);
    };
    fetchCustomer();
  }, [id]);

  if (!customer) return null;

  return (
    <div className="p-4 max-w-5xl mx-auto font-sans mt-20">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[360px] w-[750px]">
        <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center gap-4 p-10 w-full md:w-[38%]">
          <div className="w-28 h-28 hover:scale-110 transition-all rounded-full bg-slate-300 flex items-center justify-center shadow-inner">
            <User size={52} className="text-slate-500" strokeWidth={1.5} />
          </div>
          <div className="flex gap-1">
            <p className="text-xl font-extrabold text-slate-900 tracking-tight">
            {customer.firstName}
          </p>
          <p className="text-xl font-extrabold text-slate-900 tracking-tight">
            {customer.lastName}
          </p>
          </div>
        </div>
        <div className="flex flex-col justify-between p-8 md:p-10 gap-6 w-full md:w-[62%]">
          <Link
            href="/customers"
            className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase hover:text-orange-500 transition-colors w-fit"
          >
            <ArrowLeft size={11} />
            Back to Customer Table
          </Link>
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase">
                Full Name
              </span>
              <div className="flex items-center gap-2">
                <User size={14} className="text-amber-500" />
                <span className="text-base font-bold text-slate-900">
                  {customer.firstName}
                </span>
                 <span className="text-base font-bold text-slate-900">
                  {customer.lastName}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase ">
                Total Spent
              </span>
              <div className="flex items-center gap-2">
                <Wallet size={14} className="text-emerald-500" />
                <span className="text-2xl font-extrabold text-slate-900">
                  ${Number(customer.moneySpent ?? 0).toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase">
                Birthdate
              </span>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-amber-500" />
                <span className="text-base font-bold text-slate-900">
                  {customer.birthDate ?? "—"}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase">
                Account ID
              </span>
              <div className="bg-slate-100 rounded-lg px-3 py-2">
                <span className="text-[10px] font-mono text-slate-500 break-all leading-relaxed">
                  {customer.customerId ?? "—"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <button className="flex-[2] py-3.5 rounded-xl bg-slate-950 text-white text-[10px] font-bold hover:bg-orange-500 transition-all shadow-md flex items-center justify-center gap-2">
              Edit Profile
            </button>
            <button className="flex-1 py-3.5 px-6 rounded-xl bg-red-50 text-red-500 border border-red-100 text-[10px] font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2">
              Delete This User
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}