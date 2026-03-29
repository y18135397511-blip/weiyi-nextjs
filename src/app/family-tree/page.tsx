"use client";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function FamilyTreePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState({ x: -400, y: -300 });
  const dragStart = useRef({ x: 0, y: 0 });
  const posStart = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    posStart.current = { ...pos };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPos({ x: posStart.current.x + (e.clientX - dragStart.current.x), y: posStart.current.y + (e.clientY - dragStart.current.y) });
  };
  const handlePointerUp = () => setIsDragging(false);

  const Node = ({ name, img, x, y }: { name: string; img?: string; x: number; y: number }) => (
    <div className="tree-node absolute" style={{ left: x, top: y }}>
      <div className="w-14 h-14 rounded-full overflow-hidden border-3 border-white shadow-lg bg-[#f6dec9]">
        {img ? <img src={img} className="w-full h-full object-cover" alt={name} /> : <div className="w-full h-full flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined">person</span></div>}
      </div>
      <p className="mt-1 text-[10px] font-bold text-[#25190c] whitespace-nowrap">{name}</p>
    </div>
  );

  return (
    <PhoneFrame screenClassName="bg-[#fff8f4] flex flex-col overflow-hidden">
      <header className="app-header glass flex items-center justify-between px-4 py-3 shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-2"><Link href="/family" className="w-8 h-8 rounded-full bg-[#f6dec9] flex items-center justify-center text-[#735a30]"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link><div><h1 className="serif-title font-bold text-[#25190c] text-base">张氏家族树</h1><p className="text-[9px] text-[#7f7669]">拖动画布 · 双指缩放</p></div></div>
        <div className="flex gap-2"><button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[18px]">person_add</span></button><button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#735a30] shadow-sm"><span className="material-symbols-outlined text-[18px]">fullscreen</span></button></div>
      </header>
      <div className="canvas-wrapper flex-1">
        <div ref={containerRef} className={`canvas-container ${isDragging ? "grabbing" : ""}`} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
          {/* Generation 1 */}
          <Node name="张太爷" x={650} y={100} />
          <Node name="张太奶" x={750} y={100} />
          <div className="tree-line-h" style={{ left: 680, top: 128, width: 100 }}></div>
          <div className="tree-line-v" style={{ left: 730, top: 128, height: 60 }}></div>

          {/* Generation 2 */}
          <Node name="张爷爷" img="https://lh3.googleusercontent.com/aida-public/AB6AXuB5nAyXVfA1Iht6ZEMpPazjoMmyk09fRNPKRe8KDRp2C_6a12CAIBTqj3t1mSPlyJXbG6-bFzXOdtHxgeGby43-Qw0aE3HZPJb2ix8CcOwotJ-_x8O-dH5AXOl07OJETo0MxdOxAlBlj-udrA3uggTGvTDD-4zCJUkichN_Gh-5NPRFYrwC7avRmIQ17eZRCjTrbp0_Nu5QbKPDHemI74rXStxs6ZiJBbbsAJI_QOPBNR2T9kjQWnv-da_IaL7JNIW1AcSab9ZwAcCf" x={600} y={250} />
          <Node name="张奶奶" img="https://lh3.googleusercontent.com/aida-public/AB6AXuD4uIwATtaT3CCuPDGRI8gN65gwtZ2JVQVSq291wohKVZ0h2QFS-HKsuwFZwLXiRH71EW28C5-EufC0pWdac5VVtZLrBk_KOdci6FxwmfdyqxO6aZaqwOMzD5c948mPjM-5sXPLt4Qwt2Zsz4_OVxlGTOzt8Cw6b780R18rwOd7QMPos13zozNJZSRTiUyKr4OqV8pMn0lIAWlTtxi7LdDXCyIPw1o_3qUbafurXkszsPyyeKi9LaJdUpSwWBRKp5CEi96fSaQcut8y" x={750} y={250} />
          <div className="tree-line-h" style={{ left: 630, top: 278, width: 150 }}></div>

          {/* Generation 3 */}
          <div className="tree-line-v" style={{ left: 690, top: 278, height: 70 }}></div>
          <div className="tree-line-h" style={{ left: 520, top: 348, width: 340 }}></div>
          <div className="tree-line-v" style={{ left: 520, top: 348, height: 40 }}></div>
          <div className="tree-line-v" style={{ left: 690, top: 348, height: 40 }}></div>
          <div className="tree-line-v" style={{ left: 860, top: 348, height: 40 }}></div>

          <Node name="大伯" x={490} y={400} />
          <Node name="父亲" x={660} y={400} />
          <Node name="二叔" x={830} y={400} />

          {/* Generation 4 */}
          <div className="tree-line-v" style={{ left: 520, top: 428, height: 60 }}></div>
          <div className="tree-line-v" style={{ left: 690, top: 428, height: 60 }}></div>
          <div className="tree-line-v" style={{ left: 860, top: 428, height: 60 }}></div>

          <Node name="堂姐" x={490} y={530} />
          <Node name="我" x={630} y={530} />
          <Node name="弟弟" x={730} y={530} />
          <Node name="小乐" x={830} y={530} />

          {/* Legend */}
          <div className="absolute left-20 top-100 bg-white/80 backdrop-blur rounded-xl p-3 shadow-sm border border-[#d1c5b6]/20">
            <p className="text-[9px] font-bold text-[#4d463b] mb-2">图例</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#735a30]"></div><span className="text-[9px] text-[#4d463b]">已建档</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#d1c5b6]"></div><span className="text-[9px] text-[#4d463b]">待收录</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-[#d1c5b6]"></div><span className="text-[9px] text-[#4d463b]">血缘关系</span></div>
            </div>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
