"use client";
import PhoneFrame from "@/components/PhoneFrame";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export default function FamilyPage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[#735a30]" style={{ fontVariationSettings: "'FILL' 1" }}>family_history</span><h1 className="serif-title font-bold text-[#735a30] text-base">张氏家族传承馆</h1></div>
        <Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link>
      </header>
      <main className="px-4 space-y-6 pb-24 page-enter">
        <section onClick={() => window.location.href='/family-tree'} className="bg-[#fce4ce] rounded-2xl p-5 relative overflow-hidden cursor-pointer active:scale-95 transition-transform shadow-sm">
          <div className="absolute right-[-15px] top-[-15px] opacity-10"><span className="material-symbols-outlined text-[100px]">family_history</span></div>
          <h2 className="serif-title text-xl font-bold text-[#25190c] mb-1">探索张氏脉络</h2>
          <p className="text-[#4d463b] text-xs mb-3">查看已收录的 5 代成员与家族迁移史</p>
          <div className="flex items-center text-[#735a30] font-semibold text-sm"><span>进入家族树</span><span className="material-symbols-outlined ml-1 text-[18px]">account_tree</span></div>
        </section>

        <section className="space-y-3">
          <div className="flex justify-between items-end"><h3 className="serif-title text-base font-bold">家族成员</h3><Link href="/family-members" className="text-[#735a30] text-xs font-medium bg-[#fce4ce] px-2 py-1 rounded-full active:scale-90 transition-transform">查看全部 (12)</Link></div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
            {[
              { name: "张奶奶", stories: 42, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" },
              { name: "大伯", stories: 18, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf" },
              { name: "堂姐", stories: 7, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsQOfF_bLUusYO3nLjAUCRcTHfQxdQKIGmooCl-AwNZQOUTOmBIplskVRggKwUBlQ54SYn2KQ1z21l9SwIwEZg_SmgykrnTKLBbEKboipJL60f6LkDC4FZCAqVu0crcK3JMyxIeEUJfKvePy9go-vXM6CtTENkodjqwv2dt_Vk3na2bKUyE4KUaK-Z3rKzHNok1k2AJxY7zvEeDpsAWy5S34Ja1Uqcj4EnlYIHBZfmzqXaCT4R50ExYizgb2aSzB1uA6lA8XKIP2Ie" },
              { name: "小乐", stories: 3, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5CAbpjA5bc8Y0H5bH7b6ngbswvzyXNePP3fs9GZDd_8-1SN15cgTZrs2J4VnayzesneJ75UbNi-yuccyfDAbkBpQoB7IFHBqOXZ8JBPJRYZe7VRZlZU2Wklmt78dkYFD53EKUINssO-uv9nZId7V1O9UVFmMh61ZCYIU827MKt1sYRFzmb3VwlI84mxeL9e3JUMkOdfK2RyEE0XIhxKJJtUNX9pHpXUOPg0JZtC9QAWvQ1gVD8OW3JddX_NF3h2y2OBBbVO2uvPmq" },
            ].map((m) => (
              <div key={m.name} className="flex-shrink-0 w-24 bg-white rounded-xl p-3 text-center border border-[#d1c5b6]/15">
                <img className="w-14 h-14 rounded-full mx-auto object-cover mb-2 grayscale-[30%]" alt={m.name} src={m.img} />
                <p className="font-bold text-[#25190c] text-xs">{m.name}</p><p className="text-[#735a30] text-[9px] mt-0.5 font-semibold">{m.stories} 篇故事</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="serif-title text-base font-bold">家族故事流</h3>
          <div className="columns-2 gap-3 space-y-3">
            <div className="break-inside-avoid bg-[#f6dec9] rounded-xl overflow-hidden">
              <img className="w-full object-cover" alt="大家庭" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT6kqvtR5jMA-rslVGY7PWjCDZeAqKZd9eRZ_sSxKoebjHFKh-yBD-gexzHwRNODzQ2c_mJpySTzramwHi9G7Bmq8Jf4GqaDs3LXiOYoY4FJsdv2vadVpRFZFCH7KDu6fVNkulOZbmzL1Qu00XESMOsV-GT3ihlwUj0sqNTTYJJnhc_8PoAcjBXXZkReAfarbq5NTw2-EjuoHo2bMMCXR17IOy67_Ke5pThA3KPPAdnl2mlRrWqhOiBVqTotA0qpoQLObxaE5keFz5" />
              <div className="p-3 space-y-1"><span className="text-[9px] font-bold text-[#41617f] tracking-widest uppercase">1982 · 重聚</span><h4 className="serif-title text-xs font-bold leading-snug">那一年的除夕，我们在老宅的大枣树下...</h4></div>
            </div>
            <div className="break-inside-avoid bg-white rounded-xl overflow-hidden border border-[#d1c5b6]/15">
              <div className="p-3 space-y-1"><span className="text-[9px] font-bold text-[#3b683d] tracking-widest uppercase">传家宝</span><h4 className="serif-title text-xs font-bold leading-snug">爷爷亲手打磨的木雕镇纸，承载了三代的墨香。</h4><p className="text-[10px] text-[#4d463b]">张爷爷的故事分享</p></div>
              <img className="w-full object-cover h-24" alt="木雕" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyCDtPSgJkVunMgxHYDD2iXiOLmWRc5Yxk5L5UzcEg93GMDI5kEzcCwSxrQGX4KSwSG4pwRAaE8ugak9fd3qJZYPunVyeOuhQs8iTS2-iQ1GqG5BzqyCY3Zxl200Ltq4qFWYq1JFGYc4tde7jHYkfWbGkCWKUY-nanyn3GIxLzufp6Vicg7tY2b5PWDq14kIKpf81IeKJeDxm3kAUWHKT303NN_awOKLT9ftc6D_PoJBHIUaFzRM-HcnkfiCag-moPBa_gkaXmW_DL" />
            </div>
            <div className="break-inside-avoid bg-[#f6dec9] rounded-xl overflow-hidden">
              <img className="w-full object-cover" alt="面条" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt2IDvg0eLN9VGC40a_dhYgS9Y0GCvhMgtAiCFlFhynkFkH_Qzjcw0Vc23lppO6OXMMD5BVAyyz4vjBuMzuzJM6AVEG_QtgPmZbaiM9H5gx7mRjjhsgbk0_FrLiqnZgDWC_mCkreU_3bg2Ta7eFRUDCJAjdN9SiZexMxDiynlwAU2q_t3ioABL9iN8IRtrjqCXdI4__dYRRMIwmF9UW5TYBt1-vB7hH9dQhAMe89bxMJluRduJbziyb_-InUOv_ceSwtnsVMQa2EZ7" />
              <div className="p-3 space-y-1"><span className="text-[9px] font-bold text-[#41617f] tracking-widest uppercase">味蕾记忆</span><h4 className="serif-title text-xs font-bold leading-snug">张氏秘制炸酱面，每个张家人灵魂深处的味道。</h4></div>
            </div>
            <div className="break-inside-avoid bg-white rounded-xl p-3 border border-[#d1c5b6]/15">
              <span className="material-symbols-outlined text-[#735a30] mb-1">format_quote</span>
              <p className="serif-title text-xs italic text-[#4d463b] leading-relaxed">&quot;家，是所有故事的起点，也是所有思念的终点。&quot;</p>
              <div className="mt-2 text-[9px] font-bold text-[#25190c]">— 张氏家训第一章</div>
            </div>
          </div>
        </section>
      </main>
      <Link href="/collaboration" className="fixed" style={{ bottom: "100px", right: "30px", zIndex: 40 }}>
        <div className="flex items-center gap-2 bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white px-4 py-3 rounded-full shadow-lg"><span className="material-symbols-outlined text-[18px]">person_add</span><span className="font-bold text-xs">邀请家人</span></div>
      </Link>
      <BottomNav />
    </PhoneFrame>
  );
}
