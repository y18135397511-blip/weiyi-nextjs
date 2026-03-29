"use client";
import PhoneFrame from "@/components/PhoneFrame";
import { useToast } from "@/components/Toast";
import Link from "next/link";
import { useState } from "react";

export default function StoryDetailPage() {
  const { showToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-4 py-3 sticky top-0 z-50 overflow-visible">
        <Link href="/stories" className="w-8 h-8 rounded-full bg-white/50 backdrop-blur flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
        <h1 className="serif-title font-semibold text-[#735a30] text-base">故事详情</h1>
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white flex items-center gap-1 px-3 py-1.5 rounded-full shadow-md active:scale-95 transition-transform"><span className="material-symbols-outlined text-[16px]">edit</span><span className="text-xs font-bold tracking-wide">编辑</span></button>
          {menuOpen && (
            <div className="absolute right-0 top-12 w-[140px] bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_8px_30px_rgba(37,25,12,0.12)] border border-[#d1c5b6]/20 py-2 z-[60]">
              <Link href="/record" className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#25190c] hover:bg-[#fff8f4] transition-colors block"><span className="material-symbols-outlined text-[16px] text-[#735a30]">edit_note</span>修改故事</Link>
              <Link href="/video-import" className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#25190c] hover:bg-[#fff8f4] transition-colors block"><span className="material-symbols-outlined text-[16px] text-[#735a30]">movie_creation</span>回忆视频</Link>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#25190c] hover:bg-[#fff8f4] transition-colors text-left"><span className="material-symbols-outlined text-[16px] text-[#735a30]">picture_as_pdf</span>导出收藏</button>
              <div className="h-px bg-[#d1c5b6]/20 my-1 mx-3"></div>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#ba1a1a] hover:bg-[#fff8f4] transition-colors text-left"><span className="material-symbols-outlined text-[16px]">delete</span>删除故事</button>
            </div>
          )}
        </div>
      </header>
      <main className="pb-24 page-enter">
        <section className="relative h-[280px] w-full overflow-hidden">
          <img className="w-full h-full object-cover" alt="golden wheat field" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO74KHfcaqUN3YqApMop36WA4azQF1_rvVItXMWlq2Q60KyggEJ63GilSt5GrVuuk2CndCLAWAH82xHgdjdKRkBKmXt7yXeO0w9CR9f1XDauct62mNa6sjlCcV8Iq3a0B47RXrYKYGNlz4SlSIP0XDSbxHWa7erOyiV4I21BfVWYwo3VIAC4G3gU5pH4pwaB92lmEejexhFc20RhX8hPtf0H_nZQtBTBDXQRCtdgZd53jDUAC3rpgzSmGeBfcbYUi3MCh4CCDiXo__" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f4] via-[#fff8f4]/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-5">
            <h2 className="serif-title text-2xl font-bold text-[#25190c] leading-tight">那段激情燃烧的岁月</h2>
            <div className="flex items-center gap-3 text-[#4d463b] text-xs font-medium mt-2"><span>1972年 · 辽宁大连</span><span className="w-1 h-1 rounded-full bg-[#d1c5b6]"></span><span>记录人：林国强</span></div>
          </div>
        </section>
        <div className="px-5 space-y-6 mt-4">
          <div className="flex flex-wrap gap-2">
            {["#当兵", "#70年代", "#奋斗"].map(t => <span key={t} className="px-3 py-1 rounded-full bg-[#fce4ce] text-[#4d463b] text-xs font-medium">{t}</span>)}
          </div>
          <div className="bg-[#f6dec9] rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10"><span className="material-symbols-outlined text-4xl">auto_awesome</span></div>
            <div className="flex items-center gap-2 mb-3 text-[#735a30]"><span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span><span className="text-[10px] font-bold uppercase tracking-widest">AI 智慧提炼</span></div>
            <p className="serif-title text-sm italic text-[#4d463b] leading-relaxed">&quot;这不仅是一个士兵的成长史，更是一代人将青春奉献给大地的壮丽诗篇。从青涩的渔村少年到坚毅的戍边战士，字里行间流淌着对理想的纯粹坚守。&quot;</p>
          </div>
          <div className="bg-[#fff1e7] rounded-xl p-4 border border-[#d1c5b6]/10">
            <p className="text-[9px] uppercase tracking-widest text-[#7f7669] mb-3">章节进度</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-[#735a30]"></div><span className="text-sm font-medium">参军入伍</span></div>
              <div className="flex items-center gap-3 opacity-40"><div className="w-2 h-2 rounded-full bg-[#7f7669]"></div><span className="text-sm font-medium">边境建设</span></div>
              <div className="flex items-center gap-3 opacity-40"><div className="w-2 h-2 rounded-full bg-[#7f7669]"></div><span className="text-sm font-medium">荣归故里</span></div>
            </div>
          </div>
          <article className="space-y-5 text-sm leading-[2] text-[#25190c]">
            <p>那是1972年的初冬，大连港的雾气还没有散去。我背着那个洗得发白的黄挎包，胸前戴着一朵大红花，站在闷罐车厢的门口。父亲没有说话，只是往我手里塞了一个煮鸡蛋。在那段岁月里，鸡蛋是奢侈品，更是一个父亲能给儿子的全部嘱托。</p>
            <div className="flex flex-col items-center py-4">
              <div className="relative group w-full">
                <div className="absolute inset-0 bg-[#735a30]/5 -rotate-1 rounded-lg"></div>
                <div className="relative bg-white p-3 shadow-lg rotate-1 border border-[#d1c5b6]/20">
                  <img className="w-full grayscale brightness-90 contrast-125 sepia-[.3]" alt="vintage portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtZCgGQ-RH-qXlEZddKa8Zm0z1icim1bzz8BjTNqyJIhiFD4yFHtEzAkGwUvyqvwtMMFA1YsMguWTNrWxe0Tr6HflhXMk6h93kHHvytW4IvcqPpyt0UPn0QIYFKl-_yxDB-QPFenjPwNT_bVGM6hE3M06TuBhOdCs37U-f_tOacpVxyoo_WAaEPgweF1Qi4Z2yNK9tX_yUqzqfJpDfddQMolTQOssUhJnjg4BksCWzZxM69Bj7b5eV4ayMkPjJUB6TTP7b29q6XBvM" />
                  <p className="mt-2 serif-title text-center text-[10px] text-[#4d463b]/60 italic">1973年春，于黑龙江生产建设兵团留念</p>
                </div>
              </div>
            </div>
            <p>火车在轨道上咣当、咣当响了三天三夜。我们这些从城里出来的孩子，第一次见到北国那望不到头的荒原。那时候心里没觉得苦，只觉得身上那身橄榄绿沉甸甸的，是责任，也是勋章。</p>
            <div className="h-8 flex items-center justify-center opacity-20"><div className="w-16 h-px bg-[#25190c]"></div><span className="mx-3 material-symbols-outlined text-[14px]">history_edu</span><div className="w-16 h-px bg-[#25190c]"></div></div>
            <p>记忆里最深刻的是那次抗洪。洪水像野兽一样冲过来，我们排成一排，手挽着手跳进齐腰深的泥水里，用身体筑起一道人墙。那一刻，没有人退缩。</p>
          </article>
          <div className="flex items-center justify-between border-t border-[#d1c5b6]/20 pt-6">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-3 border-[#fff8f4] object-cover" alt="portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYmkowigHwwrAhQfIU5yG-4Ojk61O9C8EmtmxdNK93wX2bPgb3RNvzxXKydXaOheOWGujX_cJmsNNu0Wtn2PZ-CiwmZIONVZhzMhQlkuFvbWbfrtLtGXnYkQMfLZSZzPKLZfDka6KsH1kzvWM_Z-Lqv1yGKYFt7EMzPuNIz47DgH4Qa2thqnCFDIrHWMKeOzEuhnulU2IlUmgWPgeFOHtXDv_PAsL8kCMSmqqOfJHObxwAJtyqfZLQpRRFvFqpdNk9Eamqypk2D4No" />
              <img className="w-10 h-10 rounded-full border-3 border-[#fff8f4] object-cover" alt="portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByE76Z8G6AeTVxKUPo-A1JXyu8UiMGlHad4975o2mB-SOTtwz-p4CxNiqJazLGkk0TCNZ_BQyXmR2oCNjEJ6tN_7C1066ybfLqkDSpIHLbcl1j0jnWw4iAlTwuKgA2fgshs5Ksm25HFXch2LpOgO9wRAsUlnG9WvzQP7JWhKffDLFJSAp_BXRMW5u5TK-b4R0AgtqLpW9NffV5QZJE0ADkTRb809d5SKKQTYltGREPK8ENVctpF3qc604ViuK0qJkvAi5l99EzjyjJ" />
              <div className="w-10 h-10 rounded-full border-3 border-[#fff8f4] bg-[#f6dec9] flex items-center justify-center text-[10px] font-bold text-[#735a30]">+8</div>
            </div>
            <div className="text-right"><p className="text-[10px] text-[#4d463b] mb-0.5">下一篇章</p><a className="serif-title text-sm text-[#735a30] font-medium" href="#">《初见你时的柳树下》</a></div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-50 glass shadow-[0_-8px_30px_rgba(37,25,12,0.06)] rounded-t-[24px]">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => showToast("已加入我的点赞", "favorite")} className="flex items-center gap-1.5 text-[#4d463b] hover:text-[#e91e63] transition-colors active:scale-95"><span className="material-symbols-outlined text-[20px]">favorite</span><span className="text-xs font-medium">128</span></button>
            <button onClick={() => showToast("评论功能即将上线", "chat_bubble")} className="flex items-center gap-1.5 text-[#4d463b] hover:text-[#735a30] transition-colors active:scale-95"><span className="material-symbols-outlined text-[20px]">chat_bubble</span><span className="text-xs font-medium">24</span></button>
          </div>
          <button onClick={() => showToast("已复制分享链接！快去分享给家人吧", "share")} className="px-5 py-2.5 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white text-sm font-medium flex items-center gap-2 shadow-lg active:scale-95 transition-transform"><span className="material-symbols-outlined text-sm">share</span>分享给家人</button>
        </div>
      </div>
    </PhoneFrame>
  );
}
