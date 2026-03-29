"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function FamilyMemberEditPage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/family-members" className="w-8 h-8 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-bold text-[#25190c] text-base">编辑身份信息</h1></div><button onClick={() => showToast("信息已保存", "check_circle")} className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="flex flex-col items-center"><div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#fce4ce] shadow-xl mb-3"><img className="w-full h-full object-cover" alt="张奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" /></div><button className="text-xs text-[#735a30] font-medium">更换头像</button></div>
        <div className="space-y-4">
          {[{label:"姓名",value:"张秀英",icon:"badge"},{label:"称呼",value:"奶奶",icon:"record_voice_over"},{label:"出生年份",value:"1940",icon:"cake"},{label:"籍贯",value:"辽宁大连",icon:"location_on"},{label:"与我的关系",value:"祖母",icon:"family_restroom"}].map(f => (
            <div key={f.label} className="space-y-1.5"><label className="text-[10px] text-[#7f7669] font-medium flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#c4a574]">{f.icon}</span>{f.label}</label><input type="text" defaultValue={f.value} className="w-full bg-white border border-[#d1c5b6]/30 rounded-xl py-3 px-4 text-sm text-[#25190c] focus:ring-1 focus:ring-[#735a30]/30 focus:border-[#735a30]" /></div>
          ))}
          <div className="space-y-1.5"><label className="text-[10px] text-[#7f7669] font-medium flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#c4a574]">description</span>备注</label><textarea defaultValue="家族长辈，记忆库的核心人物。" className="w-full bg-white border border-[#d1c5b6]/30 rounded-xl py-3 px-4 text-sm text-[#25190c] focus:ring-1 focus:ring-[#735a30]/30 resize-none h-20"></textarea></div>
        </div>
      </main>
    </PhoneFrame>
  );
}
