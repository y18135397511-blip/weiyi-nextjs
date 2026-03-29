"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function AvatarCustomizeBgPage() {
  const { showToast } = useToast();
  const [selected, setSelected] = useState(0);
  const bgs = [{name:"温馨客厅",color:"#f6dec9"},{name:"庭院花园",color:"#bcf0b9"},{name:"书房",color:"#8dadce"},{name:"厨房",color:"#fce4ce"},{name:"老宅门前",color:"#d1c5b6"},{name:"纯色背景",color:"#fff1e7"}];
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/avatar-customize" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">背景环境</h1></div><button onClick={() => showToast("背景已保存", "check")} className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: bgs[selected].color }}><div className="w-full h-full flex items-center justify-center"><div className="w-20 h-20 rounded-full bg-white/50 flex items-center justify-center"><span className="material-symbols-outlined text-[#735a30] text-3xl">person</span></div></div></div>
        <div className="grid grid-cols-3 gap-3">{bgs.map((b,i) => <button key={b.name} onClick={() => setSelected(i)} className={`rounded-xl p-3 text-center border-2 transition-all active:scale-95 ${selected===i ? "border-[#735a30] bg-[#fce4ce]" : "border-[#d1c5b6]/20 bg-white"}`}><div className="w-full aspect-square rounded-lg mb-2" style={{backgroundColor:b.color}}></div><p className="text-[10px] font-medium text-[#25190c]">{b.name}</p></button>)}</div>
      </main>
    </PhoneFrame>
  );
}
