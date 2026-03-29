"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function AvatarCustomizePage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/avatar" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">数字人定制</h1></div><button className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-[#fce4ce] shadow-xl"><img className="w-full h-full object-cover" alt="数字人" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" /></div>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold text-[#25190c]">外观定制</h3>
          <Link href="/avatar-customize-hair" className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#d1c5b6]/15 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">face</span></div><div><p className="text-sm font-semibold">发型调整</p><p className="text-[10px] text-[#4d463b]/60">当前：自然卷发</p></div></div><span className="material-symbols-outlined text-[#d1c5b6]">chevron_right</span></Link>
          <Link href="/avatar-customize-bg" className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#d1c5b6]/15 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">wallpaper</span></div><div><p className="text-sm font-semibold">背景环境</p><p className="text-[10px] text-[#4d463b]/60">当前：温馨客厅</p></div></div><span className="material-symbols-outlined text-[#d1c5b6]">chevron_right</span></Link>
          <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#d1c5b6]/15"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">checkroom</span></div><div><p className="text-sm font-semibold">服装风格</p><p className="text-[10px] text-[#4d463b]/60">当前：中式传统</p></div></div><span className="material-symbols-outlined text-[#d1c5b6]">chevron_right</span></div>
        </div>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold text-[#25190c]">表情与动作</h3>
          <div className="grid grid-cols-3 gap-3">
            {["微笑","大笑","沉思","点头","招手","鼓掌"].map(e => <button key={e} className="bg-white rounded-xl py-3 text-center text-xs font-medium text-[#25190c] border border-[#d1c5b6]/15 hover:bg-[#fce4ce] hover:border-[#735a30]/20 transition-all active:scale-95">{e}</button>)}
          </div>
        </div>
      </main>
    </PhoneFrame>
  );
}
