"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function VoiceClonePage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col">
      <header className="app-header glass flex items-center justify-between px-4 py-3 shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-2"><Link href="/digi-space" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">数字人声音克隆</h1></div>
        <Link href="/voice-history" className="text-[#735a30] text-xs font-bold active:scale-95 transition-transform">历史模型</Link>
      </header>
      <main className="flex-1 overflow-y-auto px-5 py-6 space-y-8 pb-24">
        <div className="text-center space-y-1 mt-2"><div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#735a30] to-[#c4a574] rounded-full flex items-center justify-center shadow-lg shadow-[#735a30]/20 mb-3"><span className="material-symbols-outlined text-white text-[32px]">graphic_eq</span></div><h2 className="serif-title font-bold text-xl text-[#25190c]">定制专属声音</h2><p className="text-xs text-[#7f7669]">只需朗读一段文本，或上传历史录音</p></div>
        <div className="bg-[#f6dec9]/40 p-1 rounded-[16px] flex relative shadow-inner mb-6"><div className="absolute inset-y-1 bg-white rounded-[12px] shadow-sm transition-all duration-300 w-[calc(50%-4px)] left-1"></div><span className="flex-1 py-2 text-sm font-bold text-[#735a30] relative z-10 text-center">在线录制 (推荐)</span><Link href="/voice-clone-upload" className="flex-1 py-2 text-sm font-medium text-[#7f7669] relative z-10 transition-colors text-center block">上传本地音频</Link></div>
        <section className="space-y-4">
          <div className="flex items-center justify-between"><h3 className="serif-title font-bold text-[#25190c] text-sm">朗读文本 <span className="text-[#c4a574] text-[10px] font-normal ml-1">进度 1/3</span></h3><button onClick={() => showToast("已为您换了一段文本", "refresh")} className="text-[#7f7669] flex items-center gap-1 hover:text-[#735a30] active:scale-95 transition-transform"><span className="material-symbols-outlined text-[14px]">refresh</span><span className="text-[10px]">换一段</span></button></div>
          <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#d1c5b6]/30 leading-loose text-[#25190c] text-sm font-medium tracking-wide"><p>春天来了，院子里的那棵老槐树又发了新芽。记得那年你刚学会骑自行车，非要在院子里绕圈，结果一头撞在了树干上。你那时候才这么高，哭着跑过来找我...</p></div>
          <p className="text-center text-[10px] text-[#7f7669]">请在安静的环境下，使用普通话带有感情地朗读上方文本。</p>
          <div className="flex flex-col items-center justify-center space-y-6 pt-6">
            <div className="flex items-end justify-center gap-1.5 h-6 opacity-30">{[...Array(5)].map((_,i) => <div key={i} className="w-1.5 bg-[#c4a574] rounded-full" style={{ height: `${8+i*4}px`, animation: "soundWave 1.2s ease-in-out infinite", animationDelay: `${i*0.1}s` }}></div>)}</div>
            <p className="text-lg font-bold text-[#25190c] font-mono">00:00</p>
            <button className="w-20 h-20 rounded-full bg-gradient-to-t from-[#c4a574] to-[#e6d0b3] p-1.5 shadow-xl active:scale-95 transition-transform flex items-center justify-center relative group"><div className="w-full h-full bg-[#ba1a1a] rounded-full flex items-center justify-center shadow-inner border-[3px] border-white"><span className="material-symbols-outlined text-white text-[36px]">mic</span></div></button>
          </div>
        </section>
        <button onClick={() => { showToast("正在上传并合成声音模型...", "hourglass_empty"); setTimeout(() => window.location.href = "/voice-history", 1500); }} className="w-full bg-gradient-to-r from-[#735a30] to-[#c4a574] text-white py-3.5 rounded-[16px] font-bold text-sm active:scale-95 transition-transform shadow-lg">完成录制并开始训练</button>
      </main>
      <style jsx>{`@keyframes soundWave{0%,100%{height:8px}50%{height:24px}}`}</style>
    </PhoneFrame>
  );
}
