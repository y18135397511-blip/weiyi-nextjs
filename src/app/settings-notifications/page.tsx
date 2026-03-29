"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";

export default function SettingsNotificationsPage() {
  const Toggle = ({ label, desc, defaultOn = true }: { label: string; desc: string; defaultOn?: boolean }) => (<div className="flex justify-between items-center p-4"><div className="flex-1 mr-3"><p className="text-sm font-semibold text-[#25190c]">{label}</p><p className="text-[10px] text-[#4d463b]/60">{desc}</p></div><label className="relative inline-flex items-center cursor-pointer shrink-0"><input type="checkbox" className="sr-only peer" defaultChecked={defaultOn} /><div className="w-9 h-5 bg-[#d1c5b6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#735a30]"></div></label></div>);
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">消息通知</h1></div></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="space-y-2"><h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">推送通知</h3><div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10"><Toggle label="家庭动态" desc="家人补充故事或评论时通知" /><Toggle label="AI 助理提醒" desc="智能时刻提醒您记录回忆" /><Toggle label="数字人对话" desc="数字人发来新消息时通知" /></div></div>
        <div className="space-y-2"><h3 className="text-[9px] font-bold tracking-[0.2em] text-[#4d463b] uppercase px-1">邮件通知</h3><div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10"><Toggle label="周报摘要" desc="每周一发送您的记忆周刊" /><Toggle label="版本更新" desc="新功能上线时邮件通知" defaultOn={false} /></div></div>
      </main>
    </PhoneFrame>
  );
}
