"use client";

import PhoneFrame from "@/components/PhoneFrame";
import BottomNav from "@/components/BottomNav";
import { useToast } from "@/components/Toast";
import Link from "next/link";

export default function DigiSpacePage() {
  const { showToast } = useToast();

  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#735a30]" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
          <h1 className="serif-title font-bold text-[#735a30] text-base">数字人空间</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/voice-clone" className="text-[#735a30]"><span className="material-symbols-outlined text-[20px]">tune</span></Link>
          <Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined text-[20px]">settings</span></Link>
        </div>
      </header>

      <main className="px-4 pb-24 space-y-5 page-enter">
        {/* Avatars Stage */}
        <section className="relative h-[200px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#fce4ce] to-[#fff1e7]">
          <div className="absolute top-6 left-6 w-20 h-20 bg-[#c4a574]/15 rounded-full blur-2xl"></div>
          <div className="absolute top-10 right-8 w-24 h-24 bg-[#8dadce]/12 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fff8f4] to-transparent"></div>

          <div className="absolute inset-x-0 bottom-8 flex justify-center items-end gap-10 px-6">
            <Link href="/avatar" className="flex flex-col items-center group">
              <div className="avatar-float relative">
                <div className="w-[88px] h-[88px] rounded-full overflow-hidden border-[3px] border-white shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:ring-4 group-hover:ring-[#c4a574]/30">
                  <img alt="数字人奶奶" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
                </div>
                <div className="absolute -bottom-0.5 right-0 w-4 h-4 bg-[#3b683d] rounded-full border-2 border-white"></div>
              </div>
              <p className="mt-2 serif-title font-bold text-[#735a30] text-sm">奶奶</p>
              <p className="text-[9px] text-[#3b683d] font-medium">在线</p>
            </Link>

            <div className="flex flex-col items-center gap-1 mb-10">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#c4a574] rounded-full animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-[#8dadce] rounded-full animate-pulse" style={{ animationDelay: ".3s" }}></span>
                <span className="w-1.5 h-1.5 bg-[#c4a574] rounded-full animate-pulse" style={{ animationDelay: ".6s" }}></span>
              </div>
              <span className="text-[8px] text-[#7f7669] tracking-wider">对话中</span>
            </div>

            <Link href="/avatar" className="flex flex-col items-center group">
              <div className="avatar-float-delay relative">
                <div className="w-[88px] h-[88px] rounded-full overflow-hidden border-[3px] border-white shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:ring-4 group-hover:ring-[#8dadce]/30">
                  <img alt="数字人爷爷" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf" />
                </div>
                <div className="absolute -bottom-0.5 right-0 w-4 h-4 bg-[#3b683d] rounded-full border-2 border-white"></div>
              </div>
              <p className="mt-2 serif-title font-bold text-[#41617f] text-sm">爷爷</p>
              <p className="text-[9px] text-[#3b683d] font-medium">在线</p>
            </Link>
          </div>
        </section>

        {/* 日常对话 */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#735a30] text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
            <h3 className="serif-title text-sm font-bold text-[#25190c]">今日对话</h3>
            <div className="h-px bg-[#d1c5b6]/30 flex-1 ml-1"></div>
            <span className="text-[9px] text-[#7f7669]">14:30 开始</span>
          </div>

          <div className="bg-white rounded-2xl p-4 space-y-4 shadow-sm">
            <div className="flex gap-2.5 msg-appear">
              <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
              <div className="flex-1">
                <p className="text-[10px] text-[#c4a574] font-bold mb-1">奶奶</p>
                <div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 w-fit max-w-[90%]">
                  <p className="text-[13px] leading-relaxed text-[#25190c]">老头子，你还记得咱们第一次见面是啥时候不？</p>
                </div>
                <p className="text-[8px] text-[#7f7669] mt-1 ml-1">14:30</p>
              </div>
            </div>

            <div className="flex gap-2.5 flex-row-reverse msg-appear" style={{ animationDelay: ".3s" }}>
              <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="爷爷" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf" />
              <div className="flex-1 flex flex-col items-end">
                <p className="text-[10px] text-[#41617f] font-bold mb-1">爷爷</p>
                <div className="bg-[#8dadce]/20 rounded-2xl rounded-tr-sm px-3.5 py-2.5 w-fit max-w-[90%]">
                  <p className="text-[13px] leading-relaxed text-[#25190c]">记得嘞，那年是1958年，你在镇上的集市卖布，我去买棉花，一眼就看见你了。</p>
                </div>
                <p className="text-[8px] text-[#7f7669] mt-1 mr-1">14:31</p>
              </div>
            </div>

            <div className="flex gap-2.5 msg-appear" style={{ animationDelay: ".6s" }}>
              <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="奶奶" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" />
              <div className="flex-1">
                <p className="text-[10px] text-[#c4a574] font-bold mb-1">奶奶</p>
                <div className="bg-[#f6dec9]/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 w-fit max-w-[90%]">
                  <p className="text-[13px] leading-relaxed text-[#25190c]">就你嘴甜！那时候你紧张得话都说不利索，手里的棉花都掉地上了 😄</p>
                </div>
                <p className="text-[8px] text-[#7f7669] mt-1 ml-1">14:32</p>
              </div>
            </div>

            {/* Typing indicator */}
            <div className="flex gap-2.5 flex-row-reverse">
              <img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" alt="爷爷" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf" />
              <div className="flex-1 flex flex-col items-end">
                <div className="bg-[#8dadce]/20 rounded-2xl rounded-tr-sm px-4 py-3 w-fit flex gap-1">
                  <span className="w-1.5 h-1.5 bg-[#41617f]/50 rounded-full typing-dot"></span>
                  <span className="w-1.5 h-1.5 bg-[#41617f]/50 rounded-full typing-dot"></span>
                  <span className="w-1.5 h-1.5 bg-[#41617f]/50 rounded-full typing-dot"></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 历史对话 */}
        <section>
          <h3 className="serif-title text-sm font-bold text-[#25190c] mb-3">历史对话</h3>
          <div className="space-y-2.5">
            <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 cursor-pointer hover:bg-[#fff1e7] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#f6dec9] flex items-center justify-center"><span className="material-symbols-outlined text-[#735a30] text-[18px]">favorite</span></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#25190c] text-xs truncate">初次相遇的故事</p>
                <p className="text-[10px] text-[#4d463b] truncate">奶奶：&quot;你还记得咱们第一次见面...&quot;</p>
              </div>
              <div className="text-right shrink-0"><p className="text-[9px] text-[#7f7669]">今天</p><p className="text-[9px] text-[#c4a574] font-medium">5条</p></div>
            </div>
            <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 cursor-pointer hover:bg-[#fff1e7] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#8dadce]/20 flex items-center justify-center"><span className="material-symbols-outlined text-[#41617f] text-[18px]">restaurant</span></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#25190c] text-xs truncate">张家的年夜饭传统</p>
                <p className="text-[10px] text-[#4d463b] truncate">爷爷：&quot;每年三十晚上那道红烧肉...&quot;</p>
              </div>
              <div className="text-right shrink-0"><p className="text-[9px] text-[#7f7669]">昨天</p><p className="text-[9px] text-[#c4a574] font-medium">12条</p></div>
            </div>
            <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 cursor-pointer hover:bg-[#fff1e7] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#bcf0b9]/30 flex items-center justify-center"><span className="material-symbols-outlined text-[#3b683d] text-[18px]">park</span></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#25190c] text-xs truncate">老宅门前的那棵枣树</p>
                <p className="text-[10px] text-[#4d463b] truncate">奶奶：&quot;孩子们最爱爬那棵树...&quot;</p>
              </div>
              <div className="text-right shrink-0"><p className="text-[9px] text-[#7f7669]">3天前</p><p className="text-[9px] text-[#c4a574] font-medium">8条</p></div>
            </div>
          </div>
        </section>

        {/* 加入对话 */}
        <section className="bg-gradient-to-br from-[#f6dec9] to-[#fce4ce] rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#735a30]/10 flex items-center justify-center"><span className="material-symbols-outlined text-[#735a30]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span></div>
            <div><p className="font-bold text-[#25190c] text-sm">加入对话</p><p className="text-[#4d463b] text-[10px]">和数字人爷爷奶奶聊聊天</p></div>
          </div>
          <div className="flex gap-2">
            <Link href="/chat-grandma" className="flex-1 text-center bg-white/80 backdrop-blur-sm text-[#735a30] py-3 rounded-xl text-xs font-semibold border border-[#d1c5b6]/20 active:scale-95 transition-transform block">和奶奶聊天</Link>
            <button onClick={() => showToast("爷爷的数据模型仍在构建的初期，暂无法发起聊天", "model_training")} className="flex-1 bg-[#735a30] text-white py-3 rounded-xl text-xs font-semibold active:scale-95 transition-transform shadow-md">和爷爷聊天</button>
          </div>
        </section>
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
