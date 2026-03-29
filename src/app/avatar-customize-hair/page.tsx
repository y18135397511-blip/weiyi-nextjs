"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function AvatarCustomizeHairPage() {
  const { showToast } = useToast();
  const [selected, setSelected] = useState(0);
  const hairs = ["自然卷发","齐耳短发","盘发","花白长发","戴帽子","头巾"];
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/avatar-customize" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">发型调整</h1></div><button onClick={() => showToast("发型已保存", "check")} className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-[#fce4ce] shadow-xl"><img className="w-full h-full object-cover" alt="数字人" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" /></div>
        <div className="space-y-3"><h3 className="serif-title text-sm font-bold text-[#25190c]">选择发型</h3>
          <div className="grid grid-cols-2 gap-3">{hairs.map((h,i) => <button key={h} onClick={() => setSelected(i)} className={`rounded-xl p-4 text-center border-2 transition-all active:scale-95 ${selected===i ? "border-[#735a30] bg-[#fce4ce]" : "border-[#d1c5b6]/20 bg-white"}`}><div className="w-12 h-12 mx-auto rounded-full bg-[#f6dec9] flex items-center justify-center mb-2 text-[#735a30]"><span className="material-symbols-outlined text-[20px]">face</span></div><p className="text-xs font-medium text-[#25190c]">{h}</p></button>)}</div>
        </div>
      </main>
    </PhoneFrame>
  );
}
