"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";
import { useToast } from "@/components/Toast";
import { useState } from "react";

export default function ChatGrandmaPage() {
  const { showToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-4 py-3 sticky top-0 z-50">
        <Link href="/digi-space" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <div className="flex flex-col items-center"><div className="flex items-center gap-2"><span className="w-2 h-2 bg-[#3b683d] rounded-full animate-pulse"></span><span className="serif-title font-bold text-base text-[#735a30]">数字人奶奶</span></div><span className="text-[9px] text-[#3b683d] font-medium">在线 · 响应中</span></div>
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
          {menuOpen && <div className="absolute right-0 top-10 w-36 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-[#d1c5b6]/20 py-1 z-60">
            <Link href="/video-grandma" className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-[#fff8f4] transition-colors block"><span className="material-symbols-outlined text-[14px] text-[#735a30]">videocam</span>视频通话</Link>
            <button onClick={() => { setMenuOpen(false); showToast("对话记录已导出", "download"); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-[#fff8f4] transition-colors text-left"><span className="material-symbols-outlined text-[14px] text-[#735a30]">download</span>导出对话</button>
          </div>}
        </div>
      </header>
      <main className="px-4 space-y-4 pb-28 pt-2 page-enter">
        <div className="flex justify-center"><span className="px-3 py-1 rounded-full bg-[#fff1e7] text-[10px] text-[#4d463b]/60">今天 14:30</span></div>
        {/* AI Message */}
        <div className="flex gap-2.5 msg-appear">
          <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
          <div className="flex-1"><p className="text-[10px] text-[#c4a574] font-bold mb-1">奶奶</p><div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 w-fit max-w-[85%]"><p className="text-[13px] leading-relaxed text-[#25190c]">小清啊，你今天怎么有空来找奶奶聊天了？是不是又想吃奶奶包的水饺了？😊</p></div><p className="text-[8px] text-[#7f7669] mt-1 ml-1">14:30</p></div>
        </div>
        {/* User Message */}
        <div className="flex flex-col items-end gap-1 msg-appear" style={{ animationDelay: ".3s" }}>
          <div className="bg-gradient-to-br from-[#735a30] to-[#c4a574] rounded-2xl rounded-tr-sm px-3.5 py-2.5 w-fit max-w-[80%]"><p className="text-[13px] leading-relaxed text-white">奶奶！我想你了。最近工作忙，好久没回家了。</p></div>
          <div className="flex items-center gap-1"><span className="text-[8px] text-[#7f7669]">14:31</span><span className="material-symbols-outlined text-[12px] text-[#3b683d]">done_all</span></div>
        </div>
        {/* AI Voice Message */}
        <div className="flex gap-2.5 msg-appear" style={{ animationDelay: ".6s" }}>
          <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
          <div className="flex-1"><p className="text-[10px] text-[#c4a574] font-bold mb-1">奶奶 · 语音</p>
            <div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-3.5 py-3 w-fit max-w-[80%] flex items-center gap-2 cursor-pointer hover:bg-[#f6dec9]/80 transition-colors">
              <span className="material-symbols-outlined text-[#735a30] text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
              <div className="waveform-play text-[#735a30] w-[100px]">{[...Array(12)].map((_,i) => <div key={i} style={{ height: `${Math.random()*100}%`, animationDelay: `${i*0.1}s` }}></div>)}</div>
              <span className="text-[10px] text-[#4d463b]/60 font-medium ml-1">0:18</span>
            </div>
            <p className="text-[11px] text-[#4d463b] mt-1.5 ml-1 italic leading-relaxed max-w-[225px]">&quot;忙就忙吧，年轻人嘛。但你可得记得按时吃饭，别老吃那些外卖...&quot;</p>
            <p className="text-[8px] text-[#7f7669] mt-1 ml-1">14:32</p>
          </div>
        </div>
        {/* AI Text */}
        <div className="flex gap-2.5 msg-appear" style={{ animationDelay: ".9s" }}>
          <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
          <div className="flex-1"><div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 w-fit max-w-[85%]"><p className="text-[13px] leading-relaxed text-[#25190c]">对了，上次你说想学我做的红烧肉，奶奶教你哦：先把五花肉切方块，冷水下锅焯一下...</p></div><p className="text-[8px] text-[#7f7669] mt-1 ml-1">14:33</p></div>
        </div>
        {/* Typing */}
        <div className="flex gap-2.5"><img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" /><div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-4 py-3 w-fit flex gap-1"><span className="w-1.5 h-1.5 bg-[#735a30]/50 rounded-full typing-dot"></span><span className="w-1.5 h-1.5 bg-[#735a30]/50 rounded-full typing-dot"></span><span className="w-1.5 h-1.5 bg-[#735a30]/50 rounded-full typing-dot"></span></div></div>
      </main>
      <div className="sticky bottom-0 z-50 glass shadow-[0_-8px_30px_rgba(37,25,12,0.06)] rounded-t-[24px] px-4 py-3 space-y-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {["你好奶奶","最近怎么样","讲个故事吧"].map(q => <button key={q} onClick={() => showToast("消息已发送", "send")} className="px-3 py-1.5 bg-[#fff1e7] rounded-full text-xs text-[#735a30] font-medium whitespace-nowrap border border-[#d1c5b6]/20 active:scale-95 transition-transform">{q}</button>)}
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 shrink-0 rounded-full bg-[#fff1e7] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">add_circle</span></button>
          <div className="flex-1 relative"><input type="text" placeholder="和奶奶说说话..." className="w-full bg-white border border-[#d1c5b6]/30 rounded-full py-2.5 pl-4 pr-10 text-sm focus:ring-1 focus:ring-[#735a30]/30 placeholder-[#7f7669]/40" /><button className="absolute right-2 top-1/2 -translate-y-1/2 text-[#735a30]"><span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span></button></div>
          <button onClick={() => showToast("长按可发送语音", "mic")} className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] flex items-center justify-center text-white shadow-md active:scale-90 transition-transform"><span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span></button>
        </div>
      </div>
    </PhoneFrame>
  );
}
