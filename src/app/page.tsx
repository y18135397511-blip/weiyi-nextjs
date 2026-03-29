"use client";

import PhoneFrame from "@/components/PhoneFrame";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export default function HomePage() {
  return (
    <PhoneFrame>
      <AppHeader
        title="时光记录官"
        icon="history_edu"
        iconFill
        rightActions={
          <>
            <Link href="/search" className="text-[#735a30] w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#735a30]/10 transition-colors">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </Link>
            <Link href="/settings" className="text-[#735a30] w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#735a30]/10 transition-colors">
              <span className="material-symbols-outlined text-[20px]">settings</span>
            </Link>
          </>
        }
      />
      <main className="px-4 space-y-6 pb-24 page-enter">
        {/* Hero */}
        <section className="relative h-44 rounded-2xl overflow-hidden group cursor-pointer">
          <img alt="温暖老人" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBmPCMDibQrAmcZtn_j21q-T9HX8EsykV2fEN9ERcu3NWmGX5rO1bdlwCbsOUoKzCdVAQWsx7WKmH-TSbbq6LZluZiBYACpnajiJ8naC-bCf-L9qXZ8_01JwIwo6EPVFnndH7VYH7XikplJ8-l1SB2J5MUH0ReuecV8ysWIjD-AYoeH9iNARMgBmnygaGSuNk2wtNaoLPvRZ66WP7RdPTnlgDXdKLIlmGl362GkikEj7HvDCDKlMb0ntfq2vY3BJEdNpPFIQgefrhi" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#25190c]/80 via-transparent to-transparent flex flex-col justify-end p-5">
            <h2 className="serif-title text-white text-xl font-bold">记录人生故事</h2>
            <p className="text-white/80 text-xs mt-1">留给家人最珍贵的精神财富</p>
          </div>
        </section>

        {/* AI Card */}
        <section className="bg-white rounded-[20px] p-5 shadow-sm relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#c4a574]/20 rounded-full blur-3xl"></div>
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] flex items-center justify-center shrink-0 shadow-lg">
              <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="flex-1">
              <h3 className="serif-title text-[#25190c] font-semibold text-base mb-1">今天想聊聊小时候的故事吗？</h3>
              <p className="text-[#4d463b] text-xs leading-relaxed mb-4">您的AI时光助理已准备好聆听您的叙述，我们将为您整理成精美的数字篇章。</p>
              <Link href="/record-mode" className="inline-flex bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white px-5 py-2.5 rounded-xl font-semibold items-center gap-2 text-sm shadow-md active:scale-95 transition-transform">
                <span>开始记录</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 待完成故事 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="serif-title text-[#25190c] text-base font-bold">待完成的故事</h3>
            <Link href="/stories" className="text-[#735a30] text-xs font-medium">查看全部</Link>
          </div>
          <div className="space-y-3">
            <Link href="/story-detail" className="bg-[#fff1e7] rounded-xl p-3 flex items-center gap-3 hover:bg-[#ffead8] transition-colors block">
              <div className="w-10 h-10 rounded-lg bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">edit_note</span></div>
              <div><p className="font-bold text-[#25190c] text-sm">初入职场的第一份...</p><p className="text-[#4d463b] text-[10px] mt-0.5">3天前更新 · 剩余15%</p></div>
            </Link>
            <Link href="/story-detail" className="bg-[#fff1e7] rounded-xl p-3 flex items-center gap-3 hover:bg-[#ffead8] transition-colors block">
              <div className="w-10 h-10 rounded-lg bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">edit_note</span></div>
              <div><p className="font-bold text-[#25190c] text-sm">那年冬天的滑雪之旅</p><p className="text-[#4d463b] text-[10px] mt-0.5">1周前更新 · 剩余40%</p></div>
            </Link>
          </div>
        </section>

        {/* 家庭动态 */}
        <section className="space-y-4">
          <h3 className="serif-title text-[#25190c] text-base font-bold">家庭动态</h3>
          <div className="space-y-5 relative">
            <div className="absolute left-5 top-4 bottom-4 w-0.5 border-l-2 border-dashed border-[#d1c5b6]/30"></div>
            <div className="relative flex gap-3 pl-0.5">
              <div className="relative z-10 w-10 h-10 rounded-full ring-3 ring-[#fff8f4] overflow-hidden shrink-0">
                <img alt="弟弟" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp89XMEiwjpZ5JcJ7z4yJS05fm0q6ZQTUXb9QhkT5ZYoKjlUcvwD1GNOVwdiDPCe5k1PbV0xtXxF5Kdw_C56IXbBA2SvG20bdTaSIoQj3bCGol2w42tYQ7b1iyD0gTmgcBV0KQkIf0wvjwtAduos-NF-qljk0AHG6JFX7b96veC-Dx01PCg0_O_CBWylmTdFf1A-SEjvEQwzHYbYOKUe6uC_saxaJGkvnrkHYDmsgsB7_71SkvhRB4D5oVRRNHltnhmIlukNLvdbN-" />
              </div>
              <div className="bg-[#f6dec9]/40 rounded-xl p-3 flex-1">
                <p className="text-xs"><span className="font-bold text-[#25190c]">弟弟</span> 补充了 <span className="text-[#735a30] font-medium">爷爷的参军故事</span></p>
                <p className="text-[10px] text-[#4d463b] mt-1 italic opacity-75">&quot;补充了那张立功证书的照片。&quot;</p>
                <p className="text-[9px] text-[#7f7669] mt-2">1小时前</p>
              </div>
            </div>
            <div className="relative flex gap-3 pl-0.5">
              <div className="relative z-10 w-10 h-10 rounded-full ring-3 ring-[#fff8f4] overflow-hidden shrink-0">
                <img alt="小张" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHsXYb_4qAofDnO3ApmRS_FAmo1XZBk7sHDGRjsJ0dMuuTvetKN6qQVwASidHQxodTvLjfwrd_3gCWVGkdkYuT5ZSNLJ2Px9Kq6kxxcYEKwM-P8rxezJT2Aex3wqshZKu1oV1hj994gaVVBAD2Zmj5EoVbh8fxDgtws6I8AP2MxB7V4x4OW-TmutmwdVSBmTx7bE-z-2XEG6-8vj7NC5Mk9Ov3L_wKjs2zcg6JrW5jw9-INqtjEGSH2OTtqHoSTBAKnghNronshl7j" />
              </div>
              <div className="bg-[#f6dec9]/40 rounded-xl p-3 flex-1">
                <div className="flex items-center gap-1">
                  <p className="text-xs"><span className="font-bold text-[#25190c]">小张</span> 赞了您的 <span className="text-[#735a30] font-medium">童年往事</span></p>
                  <span className="material-symbols-outlined text-[#ba1a1a] text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
                <p className="text-[9px] text-[#7f7669] mt-2">5小时前</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
