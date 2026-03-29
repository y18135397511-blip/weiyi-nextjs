"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsPrivacyPage() {
  const Toggle = ({ label, desc, defaultOn = true }: { label: string; desc: string; defaultOn?: boolean }) => (<div className="flex justify-between items-center p-4"><div className="flex-1 mr-3"><p className="text-sm font-semibold text-[#25190c]">{label}</p><p className="text-[10px] text-[#4d463b]/60">{desc}</p></div><label className="relative inline-flex items-center cursor-pointer shrink-0"><input type="checkbox" className="sr-only peer" defaultChecked={defaultOn} /><div className="w-9 h-5 bg-[#d1c5b6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#735a30]"></div></label></div>);
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">隐私权限</h1></div></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="space-y-2"><h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">可见性</h3><div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10"><Toggle label="故事默认公开至家庭" desc="新故事自动对家庭成员可见" /><Toggle label="个人资料可见" desc="家人可以查看您的个人信息" /><Toggle label="在线状态显示" desc="显示您在微忆的活跃状态" /></div></div>
        <div className="space-y-2"><h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">数据安全</h3><div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10"><Toggle label="端到端加密" desc="所有数据使用 AES-256 加密传输" /><Toggle label="本地缓存" desc="加密缓存最近浏览的故事" defaultOn={false} /></div></div>
        <div className="bg-[#fff1e7] rounded-xl p-4 flex items-start gap-3"><span className="material-symbols-outlined text-[#3b683d] text-[18px] mt-0.5">verified_user</span><div><p className="font-bold text-sm text-[#25190c]">数据安全保障</p><p className="text-[10px] text-[#4d463b] mt-0.5">您的所有记忆数据存储在国内可信云环境，符合 GDPR 及国内数据保护法规。</p></div></div>
      </main>
    </PhoneFrame>
  );
}
