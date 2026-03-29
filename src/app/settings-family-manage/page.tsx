"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsFamilyManagePage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">家庭管理</h1></div></header>
      <main className="px-5 py-6 space-y-4 pb-24 page-enter">
        <div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10">
          <Link href="/family-members" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">group</span></div><div><p className="text-sm font-semibold text-[#25190c]">成员管理</p><p className="text-[10px] text-[#4d463b]/60">已收录 12 位家庭成员</p></div></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></Link>
          <Link href="/collaboration" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">person_add</span></div><div><p className="text-sm font-semibold text-[#25190c]">邀请协作</p><p className="text-[10px] text-[#4d463b]/60">生成邀请链接</p></div></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></Link>
          <Link href="/family-tree" className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">account_tree</span></div><div><p className="text-sm font-semibold text-[#25190c]">家族树设置</p><p className="text-[10px] text-[#4d463b]/60">编辑家族脉络关系</p></div></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></Link>
        </div>
      </main>
    </PhoneFrame>
  );
}
