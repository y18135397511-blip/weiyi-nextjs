"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function FamilyMembersPage() {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalName, setModalName] = useState("");
  const openModal = (name: string) => { setModalName(name); setModalOpen(true); };
  const members = [
    { name: "张奶奶", rel: "祖母", stories: 42, tag: "主人物", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" },
    { name: "林大伯", rel: "大伯", stories: 18, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf", gray: true },
    { name: "小乐", rel: "侄女", stories: 3, noImg: true },
  ];
  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col relative overflow-hidden">
      <header className="app-header glass flex items-center gap-3 px-4 py-3 shrink-0 sticky top-0 z-40 border-b border-[#d1c5b6]/20">
        <Link href="/family" className="w-8 h-8 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30] active:scale-95 transition-transform"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <div className="flex-1"><h1 className="serif-title font-bold text-[#25190c] text-base">家族成员配置</h1><p className="text-[10px] text-[#7f7669]">管理全部 12 位已收录的成员</p></div>
        <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[18px]">person_add</span></button>
      </header>
      <main className="flex-1 overflow-y-auto px-4 py-5 space-y-4 pb-28">
        <div className="relative"><span className="absolute inset-y-0 left-3 flex items-center text-[#d1c5b6]"><span className="material-symbols-outlined text-[18px]">search</span></span><input type="text" className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#d1c5b6]/40 rounded-xl text-sm focus:ring-[#735a30]/30 shadow-sm" placeholder="搜索成员姓名或关系..." /></div>
        <div className="space-y-3">{members.map(m => (
          <div key={m.name} className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#d1c5b6]/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-[#fff1e7]">
                {m.noImg ? <div className="w-full h-full rounded-[16px] bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined">face</span></div> : <img src={m.img} className={`w-full h-full object-cover ${m.gray ? "grayscale opacity-80" : ""}`} alt={m.name} />}
              </div>
              <div><h3 className="font-bold text-[#25190c] text-sm flex items-center gap-1">{m.name} {m.tag && <span className="bg-[#fce4ce] text-[#735a30] px-1.5 py-0.5 rounded text-[8px] font-semibold">{m.tag}</span>}</h3><p className="text-[11px] text-[#4d463b] mt-0.5">关系：{m.rel} • 包含 {m.stories} 篇记忆</p></div>
            </div>
            <button onClick={() => openModal(m.name)} className="w-8 h-8 rounded-full hover:bg-[#fff8f4] flex items-center justify-center text-[#735a30] active:scale-90 transition-transform"><span className="material-symbols-outlined text-[20px]">settings_account_box</span></button>
          </div>
        ))}</div>
      </main>
      {/* Bottom Sheet */}
      <div className={`absolute inset-0 bg-black/50 z-50 transition-opacity duration-300 ${modalOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={() => setModalOpen(false)}></div>
      <div className={`absolute bottom-0 inset-x-0 bg-white rounded-t-[32px] p-6 z-50 transform transition-transform duration-300 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] ${modalOpen ? "translate-y-0" : "translate-y-full"}`}>
        <div className="w-12 h-1.5 bg-[#d1c5b6]/50 rounded-full mx-auto mb-5"></div>
        <div className="flex justify-between items-center mb-6"><h2 className="serif-title font-bold text-lg text-[#25190c]">{modalName} 配置</h2><span onClick={() => setModalOpen(false)} className="material-symbols-outlined text-[#7f7669] cursor-pointer active:scale-90">cancel</span></div>
        <div className="space-y-4">
          <Link href="/family-member-edit" onClick={() => setModalOpen(false)} className="flex justify-between items-center p-3 bg-[#fff8f4] rounded-xl active:bg-[#ffead8] transition-colors"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-[#fce4ce] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[16px]">id_card</span></div><div><h4 className="font-bold text-sm text-[#25190c]">编辑基础身份信息</h4><p className="text-[10px] text-[#7f7669]">头像、姓名、称呼修改</p></div></div><span className="material-symbols-outlined text-[#d1c5b6]">chevron_right</span></Link>
          <Link href="/family-member-permission" onClick={() => setModalOpen(false)} className="flex justify-between items-center p-3 bg-[#fff8f4] rounded-xl active:bg-[#ffead8] transition-colors"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-[#e6efeb] flex items-center justify-center text-[#3b683d]"><span className="material-symbols-outlined text-[16px]">visibility</span></div><div><h4 className="font-bold text-sm text-[#25190c]">故事数据查阅权限</h4><p className="text-[10px] text-[#7f7669]">当前：家族部分可见</p></div></div><span className="material-symbols-outlined text-[#d1c5b6]">chevron_right</span></Link>
          <div className="flex justify-between items-center p-3 bg-[#fff8f4] rounded-xl"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-[#fcf0f0] flex items-center justify-center text-[#ba1a1a]"><span className="material-symbols-outlined text-[16px]">smart_toy</span></div><div><h4 className="font-bold text-sm text-[#25190c]">加入数字人AI池</h4><p className="text-[10px] text-[#7f7669]">允许该成员被召唤为数字分身</p></div></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" defaultChecked /><div className="w-9 h-5 bg-[#d1c5b6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#735a30]"></div></label></div>
          <div className="mt-8"><button onClick={() => { setModalOpen(false); setTimeout(() => showToast("暂无删除权限", "error"), 300); }} className="w-full text-[#ba1a1a] bg-[#fcf0f0] py-3 rounded-xl font-bold text-sm hover:bg-[#ffe6e6] transition-colors">移除此家庭成员</button></div>
        </div>
      </div>
    </PhoneFrame>
  );
}
