// Minh họa trực quan (SVG) cho từng từ vựng tiếng Thái — không dùng bản dịch tiếng Việt
window.ThaiVisuals = (() => {
  const numVisual = (n) => {
    const dots = Array.from({ length: n }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 28 + col * 16;
      const cy = n > 5 ? 58 + row * 16 : 66;
      return `<circle cx="${cx}" cy="${cy}" r="5" fill="#d97706"/>`;
    }).join("");
    return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="10" y="6" width="100" height="78" rx="14" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <text x="60" y="42" text-anchor="middle" font-size="32" font-weight="800" fill="#1c1d21">${n}</text>
      ${dots}
    </svg>`;
  };

  const SVGS = {
    // Greetings
    v1: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="45" r="36" fill="#e0f2fe"/>
      <path d="M52 68 L60 32 L68 68 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
      <path d="M44 68 Q60 52 76 68" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <circle cx="60" cy="24" r="6" fill="#fbbf24"/>
      <path d="M30 30 L36 34 M90 30 L84 34 M60 10 L60 15" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    v2: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="46" r="36" fill="#fee2e2"/>
      <path d="M60 72 C36 56 28 38 40 26 C48 18 58 24 60 32 C62 24 72 18 80 26 C92 38 84 56 60 72 Z" fill="#ef4444"/>
      <path d="M54 58 L60 38 L66 58 Z" fill="#fff" opacity="0.85"/>
    </svg>`,
    v3: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="46" r="34" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <path d="M44 38 Q48 34 52 38 M68 38 Q72 34 76 38" stroke="#1c1d21" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 58 Q60 50 70 58" stroke="#1c1d21" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M84 22 Q88 30 84 34 Q80 30 84 22 Z" fill="#38bdf8"/>
    </svg>`,
    v4: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="46" r="34" fill="#e6f7ee" stroke="#0f9d58" stroke-width="2.5"/>
      <circle cx="48" cy="40" r="3.5" fill="#1c1d21"/>
      <circle cx="72" cy="40" r="3.5" fill="#1c1d21"/>
      <path d="M46 54 Q60 66 74 54" stroke="#0f9d58" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,
    v5: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="52" cy="46" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="43" cy="42" r="3" fill="#1c1d21"/>
      <circle cx="61" cy="42" r="3" fill="#1c1d21"/>
      <path d="M43 54 Q52 60 61 54" stroke="#0284c7" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="92" y="42" font-size="34" font-weight="800" fill="#d97706">?</text>
    </svg>`,
    v6: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="36" cy="45" r="24" fill="#e6f7ee" stroke="#0f9d58" stroke-width="2.5"/>
      <path d="M25 45 L33 53 L48 36" stroke="#0f9d58" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="84" cy="45" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
      <path d="M75 36 L93 54 M93 36 L75 54" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,
    v7: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="40" r="22" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
      <rect x="52" y="60" width="16" height="12" rx="3" fill="#94a3b8"/>
      <path d="M60 8 L60 14 M28 24 L34 28 M92 24 L86 28 M24 44 L31 44 M96 44 L89 44" stroke="#eab308" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    // Numbers
    n1: numVisual(1),
    n2: numVisual(2),
    n3: numVisual(3),
    n4: numVisual(4),
    n5: numVisual(5),
    n6: numVisual(6),
    n7: numVisual(7),
    n8: numVisual(8),
    n9: numVisual(9),
    n10: numVisual(10),

    // Food
    f1: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="54" rx="34" ry="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <ellipse cx="60" cy="52" rx="22" ry="10" fill="#fde68a"/>
      <path d="M46 34 Q44 24 48 18 M60 32 Q58 22 62 16 M74 34 Q72 24 76 18" stroke="#9ca3af" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`,
    f2: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M42 20 L78 20 L72 76 L48 76 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
      <path d="M45 38 L75 38 L71 74 L49 74 Z" fill="#38bdf8" opacity="0.8"/>
      <path d="M66 10 L58 46" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    f3: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="46" r="32" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <path d="M44 38 L50 34 L54 40 M66 40 L70 34 L76 38" stroke="#1c1d21" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M46 54 Q60 66 74 54" stroke="#1c1d21" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M60 59 Q66 70 60 72 Q54 70 60 59 Z" fill="#ef4444"/>
    </svg>`,
    f4: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M40 62 C44 36 68 24 84 26 C80 48 64 68 40 62 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <path d="M84 26 Q90 18 96 20" stroke="#16a34a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M30 42 Q26 28 36 22 Q34 32 40 34" fill="#f97316"/>
    </svg>`,
    f5: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="48" r="28" fill="#f3f4f6" stroke="#9ca3af" stroke-width="2.5"/>
      <circle cx="60" cy="48" r="18" fill="none" stroke="#d1d5db" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M24 38 L24 60 M20 38 L20 46 M28 38 L28 46" stroke="#6b7280" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M96 38 L96 60" stroke="#6b7280" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    f6: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="34" y="14" width="52" height="62" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
      <path d="M44 28 H76 M44 40 H76 M44 52 H64" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="76" cy="62" r="10" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
    </svg>`,

    // Travel
    t1: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M18 24 L46 16 L74 26 L102 18 L102 68 L74 76 L46 66 L18 74 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <path d="M60 18 C50 18 44 26 44 34 C44 46 60 60 60 60 C60 60 76 46 76 34 C76 26 70 18 60 18 Z" fill="#ef4444"/>
      <circle cx="60" cy="34" r="6" fill="#fff"/>
    </svg>`,
    t2: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M26 30 L64 16 L94 46 L56 76 L26 46 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <circle cx="42" cy="36" r="4" fill="#d97706"/>
      <text x="64" y="54" text-anchor="middle" font-size="26" font-weight="800" fill="#b45309">฿?</text>
    </svg>`,
    t3: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="20" width="80" height="50" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
      <text x="60" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#dc2626">$$$ ↑</text>
    </svg>`,
    t4: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="24" y="14" width="72" height="62" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="46" cy="32" r="6" fill="#0284c7"/>
      <rect x="40" y="40" width="12" height="22" rx="3" fill="#0284c7"/>
      <circle cx="74" cy="32" r="6" fill="#ec4899"/>
      <path d="M66 62 L74 40 L82 62 Z" fill="#ec4899"/>
    </svg>`,
    t5: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="14" y="14" width="92" height="62" rx="12" fill="#e0f2fe"/>
      <path d="M26 54 L92 32 L78 44 L92 52 L72 52 L54 64 L48 52 Z" fill="#2d46b9"/>
      <path d="M22 68 H98" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 4"/>
    </svg>`,
    t6: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="28" y="14" width="64" height="62" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
      <rect x="40" y="26" width="14" height="12" rx="2" fill="#a78bfa"/>
      <rect x="66" y="26" width="14" height="12" rx="2" fill="#a78bfa"/>
      <rect x="40" y="46" width="14" height="12" rx="2" fill="#a78bfa"/>
      <rect x="66" y="46" width="14" height="12" rx="2" fill="#a78bfa"/>
      <rect x="52" y="62" width="16" height="14" fill="#7c3aed"/>
    </svg>`,

    // Daily
    d1: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="28" y="16" width="64" height="60" rx="8" fill="#fff" stroke="#2d46b9" stroke-width="2.5"/>
      <rect x="28" y="16" width="64" height="16" rx="6" fill="#2d46b9"/>
      <circle cx="60" cy="54" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <circle cx="60" cy="54" r="4" fill="#d97706"/>
    </svg>`,
    d2: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="18" width="52" height="54" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/>
      <rect x="20" y="18" width="52" height="14" rx="6" fill="#64748b"/>
      <path d="M78 46 H102 M92 36 L102 46 L92 56" stroke="#2d46b9" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    d3: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="46" r="34" fill="#e0f2fe"/>
      <path d="M46 62 V42 L56 24 C60 24 62 28 60 36 H76 C80 36 82 40 80 46 L76 60 C75 62 72 62 70 62 Z" fill="#0284c7"/>
      <rect x="36" y="42" width="10" height="20" rx="2" fill="#2d46b9"/>
    </svg>`,
    d4: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M60 74 C30 56 20 36 34 22 C44 12 56 18 60 28 C64 18 76 12 86 22 C100 36 90 56 60 74 Z" fill="#ef4444"/>
      <path d="M42 26 Q38 32 40 38" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
    </svg>`,
    d5: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M60 14 L68 34 L90 36 L73 50 L78 72 L60 60 L42 72 L47 50 L30 36 L52 34 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>
    </svg>`,
    d6: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="45" r="30" fill="#fff" stroke="#ef4444" stroke-width="10"/>
      <circle cx="60" cy="45" r="14" fill="#e0f2fe"/>
      <path d="M60 10 V22 M60 68 V80 M25 45 H37 M83 45 H95" stroke="#fff" stroke-width="4"/>
    </svg>`,

    // Idol & Fandom (dùng ảnh thật từ thư mục design/)
    i1: `<img class="idol-card-img" src="design/1797261781595_5580040213916741577_5580040213916741577_bf0fc805824dd5cd8e4f01e78bed34ab.jpg" alt="ศิลปิน" loading="lazy" />`,
    i2: `<img class="idol-card-img" src="design/1797261781607_5580040213916741577_5580040213916741577_47f2188cc3555a77ababd5584993fde6.jpg" alt="แฟนคลับ" loading="lazy" />`,
    i3: `<img class="idol-card-img" src="design/1797261781557_5580040213916741577_5580040213916741577_c252f71e6ce3baa8d102076d40cd6b7c.jpg" alt="น่ารักมาก" loading="lazy" />`,
    i4: `<img class="idol-card-img" src="design/1797261781570_5580040213916741577_5580040213916741577_525f7984ebc8647589185994744d60c0.jpg" alt="หล่อมาก" loading="lazy" />`,
    i5: `<img class="idol-card-img" src="design/1797261781617_5580040213916741577_5580040213916741577_a60bc1015566f7d3707bf96ede27f5ee.jpg" alt="เก่งมาก" loading="lazy" />`,
    i6: `<img class="idol-card-img" src="design/1797261781583_5580040213916741577_5580040213916741577_4e63815cf0aa18ec0a3c3306df3fdd55.jpg" alt="คิดถึง" loading="lazy" />`,
    i7: `<img class="idol-card-img" src="design/1797261781626_5580040213916741577_5580040213916741577_8526d81c725b0e6c0723f78e9caf16bf.jpg" alt="สู้ๆ นะ" loading="lazy" />`,
    i8: `<img class="idol-card-img" src="design/1797261781634_5580040213916741577_5580040213916741577_90675df68c96f7e97afbd8237c196f13.jpg" alt="คอนเสิร์ต" loading="lazy" />`,
    i9: `<img class="idol-card-img" src="design/1797261781640_5580040213916741577_5580040213916741577_921725c68b7e630a94d58c15c48cf1f0.jpg" alt="ขอลายเซ็น" loading="lazy" />`,
    i10: `<img class="idol-card-img" src="design/1797261781646_5580040213916741577_5580040213916741577_ef0f99c4eb057489995eb40735dbf0fd.jpg" alt="ดูแลตัวเองด้วยนะ" loading="lazy" />`
  };

  const IDOL_GALLERY = [
    { src: "design/1797261781557_5580040213916741577_5580040213916741577_c252f71e6ce3baa8d102076d40cd6b7c.jpg", thai: "น่ารักมาก", phonetic: "nâa-rák mâak" },
    { src: "design/1797261781570_5580040213916741577_5580040213916741577_525f7984ebc8647589185994744d60c0.jpg", thai: "หล่อมาก", phonetic: "lòo mâak" },
    { src: "design/1797261781583_5580040213916741577_5580040213916741577_4e63815cf0aa18ec0a3c3306df3fdd55.jpg", thai: "คิดถึง", phonetic: "khít-thǔeng" },
    { src: "design/1797261781595_5580040213916741577_5580040213916741577_bf0fc805824dd5cd8e4f01e78bed34ab.jpg", thai: "ศิลปิน", phonetic: "sǐn-lá-pin" },
    { src: "design/1797261781607_5580040213916741577_5580040213916741577_47f2188cc3555a77ababd5584993fde6.jpg", thai: "แฟนคลับ", phonetic: "faen-khlàp" },
    { src: "design/1797261781617_5580040213916741577_5580040213916741577_a60bc1015566f7d3707bf96ede27f5ee.jpg", thai: "เก่งมาก", phonetic: "kèng mâak" },
    { src: "design/1797261781626_5580040213916741577_5580040213916741577_8526d81c725b0e6c0723f78e9caf16bf.jpg", thai: "สู้ๆ นะ", phonetic: "sûu-sûu ná" },
    { src: "design/1797261781634_5580040213916741577_5580040213916741577_90675df68c96f7e97afbd8237c196f13.jpg", thai: "คอนเสิร์ต", phonetic: "khon-sòet" },
    { src: "design/1797261781640_5580040213916741577_5580040213916741577_921725c68b7e630a94d58c15c48cf1f0.jpg", thai: "ขอลายเซ็น", phonetic: "khǒo laai-sen" },
    { src: "design/1797261781646_5580040213916741577_5580040213916741577_ef0f99c4eb057489995eb40735dbf0fd.jpg", thai: "ดูแลตัวเองด้วยนะ", phonetic: "duu-lae tua-eeng dûai ná" },
    { src: "design/1797261781652_5580040213916741577_5580040213916741577_3901033845dcf4a59eea8de680603288.jpg", thai: "รักนะ", phonetic: "rák ná" },
    { src: "design/1797261781657_5580040213916741577_5580040213916741577_6081dc4c151adf9559a4e42cc8aabcd8.jpg", thai: "ดีมาก", phonetic: "dii mâak" },
    { src: "design/1797261781663_5580040213916741577_5580040213916741577_b12526a1e80c1086bcaffd767e535f60.jpg", thai: "สวัสดี", phonetic: "sa-wàt-dii" },
    { src: "design/1797261781669_5580040213916741577_5580040213916741577_9f0a0a027758dea03fa80701c0d46ecd.jpg", thai: "ขอบคุณ", phonetic: "khòp-khun" }
  ];

  function get(id) {
    return (
      SVGS[id] ||
      `<svg viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="45" r="28" fill="#e9edff"/></svg>`
    );
  }

  return { get, IDOL_GALLERY };
})();
