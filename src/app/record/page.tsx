"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";
import { useState } from "react";

export default function RecordPage() {
  const [isRecording, setIsRecording] = useState(false);
  return (
    <PhoneFrame screenClassName="bg-mesh">
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50">
        <Link href="/record-mode" className="text-[#735a30]"><span className="material-symbols-outlined">arrow_back</span></Link>
        <div className="flex flex-col items-center"><span className="serif-title font-semibold text-base text-[#735a30]">正在记录：童年往事</span><div className="flex items-center gap-1.5 mt-0.5"><span className="w-1.5 h-1.5 rounded-full bg-[#3b683d] pulse-dot"></span><span className="text-[9px] uppercase tracking-widest text-[#4d463b] font-medium">Listening</span></div></div>
        <Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link>
      </header>
      <main className="flex flex-col px-4 pb-56 gap-6 pt-2 page-enter">
        <div className="flex justify-center"><span className="px-3 py-1 rounded-full bg-[#fff1e7] text-[#4d463b]/60 text-[10px] font-medium tracking-wider">今天 14:30 · 故乡的回忆</span></div>
        <div className="space-y-8">
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-full bg-[#c4a574] flex items-center justify-center"><span className="material-symbols-outlined text-[#503b13] text-xs">auto_stories</span></div><span className="text-[10px] font-bold text-[#735a30] tracking-widest uppercase">AI Curator</span></div>
            <div className="bg-[#f6dec9] rounded-2xl rounded-tl-sm p-4 max-w-[85%]"><p className="text-sm leading-relaxed serif-title">爷爷，能跟我说说您小时候住的地方吗？我记得您提过那是南方的一个小镇。</p></div>
          </div>
          <div className="flex flex-col items-end gap-2"><span className="text-[10px] font-bold text-[#4d463b]/60 tracking-widest uppercase px-1">您</span><div className="bg-[#c4a574]/20 rounded-2xl rounded-tr-sm p-4 max-w-[85%]"><p className="text-sm leading-relaxed">那时候我们住在镇子西头的一座老宅里，屋后就是一条清亮亮的小河。</p></div></div>
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-full bg-[#c4a574] flex items-center justify-center"><span className="material-symbols-outlined text-[#503b13] text-xs">auto_stories</span></div><span className="text-[10px] font-bold text-[#735a30] tracking-widest uppercase">AI Curator</span></div>
            <div className="bg-[#f6dec9] rounded-2xl rounded-tl-sm p-4 max-w-[85%] border-l-3 border-[#735a30]/20"><p className="text-base leading-relaxed serif-title font-medium">张老师，小时候您家住的地方，有什么印象特别深的味道吗？比如哪棵树的花香，或者是哪家厨房飘出来的烟火气？</p></div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#fce4ce] text-[10px] text-[#41617f] flex items-center gap-1 w-fit"><span className="material-symbols-outlined text-[12px]">psychology</span>引导深层回忆</span>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="bg-[#735a30]/5 rounded-2xl rounded-tr-sm p-4 max-w-[85%] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1"><span className="material-symbols-outlined text-[#735a30]/15 text-3xl">format_quote</span></div>
              <p className="text-sm leading-relaxed text-[#4d463b] italic">&quot;...我想想，应该是巷子口那棵老槐树的味道。每到初夏，那一簇簇白花开得紧凑，清香味儿能飘进屋里。还有...还有煤炉子上烤红薯的那股焦甜味...&quot;</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-6 bg-[#f6dec9] rounded-full flex items-center px-2 gap-0.5">
                  {[4,8,3,7,10,4,8,3].map((h,i)=><div key={i} className="waveform-bar" style={{height:`${h}px`,animationDelay:`${i*0.15}s`}}></div>)}
                </div>
                <span className="text-[10px] text-[#4d463b]/60">0:24</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#bcf0b9]/30 text-[#3b683d] text-[10px] font-medium border border-[#3b683d]/10">温馨</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#8dadce]/30 text-[#41617f] text-[10px] font-medium border border-[#41617f]/10">怀念</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[#4d463b]/40 animate-pulse"><span className="material-symbols-outlined text-[18px]">edit_note</span><p className="text-xs italic">正在实时转写中...</p></div>
      </main>
      <div className="sticky bottom-0 z-50 rounded-t-[24px] glass shadow-[0_-8px_30px_rgba(37,25,12,0.06)] pb-6 pt-4 px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center h-8 gap-[2px] opacity-40 transition-opacity">
            {[3,6,10,12,8,11,5,8,12,6].map((h,i)=><div key={i} className="waveform-bar" style={{height:`${h}px`,opacity:h>8?1:0.4+h*0.05}}></div>)}
          </div>
          <div className="relative">
            <div className="absolute -inset-2 border-2 border-[#735a30]/15 rounded-full ring-breathe"></div>
            <button onClick={()=>setIsRecording(!isRecording)} className="relative w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(115,90,48,0.25)] active:scale-90 transition-all z-10">
              <span className="material-symbols-outlined text-4xl" style={{fontVariationSettings:"'FILL' 1"}}>{isRecording?"stop":"mic"}</span>
            </button>
          </div>
          <p className="text-[10px] font-bold tracking-[0.15em] text-[#735a30] uppercase">{isRecording?"点击结束录音":"点击开始讲述"}</p>
          <div className="flex justify-between w-full mt-1">
            <button className="flex flex-col items-center gap-0.5 text-[#4d463b]/60 hover:text-[#735a30] transition-colors"><span className="material-symbols-outlined text-[20px]">photo_library</span><span className="text-[9px]">添加照片</span></button>
            <Link href="/story-detail" className="flex flex-col items-center gap-0.5 text-[#4d463b]/60 hover:text-[#735a30] transition-colors"><span className="material-symbols-outlined text-[20px]">history_edu</span><span className="text-[9px]">生成并预览</span></Link>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
