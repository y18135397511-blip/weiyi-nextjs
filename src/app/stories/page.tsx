"use client";

import PhoneFrame from "@/components/PhoneFrame";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export default function StoriesPage() {
  return (
    <PhoneFrame>
      <AppHeader title="人生故事册" backHref="/" rightActions={<Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link>} />
      <main className="px-4 pb-24 page-enter">
        {/* Search */}
        <div className="relative mt-2 mb-6">
          <span className="absolute inset-y-0 left-3 flex items-center text-[#4d463b]/50"><span className="material-symbols-outlined text-[18px]">search</span></span>
          <input className="w-full bg-white border-none rounded-xl py-3 pl-10 pr-4 text-sm placeholder:text-[#4d463b]/40 focus:ring-2 focus:ring-[#735a30]/20 shadow-sm" placeholder="搜索珍贵的记忆..." type="text" />
        </div>
        <div className="flex items-center gap-2 mb-6 text-[#735a30]">
          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
          <span className="font-semibold text-xs tracking-wider">按时间顺序排列</span>
          <div className="h-px bg-[#d1c5b6]/30 flex-1 ml-3"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Story 1 */}
          <Link href="/story-detail" className="block">
            <div className="rounded-xl overflow-hidden shadow-sm group cursor-pointer">
              <div className="relative aspect-[3/4]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="青葱岁月" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB81joihyTAFM547i3qrHpBf4GgaSH6oNd4Ns0AjBaOGmH_fARvy-CtEvoKxi8AZxUDS9GJOq4VFgc4g50mVF4NGUT2AgUYk3E_FNkSY57DOhSowcFlC_3WBHJiOv6AOCi9XzBB8Ve0nI6_tbOGRJppg2H896sy5rKVHuU7Knx-aA46zrFUx6NGZJVjaO_bVTxqHW58KrWZUyb4LlM4ECgUsaydO9AhIYRQZuc2r0XgJJE5aKCoybVurqLta2p8YO_3qBBahe1xPXMa" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute bottom-2 left-2 bg-[#735a30]/90 text-white px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider">1972-1985</span>
              </div>
              <div className="p-3 bg-white space-y-1">
                <h2 className="serif-text text-sm font-bold leading-tight">青葱岁月：山间的呼唤</h2>
                <p className="text-[#4d463b] text-[10px] line-clamp-2">那些年在林场工作的日子，风里带着松脂的清香。</p>
                <div className="pt-2">
                  <div className="flex justify-between text-[8px] mb-0.5 text-[#4d463b]/70"><span>记录进度</span><span>85%</span></div>
                  <div className="h-1 w-full bg-[#f6dec9] rounded-full"><div className="h-full bg-[#735a30] rounded-full" style={{ width: "85%" }}></div></div>
                </div>
              </div>
            </div>
          </Link>

          {/* Story 2 */}
          <Link href="/story-detail" className="block mt-6">
            <div className="rounded-xl overflow-hidden shadow-sm group cursor-pointer">
              <div className="relative aspect-[3/4]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="城市记忆" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcy2L8kFbLN3ngELX5h_mAWwA8MSDV2Ak5UbrlcMfYapQVprnk1KWg2PqgZZJwAYIrzWTmrDw1R70f7DGfwHqFWhje9Bdo1dKju35ZS3fAA-wegCTYx-lMYUJ1jU1fn1RI2Gdj0qPSGDwDgYj1eYKGNZZo5b1V5HBXvOWjz55VWMz3nofuV31eiNYQSnzo6uodxqQxgMA2wqj4fABP1Qn4HDPbxkZFWFNUGj3O-93LFwPR_3Y8B-8WF_ChS-8U0hCvEasd4-tfLhLg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute bottom-2 left-2 bg-[#735a30]/90 text-white px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider">1986-2000</span>
              </div>
              <div className="p-3 bg-white space-y-1">
                <h2 className="serif-text text-sm font-bold leading-tight">城市记忆：镜头下的变迁</h2>
                <p className="text-[#4d463b] text-[10px] line-clamp-2">用第一台海鸥相机记录下街道的每一次扩建。</p>
                <div className="pt-2">
                  <div className="flex justify-between text-[8px] mb-0.5 text-[#4d463b]/70"><span>记录进度</span><span>40%</span></div>
                  <div className="h-1 w-full bg-[#f6dec9] rounded-full"><div className="h-full bg-[#735a30] rounded-full" style={{ width: "40%" }}></div></div>
                </div>
              </div>
            </div>
          </Link>

          {/* Story 3 */}
          <Link href="/story-detail" className="block">
            <div className="rounded-xl overflow-hidden shadow-sm group cursor-pointer">
              <div className="relative aspect-square">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="传承" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZZl0wIvYxbq1WZ5nFrYQHccPooNqMSpFjml6aqTUz3WaG5bLYSeIBJA-0e7GJ4j6AkHsxYrcnjPNNb8jHQxsVFa0ZSjKjdUbRy8ZulvVG4bAzU2Qm8ZlaJhvf5f3325s6hQXEoZKwIAUftF-XitXogxbDsiuLAAHN2SjnaScAm06Cu5zX_6UQt9A3O2mDQV4jDU3ark3WhSrWC_scrlbQIcDCLDPRJu3J99PSITUbO6GXa8vj4WJx7IwlWc1yT6veFANNKRahkMs2" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute bottom-2 left-2 bg-[#3b683d]/90 text-white px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider">已完成</span>
              </div>
              <div className="p-3 bg-white space-y-1">
                <h2 className="serif-text text-sm font-bold leading-tight">传承：三代人的茶香</h2>
                <p className="text-[#4d463b] text-[10px] line-clamp-2">从祖父那学来的泡茶手艺。</p>
                <div className="pt-2"><div className="h-1 w-full bg-[#f6dec9] rounded-full"><div className="h-full bg-[#3b683d] rounded-full" style={{ width: "100%" }}></div></div></div>
              </div>
            </div>
          </Link>

          {/* Add New */}
          <Link href="/record-mode" className="block mt-6">
            <div className="aspect-[3/4] rounded-xl border-2 border-dashed border-[#d1c5b6]/40 flex flex-col items-center justify-center gap-3 hover:bg-[#fff1e7] transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-2xl">add</span></div>
              <p className="serif-text text-sm text-[#4d463b]">开启新篇章</p>
            </div>
          </Link>
        </div>
      </main>

      {/* FAB */}
      <Link href="/record-mode" className="fixed" style={{ bottom: "100px", right: "30px", zIndex: 40 }}>
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-xl">edit_note</span>
        </div>
      </Link>

      <BottomNav />
    </PhoneFrame>
  );
}
