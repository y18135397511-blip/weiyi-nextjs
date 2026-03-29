"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function VideoGrandmaPage() {
  const { showToast } = useToast();
  const [micOn, setMicOn] = useState(false);
  return (
    <PhoneFrame screenClassName="relative overflow-hidden bg-black">
      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" className="absolute inset-0 w-full h-full object-cover opacity-90" alt="奶奶视频画面" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
      <header className="absolute top-10 inset-x-0 flex justify-between items-center px-5 py-3 z-50">
        <Link href="/chat-grandma" className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <div className="flex flex-col items-center"><div className="flex items-center gap-2 mb-0.5"><span className="w-1.5 h-1.5 bg-[#bcf0b9] rounded-full animate-pulse"></span><span className="serif-title font-bold text-base text-white">数字人奶奶</span></div><span className="text-[10px] text-white/80 font-medium tracking-wider">05:24</span></div>
        <button onClick={() => showToast("通话设置已锁定", "lock")} className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform"><span className="material-symbols-outlined text-[18px]">more_vert</span></button>
      </header>
      <div className="absolute top-28 right-5 w-[100px] h-[140px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl z-40 bg-gray-800">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop" className="w-full h-full object-cover opacity-40 grayscale" alt="用户画面" />
        <div className="absolute bottom-2 left-2"><span className="material-symbols-outlined text-white/80 text-[14px]">mic_off</span></div>
      </div>
      <div className="absolute bottom-32 inset-x-5 flex justify-center z-40 pointer-events-none">
        <div className="bg-black/40 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/10 max-w-[90%] text-center" style={{ animation: "glowRing 2s infinite" }}>
          <p className="text-[13px] leading-relaxed text-white drop-shadow-md">&quot;那时候的雪下得可真大，漫过膝盖...&quot;</p>
        </div>
      </div>
      <div className="absolute bottom-10 inset-x-0 flex justify-center items-center gap-6 z-50">
        <button onClick={() => showToast("长按启用前置双摄", "switch_camera")} className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors active:scale-95"><span className="material-symbols-outlined text-[22px]">switch_camera</span></button>
        <button onClick={() => { setMicOn(!micOn); showToast(micOn ? "麦克风已全部静音" : "麦克风已开启", "mic"); }} className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors active:scale-95"><span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{micOn ? "mic" : "mic_off"}</span></button>
        <Link href="/chat-grandma" className="w-16 h-16 rounded-full bg-[#ba1a1a] flex items-center justify-center text-white shadow-[0_8px_20px_rgba(186,26,26,0.3)] hover:scale-105 active:scale-95 transition-all"><span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>call_end</span></Link>
        <button onClick={() => showToast("对方无法接受您的视频画面", "videocam_off")} className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors active:scale-95"><span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>videocam</span></button>
      </div>
      <style jsx>{`@keyframes glowRing{0%{box-shadow:0 0 0 0 rgba(196,165,116,0.4)}70%{box-shadow:0 0 0 10px rgba(196,165,116,0)}100%{box-shadow:0 0 0 0 rgba(196,165,116,0)}}`}</style>
    </PhoneFrame>
  );
}
