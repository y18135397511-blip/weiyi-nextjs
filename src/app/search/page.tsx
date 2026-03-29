"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function SearchPage() {
  const { showToast } = useToast();
  const [showChips, setShowChips] = useState(true);
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col">
      <header className="app-header glass flex items-center gap-3 px-4 py-3 shrink-0 sticky top-0 z-50">
        <Link href="/" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm shrink-0 active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <div className="flex-1 relative"><span className="material-symbols-outlined rounded text-[#c4a574] absolute left-3 top-1/2 -translate-y-1/2 text-[18px]">search</span><input type="text" placeholder="搜索故事、回忆或家人..." className="w-full bg-white border border-[#d1c5b6]/30 text-sm text-[#25190c] py-2 pl-9 pr-4 rounded-full focus:outline-none focus:ring-1 focus:ring-[#735a30] focus:border-[#735a30] placeholder-[#7f7669]/60 shadow-inner" /></div>
        <button onClick={() => showToast("正在搜索全库...", "search")} className="shrink-0 text-[#735a30] text-sm font-semibold active:scale-95 transition-transform">搜索</button>
      </header>
      <main className="flex-1 overflow-y-auto px-5 py-2 space-y-6 pb-28">
        <section className="space-y-3">
          <div className="flex items-center justify-between"><h3 className="serif-title font-semibold text-[#4d463b] text-sm">最近搜索</h3><button onClick={() => { setShowChips(false); showToast("历史记录已清除", "delete_sweep"); }} className="text-[#c4a574] hover:text-[#735a30] active:scale-95 transition-transform"><span className="material-symbols-outlined text-[16px]">delete_sweep</span></button></div>
          {showChips && <div className="flex flex-wrap gap-2">{["奶奶的水饺","1972年","老照片"].map(c => <span key={c} className="px-3 py-1.5 bg-white border border-[#d1c5b6]/20 rounded-full text-xs text-[#4d463b] hover:border-[#735a30]/30 transition-colors cursor-pointer">{c}</span>)}</div>}
        </section>
        <div className="h-px bg-[#d1c5b6]/20"></div>
        <section className="space-y-4">
          <div className="flex items-center gap-1.5 text-[#25190c]"><span className="material-symbols-outlined text-[18px] text-[#ba1a1a]">local_fire_department</span><h3 className="serif-title font-bold text-base">大家都在搜</h3></div>
          <ul className="space-y-4">
            {[{n:1,text:"第一份工作",tag:"故事推荐",c:"#ba1a1a"},{n:2,text:"参军回忆",c:"#c4a574"},{n:3,text:"爷爷的怀表",c:"#d1c5b6"},{n:4,text:"年夜饭的记忆",c:"#d1c5b6"}].map(i => <li key={i.n} className="flex items-center gap-3 cursor-pointer group"><span className="font-bold italic text-base" style={{color:i.c}}>{i.n}</span><span className="flex-1 text-sm text-[#25190c] font-medium group-hover:text-[#735a30] transition-colors">{i.text}</span>{i.tag && <span className="text-[10px] text-[#7f7669] bg-[#fff1e7] px-2 py-0.5 rounded-full">{i.tag}</span>}</li>)}
          </ul>
        </section>
      </main>
    </PhoneFrame>
  );
}
