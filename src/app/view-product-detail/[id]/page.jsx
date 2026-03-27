"use client"

import { useState, useEffect } from "react";
import { getProductById } from "../../services/ProductService";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, Plus, Minus, ShoppingCart, Loader2, Heart, Share2 } from "lucide-react";
import macbook from "../../../../public/macbook.png";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return null;

  return (
    <div className="p-4 max-w-5xl mx-auto font-sans mt-10">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        <div className="relative bg-slate-50 flex items-center justify-center p-8 w-full md:w-[50%]">
          <div className="absolute top-5 left-5 flex flex-col gap-1.5 z-10">
            <span className="bg-slate-900 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              New Arrival
            </span>
            <span className="bg-green-100 text-green-600 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Free Shipping
            </span>
          </div>

          <div className="absolute top-5 right-5 flex flex-col gap-3 z-10">
            <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-blue-50 transition-colors">
              <Heart size={14} className="text-slate-500" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-blue-50 transition-colors">
              <Share2 size={14} className="text-slate-500" />
            </button>
          </div>

          <div className="w-full max-w-[260px] aspect-square flex items-center justify-center">
            <Image
              src={macbook}
              alt={product.name}
              className="object-contain w-full h-full transform hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12 gap-5 w-full md:w-[50%]">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase hover:text-orange-500 transition-colors w-fit"
          >
            <ArrowLeft size={12} />
            Back to Product
          </Link>

          <div>
            <p className="text-[11px] font-extrabold text-orange-500 uppercase tracking-widest mb-1">
              Premium Experience
            </p>
            <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              {product.name}
            </h1>
          </div>

          <div className="flex items-end gap-3">
            <span className="text-3xl font-extrabold text-slate-950">
              ${Number(product.price).toLocaleString()}
            </span>
            <div className="flex flex-col mb-1">
              <span className="text-xs font-semibold text-slate-400 line-through">
                ${(product.price * 1.2).toFixed(0)}
              </span>
              <span className="text-[9px] font-extrabold text-emerald-600 uppercase">
                Save 20% today
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-orange-200 pl-4 max-w-md">
            {product.description || ""}
          </p>

          <div className="pt-2">
            <p className="text-[9px] font-extrabold text-slate-400 uppercase mb-3 tracking-widest">
              Select Quantity
            </p>
            <div className="inline-flex items-center gap-4 px-4 py-2 rounded-lg bg-slate-100 border border-slate-200">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-slate-400 hover:text-orange-500 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="text-lg font-bold text-slate-950 min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-slate-400 hover:text-orange-500 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button className="flex-[2] py-3.5 rounded-xl bg-slate-950 text-white text-xs font-bold hover:bg-orange-500 transition-all shadow-md flex items-center justify-center gap-2">
              <ShoppingCart size={16} />
              Add to Cart
            </button>
            <button className="flex-1 py-3.5 px-6 rounded-xl bg-white text-slate-950 border border-slate-200 text-xs font-bold hover:bg-slate-100 transition-all">
              Buy Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}