"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsPage() {
  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (<div className="space-y-2"><h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">{title}</h3><div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10">{children}</div></div>);
  const Item = ({ href, icon, iconColor = "text-[#735a30]", bg = "bg-[#fce4ce]", title, desc }: { href: string; icon: string; iconColor?: string; bg?: string; title: string; desc: string }) => (
    <Link href={href} className="flex items-center justify-between p-4 hover:bg-[#fff1e7] transition-colors"><div className="flex items-center gap-3"><div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${iconColor}`}><span className="material-symbols-outlined text-[18px]">{icon}</span></div><div><p className="text-sm font-semibold text-[#25190c]">{title}</p><p className="text-[10px] text-[#4d463b]/60">{desc}</p></div></div><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">chevron_right</span></Link>
  );
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/profile" className="text-[#735a30]"><span className="material-symbols-outlined">arrow_back</span></Link><h1 className="serif-title font-bold text-[#735a30] text-base">系统设置</h1></div></header>
      <main className="px-4 space-y-6 pb-24 page-enter">
        <Section title="账户"><Item href="/settings-profile" icon="person" title="个人资料" desc="管理您的个人档案与偏好" /><Item href="/settings-security" icon="shield" iconColor="text-[#41617f]" bg="bg-[#8dadce]/20" title="账号安全" desc="密码、双重验证、登录设备" /></Section>
        <Section title="家庭"><Item href="/settings-family-manage" icon="group" title="家庭管理" desc="管理家庭成员与权限" /><Item href="/settings-notifications" icon="notifications" iconColor="text-[#c4a574]" bg="bg-[#f6dec9]" title="消息通知" desc="推送通知、邮件提醒设置" /></Section>
        <Section title="隐私与安全"><Item href="/settings-privacy" icon="privacy_tip" iconColor="text-[#3b683d]" bg="bg-[#bcf0b9]/30" title="隐私权限" desc="掌控您的记忆可见权限" /><Item href="/settings-interaction" icon="psychology" title="交互设置" desc="数字人对话模式与风格" /></Section>
        <Section title="支持"><Item href="/settings-help" icon="help" iconColor="text-[#41617f]" bg="bg-[#8dadce]/20" title="帮助与反馈" desc="常见问题与意见建议" /><Item href="/settings-about" icon="info" iconColor="text-[#3b683d]" bg="bg-[#bcf0b9]/30" title="关于" desc="版本信息与法律条款" /></Section>
        <Link href="/" className="w-full block text-center py-4 text-[#ba1a1a] font-semibold text-sm hover:opacity-70 transition-opacity">退出登录</Link>
      </main>
    </PhoneFrame>
  );
}
