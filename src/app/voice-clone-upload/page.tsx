"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function VoiceCloneUploadPage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/voice-clone" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">上传本地音频</h1></div></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="text-center space-y-2"><div className="w-14 h-14 mx-auto bg-[#fce4ce] rounded-full flex items-center justify-center mb-3"><span className="material-symbols-outlined text-[#735a30] text-[28px]">upload_file</span></div><h2 className="serif-title font-bold text-lg text-[#25190c]">上传本地录音</h2><p className="text-xs text-[#7f7669]">支持 WAV, MP3, M4A 格式，建议 5 分钟以上</p></div>
        <button onClick={() => showToast("正在打开文件管理器...", "folder_open")} className="w-full border-2 border-dashed border-[#d1c5b6]/40 rounded-2xl py-10 flex flex-col items-center gap-3 hover:bg-[#fff1e7] active:scale-98 transition-all cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-3xl">cloud_upload</span></div>
          <p className="font-bold text-sm text-[#25190c]">点击选择音频文件</p><p className="text-[10px] text-[#7f7669]">或拖拽文件至此处</p>
        </button>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold">已上传文件</h3>
          <div className="bg-white rounded-xl p-3 flex items-center gap-3 border border-[#d1c5b6]/15"><div className="w-10 h-10 rounded-lg bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">audio_file</span></div><div className="flex-1 min-w-0"><p className="font-bold text-xs truncate">奶奶讲述_20240115.wav</p><p className="text-[10px] text-[#4d463b]">12分30秒 · 24.3MB</p></div><span className="material-symbols-outlined text-[#3b683d] text-[18px]">check_circle</span></div>
        </div>
        <button onClick={() => { showToast("正在处理音频文件...", "hourglass_empty"); setTimeout(() => window.location.href = "/voice-history", 1500); }} className="w-full bg-gradient-to-r from-[#735a30] to-[#c4a574] text-white py-3.5 rounded-[16px] font-bold text-sm active:scale-95 transition-transform shadow-lg">开始训练声音模型</button>
      </main>
    </PhoneFrame>
  );
}
