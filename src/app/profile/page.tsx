"use client";
import PhoneFrame from "@/components/PhoneFrame";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[#735a30]">arrow_back</span></div>
        <h1 className="serif-title font-bold text-[#735a30] text-base">微忆</h1>
        <Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link>
      </header>
      <main className="px-5 pb-24 space-y-6 page-enter">
        <section className="flex flex-col items-center text-center space-y-3 pt-2">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden p-[3px] bg-gradient-to-br from-[#735a30] to-[#c4a574] shadow-xl">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-full"><span className="material-symbols-outlined text-gray-500 text-5xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 200" }}>person</span></div>
            </div>
            <div className="absolute bottom-0 right-0 bg-[#3b683d] text-white p-1 rounded-full shadow-lg border-2 border-[#fff8f4]"><span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span></div>
          </div>
          <div><h2 className="serif-title text-xl font-bold">林永昌 先生</h2><p className="text-[#4d463b]/80 text-xs font-medium">您的数字记忆管理员</p></div>
        </section>

        <Link href="/subscription" className="block bg-gradient-to-br from-[#735a30] to-[#c4a574] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden active:scale-[0.98] transition-transform cursor-pointer">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full w-fit"><span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span><span className="text-[9px] font-bold tracking-widest uppercase">黄金会员</span></div>
              <div><p className="text-white/80 text-[10px]">订阅计划</p><p className="text-base serif-title font-bold">传承永续 · 黄金版</p></div>
              <p className="text-white/70 text-[10px]">有效期至 2025年12月31日</p>
            </div>
            <span className="bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-white">管理订阅</span>
          </div>
        </Link>

        <section className="space-y-3">
          <h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">数字资产管理</h3>
          <div className="bg-white rounded-[24px] overflow-hidden">
            <Link href="/avatar" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">smart_toy</span></div><div><p className="text-sm font-semibold">数字人管理</p><p className="text-[10px] text-[#4d463b]/60">管理您的视觉克隆与交互逻辑</p></div></div>
              <span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span>
            </Link>
            <Link href="/voice-clone" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">settings_voice</span></div><div><p className="text-sm font-semibold">声音模型</p><p className="text-[10px] text-[#4d463b]/60">深度神经网络语音合成设置</p></div></div>
              <span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span>
            </Link>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">系统与安全</h3>
          <div className="bg-white rounded-[24px] overflow-hidden">
            <Link href="/settings-privacy" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors block">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#41617f]"><span className="material-symbols-outlined text-[18px]">privacy_tip</span></div><div><p className="text-sm font-semibold text-[#25190c]">隐私设置</p><p className="text-[10px] text-[#4d463b]/60">掌控您的记忆可见权限</p></div></div>
              <span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span>
            </Link>
            <Link href="/settings-about" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors block">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#3b683d]"><span className="material-symbols-outlined text-[18px]">info</span></div><div><p className="text-sm font-semibold text-[#25190c]">关于我们</p><p className="text-[10px] text-[#4d463b]/60">了解微忆的愿景与团队</p></div></div>
              <span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span>
            </Link>
          </div>
          <Link href="/" className="w-full block text-center py-4 text-[#ba1a1a] font-semibold text-sm hover:opacity-70 transition-opacity">退出登录</Link>
        </section>
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
