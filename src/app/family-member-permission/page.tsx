"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function FamilyMemberPermissionPage() {
  const { showToast } = useToast();
  const Toggle = ({ label, desc, defaultOn = true }: { label: string; desc: string; defaultOn?: boolean }) => (
    <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-[#d1c5b6]/15"><div className="flex-1 mr-3"><h4 className="font-bold text-sm text-[#25190c]">{label}</h4><p className="text-[10px] text-[#7f7669] mt-0.5">{desc}</p></div><label className="relative inline-flex items-center cursor-pointer shrink-0"><input type="checkbox" className="sr-only peer" defaultChecked={defaultOn} /><div className="w-9 h-5 bg-[#d1c5b6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#735a30]"></div></label></div>
  );
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/family-members" className="w-8 h-8 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-bold text-[#25190c] text-base">数据查阅权限</h1></div><button onClick={() => showToast("权限已更新", "shield")} className="text-[#735a30] text-xs font-bold">保存</button></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="bg-[#fff1e7] rounded-xl p-4 flex items-start gap-3"><span className="material-symbols-outlined text-[#735a30] text-[20px] mt-0.5">info</span><p className="text-xs text-[#4d463b] leading-relaxed">配置该成员对家族数字遗产的访问权限。开启后该成员将可以查看对应类别的记忆内容。</p></div>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold text-[#25190c]">内容权限</h3>
          <Toggle label="查看文字故事" desc="允许阅读所有家族文字记忆" defaultOn />
          <Toggle label="查看照片和视频" desc="允许浏览家族多媒体档案" defaultOn />
          <Toggle label="收听语音记忆" desc="允许播放家族语音录音" defaultOn />
          <Toggle label="与数字人对话" desc="允许发起与数字人的聊天" defaultOn={false} />
        </div>
        <div className="space-y-3">
          <h3 className="serif-title text-sm font-bold text-[#25190c]">编辑权限</h3>
          <Toggle label="补充和批注故事" desc="允许在故事中添加评论和补充信息" defaultOn />
          <Toggle label="上传多媒体素材" desc="允许上传照片、视频和录音" defaultOn={false} />
        </div>
      </main>
    </PhoneFrame>
  );
}
