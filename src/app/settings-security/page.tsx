"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsSecurityPage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">账号安全</h1></div></header>
      <main className="px-5 py-6 space-y-4 pb-24 page-enter">
        <div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10">
          {[{icon:"lock",title:"修改密码",desc:"上次修改于 30 天前"},{icon:"verified_user",title:"双重验证",desc:"已开启 · 手机验证码"},{icon:"devices",title:"登录设备管理",desc:"3 台设备在线"},{icon:"fingerprint",title:"生物识别登录",desc:"已开启 · 面容ID"}].map(i => <div key={i.title} className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors cursor-pointer"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[18px]">{i.icon}</span></div><div><p className="text-sm font-semibold text-[#25190c]">{i.title}</p><p className="text-[10px] text-[#4d463b]/60">{i.desc}</p></div></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></div>)}
        </div>
        <div className="bg-[#fff1e7] rounded-xl p-4 flex items-start gap-3"><span className="material-symbols-outlined text-[#3b683d] text-[18px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span><div><p className="font-bold text-sm text-[#25190c]">安全评级：优秀</p><p className="text-[10px] text-[#4d463b] mt-0.5">您的账号安全措施已全面开启</p></div></div>
      </main>
    </PhoneFrame>
  );
}
