"use client";
import PhoneFrame from "@/components/PhoneFrame";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export default function CollaborationPage() {
  return (
    <PhoneFrame>
      <header className="app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50"><div className="flex items-center gap-2"><Link href="/family" className="text-[#735a30]"><span className="material-symbols-outlined">arrow_back</span></Link><h1 className="serif-title font-semibold text-[#735a30] text-base">家庭协作</h1></div><Link href="/settings" className="text-[#735a30]"><span className="material-symbols-outlined">settings</span></Link></header>
      <main className="px-4 pb-24 space-y-8 page-enter">
        <section className="bg-[#fff1e7] rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden">
          <div className="mb-4"><div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#735a30] to-[#c4a574] flex items-center justify-center text-white shadow-xl"><span className="material-symbols-outlined text-3xl">account_tree</span></div></div>
          <h2 className="serif-title text-xl font-bold mb-1">数字家族树</h2><p className="text-[#4d463b] text-xs max-w-[250px] mb-4">追本溯源，连接过去与未来。点击进入可视化家族脉络。</p>
          <div className="flex -space-x-2 mb-3">
            {["https://lh3.googleusercontent.com/aida-public/AB6AXuBsBuFQjlPblo8MKeZBj8KFfC72o24qulU-P838g2K-xpWcBSjMZc0bZUPa4LEBHmtoIwS6KOK4dqV0NEoozYiZszY3T-Mw5zA4qhxPji2h2Z9hKJ26MrvimfQ-_gpKneQEEmOcdUB3FXmwcs5Sc1N-X0Ls-WCMltR0hIUyPVslEpVqxsc_O_A-6sp3AgjhrpA_hMDk1arLrJc3DKKH7SQTItawU1bgYAsNqn7AAMV5nXDVZhZuvYO6f7vqGwWmKT4D7GFF_CseFM_p","https://lh3.googleusercontent.com/aida-public/AB6AXuCXsnEGkog_Fu-2CyYsuur_Gzs6f3oqrcuEahR6wQuyxwnaMWxmCVwgErU3_u1L-WfJvkw5g0BktTAEjZALXIbDWOWAUElEpPwATRur49LwvfUg_dkW2tk2KcXlvmE-h04iIRXy6UjTYoO0GqpIeaUlhLHb-v3n3-B7JBwdMjmxkZUwsylG3lxqLrI-Q5iA3rIYc3e-qnd7unop8Z-rzB6jfhC_lyHIXzC1O4o--w9XyvOzNdP5VpqgPPMyscPtYjy42NbUFxi1Ndoq","https://lh3.googleusercontent.com/aida-public/AB6AXuBvS7BxA0dF_62xs_vfscAnLcWo_gHQOmMJs_Yb7ZVTGTSOhtgYMFlvEVCZXvokkehZ-BtMko1Y6N3vN8Kz8nZEowv-6kke7QXop36k9gMkju-3MEVgY6A_GHNqAg3ra6Ggi1V3IN8Q6aPMg5WKmm9okqkzJZUhQCf_-sHxaT_ml-lagdwrCJXRI-s26thUZRnup2aMB4voCFH6JW6sUg1EDKRIFwUgMie1Jk9a3qAv6Ho4ET2qV14Kb1Ez7Xc8hfZQb9LHrTEMmxUK"].map((s,i) => <img key={i} className="w-8 h-8 rounded-full border-2 border-[#fff1e7] object-cover" alt="" src={s} />)}
            <div className="w-8 h-8 rounded-full border-2 border-[#fff1e7] bg-[#c4a574] flex items-center justify-center text-[8px] font-bold text-white">+12</div>
          </div>
          <Link href="/family-tree" className="inline-block px-5 py-2 rounded-full border border-[#735a30]/20 text-[#735a30] text-sm font-medium hover:bg-[#ffead8] active:scale-95 transition-all">查看完整树谱</Link>
        </section>
        <section>
          <div className="flex justify-between items-end mb-5"><div><h3 className="serif-title text-base font-bold">家庭成员</h3><p className="text-xs text-[#4d463b]">当前共有 5 位家庭成员在线协作</p></div><span className="text-[#735a30] text-xs font-medium">管理权限</span></div>
          <div className="space-y-3">
            {[{name:"林清泉",role:"我",tag:"管理员",img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAw7UQLAMtUMvMn8ysFzNPeqUNzPsYnvYBqaPGot2DwPejr0vKkexGVu7JhhFTJMnbLTfJoDu68mUVNbqnEj6EsFFDHc7pBFmI5GQfDblx1nfn0kqFBdffeujrwWExXPgVHScRK8hnco_5UYs7W0yKdcwyQnVKrfDOi1My2kmTX6vGFvQNdVQdGOGw4dcAfuJtZ8lDuVQ7YzbVtqq2t1YwRlikuqur4Es6OrnfrWnzgjyvFNfCGWwEytMOM9rrL0Yr21apMs-e2XBFO",online:true},{name:"林小弟",role:"弟弟",img:"https://lh3.googleusercontent.com/aida-public/AB6AXuCixqbWlQ3Uv3h6O5_HOqIbUOgUsADA3kzYyvjDGEKPOmvFNayzitIiwzn2IOgNFF-MShw0_oa504XmP-u7FKCXJLLyKSIhywHBfnK2SEOGUZEsxIUsQu4JuK9yKS7QP-rXxvPv6BK9vAu2bB_NwjoXa7IwJVNeHYEwQEBIxjCSd6KYlbVzoPvcGuKO24bdyhqIedXj1AmQq-Ym-GfrHgAv3Jp_rB1EPeanTJ8YANU3YXT0PWrAldX7AQY8zM2vhAyw1rQXN9_dWWoF"},{name:"林建国",role:"二叔",img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAKgGp8U37oEQS7W199-cqXZMk9O9JxPYeMlswXdaPyIqq8pqcqmQYp17TmJMYyF7Pw6COVLZS-e9ruIYBT-BimbCIzPOAta0qiKKSj_omqO08byaKv7RaILL2Y3YY_fvINXyDezg1OW9fAKSs4FRmXJYIFtxvD8aQqQYhSStNxI8AyHOrkTRatjntpINqX_wiCB_uvyA8ICUTjNWBajg6ff_LV-2FkJitZzP--etByDQx16W90VNpcHNnHxclKvK0lZM1FcaqAv_Bw"},{name:"苏美玲",role:"小婶子",img:"https://lh3.googleusercontent.com/aida-public/AB6AXuCB8GRSsemW3XRCT80l8OTVb8T1jwf7HxiGt2X5BIDIiCVSO1kYi91Vzz6sFNi2Vml897n___uwpcXYXHNt-Gijz2P4pvODMffzqtvEewLqA5s7STsJYna10T7CODvMiZINIk1tULLReExjg30ESdcQ6oELAkGYpdN_Bb1oezwmeqWZYSdDs8dzHoxz7_0UbAtF2lJQiMjUpRFdzYWjUeZ1qO4XE5vuqpYGoa5ERdwviG01vMND6XNqkcQ8EUKzRYZzfBLAT5nDqHfc"}].map(m => (
              <div key={m.name} className="bg-white rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3"><div className="relative"><img className="w-12 h-12 rounded-full object-cover" alt={m.name} src={m.img} />{m.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#3b683d] rounded-full border-2 border-white"></div>}</div><div><div className="flex items-center gap-2"><span className="font-bold text-sm">{m.name}</span>{m.tag && <span className="px-1.5 py-0.5 rounded bg-[#3b683d]/10 text-[#3b683d] text-[9px] font-bold">{m.tag}</span>}</div><span className="text-xs text-[#4d463b]">角色：{m.role}</span></div></div>
                <span className="material-symbols-outlined text-[#d1c5b6]">more_vert</span>
              </div>
            ))}
          </div>
        </section>
        <div className="px-1"><button className="w-full bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"><span className="material-symbols-outlined">person_add</span>邀请家人加入</button><p className="text-center text-[10px] text-[#4d463b] mt-3 opacity-70">邀请链接 24 小时内有效，支持通过微信或短信分享</p></div>
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
