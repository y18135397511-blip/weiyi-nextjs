"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function RecordModePage() {
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col">
      <header className="app-header glass flex items-center justify-between px-4 py-3 shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Link href="/" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm shrink-0 active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">close</span></Link>
          <h1 className="serif-title font-semibold text-[#735a30] text-base">开始记录</h1>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto px-5 py-6 space-y-8 pb-24 flex flex-col items-center page-enter">
        <div className="text-center space-y-2 mt-2 mb-4">
          <div className="w-16 h-16 mx-auto bg-[#fce4ce] rounded-full flex items-center justify-center shadow-inner mb-3"><span className="material-symbols-outlined text-[#735a30] text-[32px]">auto_stories</span></div>
          <h2 className="serif-title font-bold text-xl text-[#25190c]">选择记录方式</h2>
          <p className="text-xs text-[#7f7669]">您希望如何留下这段珍贵的回忆？</p>
        </div>
        <div className="w-full space-y-4">
          <Link href="/record" className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-[#d1c5b6]/30 hover:border-[#735a30]/50 active:scale-95 transition-all group">
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-[#f8ece1] to-[#fce4ce] flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform"><span className="material-symbols-outlined text-[#735a30] text-[28px]">graphic_eq</span></div>
            <div className="ml-4 flex-1"><h3 className="serif-title font-bold text-[15px] text-[#25190c]">AI 对话引导</h3><p className="text-[11px] text-[#7f7669] mt-1 pr-2 leading-relaxed">跟随 AI 的提问，像聊天一样轻松发掘沉淀在心底的细节片段。</p></div>
            <div className="shrink-0 text-[#d1c5b6] group-hover:text-[#735a30]"><span className="material-symbols-outlined">chevron_right</span></div>
          </Link>
          <Link href="/record-audio" className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-[#d1c5b6]/30 hover:border-[#735a30]/50 active:scale-95 transition-all group">
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-[#f6dec9] to-[#e6d0b3] flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform relative"><span className="material-symbols-outlined text-[#735a30] text-[28px] relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span></div>
            <div className="ml-4 flex-1"><h3 className="serif-title font-bold text-[15px] text-[#25190c]">语音沉浸讲述</h3><p className="text-[11px] text-[#7f7669] mt-1 pr-2 leading-relaxed">无需打扰，直接进行长段语音口述，或上传本地录音片段提取回忆。</p></div>
            <div className="shrink-0 text-[#d1c5b6] group-hover:text-[#735a30]"><span className="material-symbols-outlined">chevron_right</span></div>
          </Link>
          <Link href="/video-import" className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-[#d1c5b6]/30 hover:border-[#735a30]/50 active:scale-95 transition-all group relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#fce4ce]/50 rounded-full blur-xl pointer-events-none"></div>
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-[#d1c5b6] to-[#bca790] flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform"><span className="material-symbols-outlined text-white text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>video_library</span></div>
            <div className="ml-4 flex-1 relative z-10"><h3 className="serif-title font-bold text-[15px] text-[#25190c]">老视频提取识别</h3><p className="text-[11px] text-[#7f7669] mt-1 pr-2 leading-relaxed">上传家庭老视频，AI将自动提取画面、动作细节和声音场景自动成篇。</p></div>
            <div className="shrink-0 text-[#d1c5b6] group-hover:text-[#735a30] relative z-10"><span className="material-symbols-outlined">chevron_right</span></div>
          </Link>
        </div>
      </main>
    </PhoneFrame>
  );
}
