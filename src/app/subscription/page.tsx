"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SubscriptionPage() {
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col">
      <header className="app-header glass flex items-center justify-between px-4 py-3 shrink-0 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/profile" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">微忆会员中心</h1></div></header>
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6 pb-24 page-enter">
        <section className="bg-gradient-to-br from-[#332b21] via-[#4d463b] to-[#25190c] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-4 right-4 text-[#c4a574] opacity-80"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span></div>
          <div className="absolute bottom-10 -left-6 w-32 h-32 bg-[#c4a574]/20 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center text-center space-y-4 pt-2">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c4a574] to-[#fce4ce] flex items-center justify-center shadow-lg border-2 border-white/20"><span className="material-symbols-outlined text-[#735a30] text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span></div>
            <div><h2 className="serif-title text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#fce4ce] to-[#c4a574]">传承永续 · 黄金版</h2><p className="text-white/60 text-xs font-medium tracking-widest uppercase mt-1">LIFETIME MEMORY PASS</p></div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full inline-block mt-2"><p className="text-[11px] text-white/90">您的会员身份将于 <span className="font-bold text-[#fce4ce]">2025年12月31日</span> 到期</p></div>
          </div>
        </section>
        <section><h3 className="px-2 mb-3 serif-title text-[#25190c] text-sm font-bold flex items-center gap-1.5"><span className="material-symbols-outlined text-[#c4a574] text-[18px]">verified</span> 尊享权益</h3>
          <div className="bg-white rounded-[20px] p-5 border border-[#d1c5b6]/20 shadow-sm space-y-5">
            {[{icon:"cloud_done",title:"无限回忆云存储",desc:"照片、视频、声音文件终身加密存储，永不丢失。"},{icon:"smart_toy",title:"4K 超写实数字人模型",desc:"解锁最高画质脸部建模与毫秒级口型同步引擎。"},{icon:"support_agent",title:"优先推理集群调度",desc:"高峰期对话无需排队，享受零延迟的情感互动体验。"}].map(p => <div key={p.title} className="flex gap-3"><div className="w-10 h-10 rounded-full bg-[#fce4ce] flex items-center justify-center shrink-0 shadow-inner text-[#735a30]"><span className="material-symbols-outlined text-[20px]">{p.icon}</span></div><div><h4 className="font-bold text-[#25190c] text-sm">{p.title}</h4><p className="text-[10px] text-[#7f7669] mt-0.5">{p.desc}</p></div></div>)}
          </div>
        </section>
        <button className="w-full bg-gradient-to-r from-[#735a30] to-[#a38045] text-white py-4 rounded-[16px] font-bold text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"><span>续费黄金会员</span><span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider ml-1">¥299/年</span></button>
      </main>
    </PhoneFrame>
  );
}
