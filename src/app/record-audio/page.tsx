"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function RecordAudioPage() {
  const { showToast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>|null>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barsRef.current) { for (let i = 0; i < 24; i++) { const b = document.createElement("div"); b.className = "w-1 bg-[#c4a574] rounded-full transition-all duration-75"; b.style.height = "4px"; barsRef.current.appendChild(b); } }
  }, []);

  const formatTime = (s: number) => `${Math.floor(s/3600).toString().padStart(2,"0")}:${Math.floor((s%3600)/60).toString().padStart(2,"0")}:${(s%60).toString().padStart(2,"0")}`;

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true); showToast("开始录音", "mic");
      intervalRef.current = setInterval(() => {
        setSeconds(p => p + 1);
        if (barsRef.current) Array.from(barsRef.current.children).forEach(b => { (b as HTMLElement).style.height = `${Math.floor(Math.random() * 60) + 10}px`; });
      }, 1000);
    } else {
      setIsRecording(false); if (intervalRef.current) clearInterval(intervalRef.current);
      showToast("正在保存音频片段并提取故事...", "hourglass_empty");
      setTimeout(() => { window.location.href = "/story-detail"; }, 1500);
    }
  };

  return (
    <PhoneFrame screenClassName="bg-[#1a1510] flex flex-col text-[#fff8f4]" statusBarClassName="text-white/50">
      <header className="app-header flex justify-between items-center px-4 py-3 shrink-0 sticky top-0 z-50">
        <Link href="/record-mode" className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white/80 active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <button onClick={() => showToast("正在打开文件管理器", "folder")} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur text-xs font-medium text-white/80 active:scale-95 transition-transform"><span className="material-symbols-outlined text-[14px]">upload_file</span>导入本地录音</button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-between py-10 px-6">
        <div className="text-center w-full">
          <h2 className="serif-title font-bold text-2xl tracking-wide mb-2 opacity-90">沉浸讲述模式</h2>
          <p className={`text-xs leading-relaxed max-w-[240px] mx-auto ${isRecording ? "text-[#c4a574]" : "text-[#d1c5b6]/60"}`}>{isRecording ? "正在录制您的专属回忆..." : <>在这里，不需要回答提问<br/>您可以畅所欲言地回忆任何片段。</>}</p>
        </div>
        <div className="flex-1 w-full flex items-center justify-center">
          <div ref={barsRef} className={`h-24 w-full max-w-[200px] flex items-center justify-center gap-[3px] transition-opacity duration-500 ${isRecording ? "opacity-100" : "opacity-10"}`}></div>
        </div>
        <p className="font-mono text-3xl font-light tracking-wider opacity-90 mb-8">{formatTime(seconds)}</p>
        <div className="relative w-28 h-28 mb-10 flex items-center justify-center">
          <div className={`absolute inset-0 bg-[#c4a574] rounded-full blur-xl transition-opacity duration-1000 audio-active ${isRecording ? "opacity-40" : "opacity-0"}`}></div>
          <button onClick={toggleRecording} className="w-20 h-20 rounded-full bg-gradient-to-br from-[#c4a574] to-[#735a30] text-white flex items-center justify-center shadow-lg relative z-10 active:scale-90 transition-transform">
            <div className="absolute inset-1 rounded-full border border-white/30 pointer-events-none"></div>
            <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1", color: isRecording ? "#ff6b6b" : "white" }}>{isRecording ? "stop" : "mic"}</span>
          </button>
        </div>
      </main>
      <div className="shrink-0 h-10 bg-black/50"></div>
    </PhoneFrame>
  );
}
