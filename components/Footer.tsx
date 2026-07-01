"use client";

import { Instagram, Youtube, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-forest-dark text-washi/70 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <p className="font-mincho text-2xl text-washi tracking-widest2 mb-4">遠州森乃茶</p>
            <p className="text-sm leading-8 text-washi/50 max-w-sm">
              淹れる時間も、味わいのひとつ。静岡県森町の茶葉を、丁寧に届けるブランドです。
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest2 text-gold-light mb-5">Navigate</p>
            <ul className="space-y-3 text-sm text-washi/50">
              <li><a href="#story" className="hover:text-washi transition-colors">ブランドストーリー</a></li>
              <li><a href="#simulator" className="hover:text-washi transition-colors">味シミュレーター</a></li>
              <li><a href="#kits" className="hover:text-washi transition-colors">Kit一覧</a></li>
              <li><a href="#teas" className="hover:text-washi transition-colors">茶葉一覧</a></li>
              <li><a href="#faq" className="hover:text-washi transition-colors">よくある質問</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-widest2 text-gold-light mb-5">Contact</p>
            <div className="flex items-center gap-4 mb-6">
              <a href="#" aria-label="Instagram" className="hover:text-gold-light transition-colors">
                <Instagram size={18} strokeWidth={1.4} />
              </a>
              <a href="#" aria-label="X" className="hover:text-gold-light transition-colors">
                <Twitter size={18} strokeWidth={1.4} />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-gold-light transition-colors">
                <Youtube size={18} strokeWidth={1.4} />
              </a>
              <a href="#" aria-label="Mail" className="hover:text-gold-light transition-colors">
                <Mail size={18} strokeWidth={1.4} />
              </a>
            </div>
            <p className="text-xs text-washi/40 leading-6">
              静岡県周智郡森町<br />info@enshu-morinocha.jp
            </p>
          </div>
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-washi/35">
          <p>© 2026 Enshu Morinocha. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-washi/60 transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-washi/60 transition-colors">特定商取引法に基づく表記</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
