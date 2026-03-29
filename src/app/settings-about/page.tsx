"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsAboutPage() {
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col">
      <header className="app-header glass flex items-center justify-between px-4 py-3 shrink-0 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link></div></header>
      <main className="flex-1 overflow-y-auto px-4 py-8 flex flex-col items-center page-enter">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#735a30] to-[#c4a574] flex items-center justify-center shadow-lg shadow-[#735a30]/20 mb-4 mt-8"><span className="material-symbols-outlined text-white text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span></div>
        <h1 className="serif-title font-bold text-[#25190c] text-2xl tracking-tight mb-1">微忆</h1>
        <p className="text-xs text-[#7f7669] mb-12">v 1.2.0 (Build 305)</p>
        <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#d1c5b6]/20 shadow-sm text-sm">
          {[{label:"版本更新"},{label:"用户服务协议"},{label:"隐私政策"}].map((i,idx,arr) => <a key={i.label} href="#" className={`flex items-center justify-between p-4 active:bg-[#fff8f4] transition-colors ${idx < arr.length - 1 ? "border-b border-[#d1c5b6]/20" : ""}`}><span className="text-[#25190c] font-medium">{i.label}</span><span className="material-symbols-outlined text-[#d1c5b6] text-[20px]">chevron_right</span></a>)}
        </div>
        <div className="mt-auto mb-6 text-center"><p className="text-[10px] text-[#7f7669]">微忆科技版权所有 © 2026</p><p className="text-[9px] text-[#d1c5b6] mt-1">留存温度，跨越时光</p></div>
      </main>
    </PhoneFrame>
  );
}
