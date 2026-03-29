"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";
import { useState } from "react";

export default function AvatarPage() {
  const { showToast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-2"><Link href="/profile" className="text-[#735a30]"><span className="material-symbols-outlined">arrow_back</span></Link><h1 className="serif-title font-bold text-[#735a30] text-base">数字人中心</h1></div>
        <Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link>
      </header>
      <main className="px-4 space-y-5 pb-24 page-enter">
        <section className="relative">
          <div className="aspect-[3/4] w-full rounded-3xl overflow-hidden bg-[#f6dec9] relative">
            <img alt="数字人奶奶" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#25190c]/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-5 right-5 text-white">
              <p className="text-[9px] tracking-widest opacity-80 mb-1">CURRENT AVATAR</p>
              <h2 className="text-xl serif-title font-bold">数字人 - 慈祥笑容的奶奶映像</h2>
              <div className="mt-3 flex gap-2"><span className="px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] border border-white/10">超写实 4K</span><span className="px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] border border-white/10">活跃状态</span></div>
            </div>
          </div>
          <Link href="/video-grandma" className="absolute -bottom-3 right-5 bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 active:scale-95 transition-transform"><span className="material-symbols-outlined text-[18px]">videocam</span><span className="font-semibold text-xs">启动预览</span></Link>
        </section>
        <section className="bg-[#fff1e7] rounded-2xl p-5 space-y-4 mt-4">
          <div className="flex justify-between items-start">
            <div><h3 className="serif-title text-base font-semibold text-[#735a30]">声音克隆中心</h3><p className="text-[#4d463b]/70 text-xs mt-0.5">基于 15 分钟原始音频训练</p></div>
            <div className="bg-[#3b683d]/10 px-3 py-1.5 rounded-lg text-[#3b683d] flex items-center gap-1"><span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span><span className="text-xs font-bold">相似度 98%</span></div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3 border border-[#d1c5b6]/10">
            <button onClick={() => setIsPlaying(!isPlaying)} className="w-11 h-11 rounded-full bg-[#735a30] flex items-center justify-center text-white active:scale-90 transition-transform"><span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{isPlaying ? "stop" : "play_arrow"}</span></button>
            <div className="flex-1 space-y-1.5">
              <div className={`flex items-end gap-[2px] h-6 overflow-hidden pb-0.5 ${isPlaying ? "is-playing" : ""}`}>
                {[20,40,100,60,100,30,80,100,50,100,40,100,60].map((o,i) => <div key={i} className={`w-1 bg-[#735a30] rounded-full wave-anim`} style={{height:`${(i%3+1)*8}px`,opacity:o/100}}></div>)}
              </div>
              <p className="text-[9px] text-[#4d463b]/50 font-medium tracking-wider">SAMPLE_RECORDING_01.WAV</p>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-2 gap-3">
          <Link href="/avatar-customize" className="col-span-2 bg-[#f6dec9] rounded-2xl p-5 flex justify-between items-center cursor-pointer hover:bg-[#fce4ce] transition-colors block">
            <div><h4 className="serif-title font-semibold text-sm text-[#25190c]">数字人定制</h4><p className="text-[10px] text-[#4d463b]/60">调整面部细节、服装与环境</p></div>
            <div className="w-10 h-10 rounded-full bg-[#c4a574]/30 flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">auto_fix_high</span></div>
          </Link>
          <Link href="/voice-clone" className="bg-[#fff1e7] rounded-2xl p-4 flex flex-col justify-between aspect-square cursor-pointer hover:bg-[#ffead8] transition-colors block">
            <div className="w-8 h-8 rounded-lg bg-[#8dadce]/20 flex items-center justify-center text-[#41617f]"><span className="material-symbols-outlined text-[16px]">graphic_eq</span></div>
            <div><h4 className="serif-title font-semibold text-sm text-[#25190c]">声音模型训练</h4><p className="text-[9px] text-[#4d463b]/60 mt-0.5">导入更多素材提升质感</p></div>
          </Link>
          <Link href="/settings-interaction" className="bg-[#fff1e7] rounded-2xl p-4 flex flex-col justify-between aspect-square cursor-pointer hover:bg-[#ffead8] transition-colors block">
            <div className="w-8 h-8 rounded-lg bg-[#bcf0b9]/30 flex items-center justify-center text-[#3b683d]"><span className="material-symbols-outlined text-[16px]">psychology</span></div>
            <div><h4 className="serif-title font-semibold text-sm text-[#25190c]">交互模式设置</h4><p className="text-[9px] text-[#4d463b]/60 mt-0.5">主动提问 / 被动倾听</p></div>
          </Link>
        </section>
        <section className="mt-4">
          <div className="flex items-center justify-between mb-3 px-1"><h3 className="serif-title text-sm font-bold text-[#25190c]">已生成的数字记忆</h3><Link href="/stories" className="text-[10px] text-[#735a30] font-medium pl-2">查看全部</Link></div>
          <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar snap-x">
            {[{title:"初入职场的第一份工资",desc:"\"那时候一个月才挣二十几块钱...\"",time:"14 分钟陪伴",img:"https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=400&auto=format&fit=crop"},{title:"那年冬天的滑雪之旅",desc:"\"第一次见到那么大的雪...\"",time:"22 分钟陪伴",img:"https://images.unsplash.com/photo-1542458514-6019ad24f63c?q=80&w=400&auto=format&fit=crop"}].map((s,i)=>(
              <Link key={i} href="/story-detail" className="snap-start shrink-0 w-[180px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-[100px] overflow-hidden relative"><img src={s.img} className="w-full h-full object-cover" alt="" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div><div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-white"><span className="text-[9px] font-bold tracking-widest uppercase opacity-80">{s.time}</span><span className="material-symbols-outlined text-[14px]">graphic_eq</span></div></div>
                <div className="p-3"><h4 className="serif-title font-bold text-xs text-[#25190c] mb-1 line-clamp-1">{s.title}</h4><p className="text-[9px] text-[#4d463b] line-clamp-2">{s.desc}</p></div>
              </Link>
            ))}
          </div>
        </section>
        <footer className="text-center pt-4 opacity-40 italic serif-title text-xs">&quot;让记忆不仅仅是过去，而是跨越时空的对话。&quot;</footer>
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
