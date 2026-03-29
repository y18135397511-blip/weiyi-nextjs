"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function SettingsHelpPage() {
  const { showToast } = useToast();
  return (
    <PhoneFrame>
      <header className="app-header glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/settings" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">帮助与反馈</h1></div></header>
      <main className="px-5 py-6 space-y-6 pb-24 page-enter">
        <div className="space-y-2"><h3 className="serif-title text-sm font-bold text-[#25190c]">常见问题</h3>
          <div className="bg-white rounded-[20px] overflow-hidden divide-y divide-[#d1c5b6]/10">
            {["如何创建我的第一个数字人？","如何邀请家人加入协作？","声音克隆需要多长时间？","我的数据安全吗？"].map(q => <div key={q} className="flex items-center justify-between p-4 cursor-pointer hover:bg-[#fff1e7] transition-colors"><p className="text-sm text-[#25190c]">{q}</p><span className="material-symbols-outlined text-[#d1c5b6] text-[18px]">expand_more</span></div>)}
          </div>
        </div>
        <div className="space-y-3"><h3 className="serif-title text-sm font-bold text-[#25190c]">意见反馈</h3><textarea placeholder="请描述您遇到的问题或建议..." className="w-full bg-white border border-[#d1c5b6]/30 rounded-xl py-3 px-4 text-sm text-[#25190c] focus:ring-1 focus:ring-[#735a30]/30 resize-none h-28 placeholder-[#7f7669]/50"></textarea><button onClick={() => showToast("感谢您的反馈！", "favorite")} className="w-full bg-gradient-to-r from-[#735a30] to-[#c4a574] text-white py-3 rounded-[16px] font-bold text-sm active:scale-95 transition-transform shadow-lg">提交反馈</button></div>
        <div className="text-center"><p className="text-[10px] text-[#7f7669]">客服邮箱：support@weiyi.ai</p><p className="text-[10px] text-[#7f7669]">工作时间：周一至周五 9:00-18:00</p></div>
      </main>
    </PhoneFrame>
  );
}
