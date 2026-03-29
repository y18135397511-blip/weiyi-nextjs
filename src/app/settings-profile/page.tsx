"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function SettingsProfilePage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">个人资料</h1></div><button onClick={() => showToast("已保存", "check_circle")} className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="flex flex-col items-center"><div className="w-24 h-24 rounded-full bg-[#fce4ce] flex items-center justify-center shadow-xl mb-3"><span className="material-symbols-outlined text-[#735a30] text-4xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 200" }}>person</span></div><button className="text-xs text-[#735a30] font-medium">更换头像</button></div>
        <div className="space-y-4">{[{label:"姓名",value:"林永昌"},{label:"昵称",value:"清泉"},{label:"手机号",value:"138****6789"},{label:"邮箱",value:"lin***@gmail.com"},{label:"签名",value:"留存温度，跨越时光"}].map(f => <div key={f.label}><label className="text-[10px] text-[#7f7669] font-medium mb-1.5 block">{f.label}</label><input type="text" defaultValue={f.value} className="w-full bg-white border border-[#d1c5b6]/30 rounded-xl py-3 px-4 text-sm text-[#25190c] focus:ring-1 focus:ring-[#735a30]/30" /></div>)}</div>
      </main>
    </PhoneFrame>
  );
}
