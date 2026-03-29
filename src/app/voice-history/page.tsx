"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function VoiceHistoryPage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/voice-clone" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">声音模型历史</h1></div></header>
      <main className="px-5 py-6 space-y-4 pb-24 page-enter">
        <div className="bg-white rounded-2xl p-4 border border-[#d1c5b6]/15 shadow-sm">
          <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] flex items-center justify-center text-white"><span className="material-symbols-outlined text-[18px]">graphic_eq</span></div><div><p className="font-bold text-sm text-[#25190c]">声音模型 v3.0</p><p className="text-[10px] text-[#3b683d] font-medium">当前使用中</p></div></div><span className="px-2 py-1 bg-[#3b683d]/10 text-[#3b683d] text-[9px] font-bold rounded-full">98% 相似度</span></div>
          <div className="flex gap-2 text-[10px] text-[#4d463b]"><span className="px-2 py-1 bg-[#fff1e7] rounded-lg">15 分钟素材</span><span className="px-2 py-1 bg-[#fff1e7] rounded-lg">2024/01/15 训练</span></div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-[#d1c5b6]/15 shadow-sm opacity-60">
          <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2"><div className="w-10 h-10 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">graphic_eq</span></div><div><p className="font-bold text-sm text-[#25190c]">声音模型 v2.0</p><p className="text-[10px] text-[#7f7669]">已归档</p></div></div><span className="px-2 py-1 bg-[#f6dec9] text-[#735a30] text-[9px] font-bold rounded-full">91% 相似度</span></div>
          <div className="flex gap-2 text-[10px] text-[#4d463b]"><span className="px-2 py-1 bg-[#fff1e7] rounded-lg">8 分钟素材</span><span className="px-2 py-1 bg-[#fff1e7] rounded-lg">2023/11/20 训练</span></div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-[#d1c5b6]/15 shadow-sm opacity-40">
          <div className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-10 h-10 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">graphic_eq</span></div><div><p className="font-bold text-sm text-[#25190c]">声音模型 v1.0</p><p className="text-[10px] text-[#7f7669]">已归档</p></div></div><span className="px-2 py-1 bg-[#f6dec9] text-[#735a30] text-[9px] font-bold rounded-full">78% 相似度</span></div>
        </div>
      </main>
    </PhoneFrame>
  );
}
