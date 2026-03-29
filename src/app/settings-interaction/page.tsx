"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";
import { useState } from "react";

export default function SettingsInteractionPage() {
  const [mode, setMode] = useState<"active"|"passive">("active");
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">交互设置</h1></div></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="space-y-3"><h3 className="serif-title text-sm font-bold text-[#25190c]">对话模式</h3>
          <button onClick={() => setMode("active")} className={`w-full p-4 rounded-xl border-2 transition-all text-left ${mode === "active" ? "border-[#735a30] bg-[#fce4ce]" : "border-[#d1c5b6]/20 bg-white"}`}><div className="flex items-center gap-3 mb-2"><span className="material-symbols-outlined text-[#735a30]">psychology</span><span className="font-bold text-sm text-[#25190c]">主动引导模式</span></div><p className="text-[11px] text-[#4d463b] leading-relaxed">数字人会主动提出问题和话题，引导深入交流。适合想要被引导回忆的场景。</p></button>
          <button onClick={() => setMode("passive")} className={`w-full p-4 rounded-xl border-2 transition-all text-left ${mode === "passive" ? "border-[#735a30] bg-[#fce4ce]" : "border-[#d1c5b6]/20 bg-white"}`}><div className="flex items-center gap-3 mb-2"><span className="material-symbols-outlined text-[#735a30]">hearing</span><span className="font-bold text-sm text-[#25190c]">被动倾听模式</span></div><p className="text-[11px] text-[#4d463b] leading-relaxed">数字人主要倾听回应，不会主动发起话题。适合自由讲述的场景。</p></button>
        </div>
        <div className="space-y-3"><h3 className="serif-title text-sm font-bold text-[#25190c]">语言风格</h3>
          <div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10">
            {[{title:"方言支持",desc:"识别并使用方言交流"},{title:"语速调节",desc:"当前：标准速度"},{title:"情感表达强度",desc:"当前：自然"}].map(i => <div key={i.title} className="flex items-center justify-between p-4 cursor-pointer hover:bg-[#fff1e7] transition-colors"><div><p className="text-sm font-semibold text-[#25190c]">{i.title}</p><p className="text-[10px] text-[#4d463b]/60">{i.desc}</p></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></div>)}
          </div>
        </div>
      </main>
    </PhoneFrame>
  );
}
