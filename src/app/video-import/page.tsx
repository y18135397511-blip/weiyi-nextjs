"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function VideoImportPage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-2"><Link href="/record-mode" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">视频导入</h1></div>
      </header>
      <main className="flex-1 px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="text-center space-y-2"><div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#735a30] to-[#c4a574] rounded-full flex items-center justify-center shadow-lg mb-3"><span className="material-symbols-outlined text-white text-[32px]">video_library</span></div><h2 className="serif-title font-bold text-xl text-[#25190c]">导入家庭老视频</h2><p className="text-xs text-[#7f7669]">AI 将自动从视频中识别人物、场景和声音，提取成故事</p></div>
        <button onClick={() => showToast("正在打开文件管理器...", "folder_open")} className="w-full border-2 border-dashed border-[#d1c5b6]/40 rounded-2xl py-10 flex flex-col items-center gap-3 hover:bg-[#fff1e7] active:scale-98 transition-all cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-3xl">cloud_upload</span></div>
          <div className="text-center"><p className="font-bold text-sm text-[#25190c]">点击上传视频文件</p><p className="text-[10px] text-[#7f7669] mt-1">支持 MP4, MOV, AVI 格式，单个最大 2GB</p></div>
        </button>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold text-[#25190c]">最近导入</h3>
          <div className="bg-white rounded-xl p-3 flex items-center gap-3 border border-[#d1c5b6]/15">
            <div className="w-16 h-12 rounded-lg bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">movie</span></div>
            <div className="flex-1 min-w-0"><p className="font-bold text-xs text-[#25190c] truncate">2019年春节团圆.mp4</p><p className="text-[10px] text-[#4d463b]">380MB · 已分析完成</p></div>
            <span className="material-symbols-outlined text-[#3b683d] text-[18px]">check_circle</span>
          </div>
          <div className="bg-white rounded-xl p-3 flex items-center gap-3 border border-[#d1c5b6]/15">
            <div className="w-16 h-12 rounded-lg bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">movie</span></div>
            <div className="flex-1 min-w-0"><p className="font-bold text-xs text-[#25190c] truncate">奶奶八十大寿.mov</p><p className="text-[10px] text-[#c4a574]">正在 AI 分析中... 65%</p></div>
            <div className="w-6 h-6"><svg className="animate-spin" viewBox="0 0 24 24"><circle className="opacity-20" cx="12" cy="12" r="10" stroke="#735a30" strokeWidth="3" fill="none"/><path className="opacity-80" fill="none" stroke="#735a30" strokeWidth="3" strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10"/></svg></div>
          </div>
        </div>
      </main>
    </PhoneFrame>
  );
}
