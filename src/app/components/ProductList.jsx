"use client";

import { useState } from "react";
import { Search, ArrowUpRight, Star, ShoppingBag } from "lucide-react";
import macbook from "../../../public/macbook.png";
import Image from "next/image";
import Link from "next/link";

export default function ProductList({ products }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products?.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          List of All Product
        </h1>
        <div className="relative w-72">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 bg-white text-sm transition-all shadow-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts?.map((product) => (
          <div
            key={product.productId}
            className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden flex flex-col h-full"
          >
            <div className="relative">
              <div className="bg-[#373737] rounded-t-[1.5rem] overflow-hidden  flex items-center justify-center relative">
                <Image
                  src={macbook}
                  alt=""
                  className="group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white rounded-full p-1.5 shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300">
                    <ShoppingBag size={24} className="text-slate-900" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm uppercase">
                    New
                  </span>
                  <div className="bg-white/90 backdrop-blur-sm flex items-center gap-1 px-2 py-1 rounded-full shadow-sm">
                    <Star
                      size={10}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="text-[10px] font-bold">4.9</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col flex-1 mt-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                    Flagship Series
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 line-clamp-1">
                    {product.name}
                  </h2>
                </div>
                <span className="text-xl font-bold text-slate-900">
                  ${product.price}
                </span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2 mb-6">
                {product.description || ""}
              </p>
              <Link href={`/view-product-detail/${product.productId}`}>
                <button className="mt-auto w-full bg-[#0f172a] text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors">
                  View Product
                  <ArrowUpRight size={18} />
                </button>
              </Link>
            </div>
          </div>
        ))}
        {(!filteredProducts || filteredProducts.length === 0) && (
          <div className="col-span-full flex justify-center items-center py-20">
            <p className="text-slate-500 font-medium">No product found</p>
          </div>
        )}
      </div>
    </>
  );
}
