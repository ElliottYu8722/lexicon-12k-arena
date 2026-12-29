// Lexicon 12K Arena — Hand-Drawn Theme Studio & Classic Editorial Themes
// 8 bespoke hand-drawn themes (宇宙 / 草地 / 諾雅方舟 / 黑洞 / 花園 / 圖書館 / 木頭 / 白天) + 2 classic themes
(function () {
  'use strict';

  const THEMES = [
    {
      id: 'cosmos',
      name: '宇宙',
      subtitle: '手繪星圖・深藍星辰',
      group: 'handdrawn',
      isDark: true,
      metaColor: '#0B1220',
      swatches: ['#0B1220', '#16243D', '#E5B85C', '#6EA8D8'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/><path d="M19 3v4M17 5h4"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#0B1220"/>
          <circle cx="144" cy="24" r="36" fill="url(#cosGlow)" opacity="0.55"/>
          <defs><radialGradient id="cosGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#E5B85C" stop-opacity="0.45"/><stop offset="100%" stop-color="#0B1220" stop-opacity="0"/></radialGradient></defs>
          <path d="M22 66 C58 46, 118 22, 166 16" stroke="#6EA8D8" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.6"/>
          <path d="M14 26 L44 38 L76 22 L106 42 L134 26" stroke="#E5B85C" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
          <circle cx="14" cy="26" r="2" fill="#F2CA74"/><circle cx="44" cy="38" r="1.8" fill="#F2CA74"/><circle cx="76" cy="22" r="2.2" fill="#F2CA74"/><circle cx="106" cy="42" r="1.6" fill="#F2CA74"/><circle cx="134" cy="26" r="2" fill="#F2CA74"/>
          <path d="M146 18 A11 11 0 1 0 158 32 A8.5 8.5 0 1 1 146 18 Z" stroke="#F2CA74" stroke-width="1.3" fill="#E5B85C" fill-opacity="0.24" stroke-linejoin="round"/>
          <ellipse cx="52" cy="64" rx="18" ry="5.5" transform="rotate(-14 52 64)" stroke="#8EC2EB" stroke-width="1.1" opacity="0.7"/>
          <circle cx="52" cy="64" r="7.5" fill="#182C4C" stroke="#E5B85C" stroke-width="1.1"/>
          <path d="M98 14v5M95.5 16.5h5M164 56v4M162 58h4M24 52v3M22.5 53.5h3" stroke="#F2EEE4" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgCosA" cx="82%" cy="14%" r="40%"><stop offset="0%" stop-color="#E5B85C" stop-opacity="0.16"/><stop offset="100%" stop-color="#0B1220" stop-opacity="0"/></radialGradient>
            <radialGradient id="bgCosB" cx="15%" cy="85%" r="45%"><stop offset="0%" stop-color="#4A86B8" stop-opacity="0.15"/><stop offset="100%" stop-color="#0B1220" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="900" fill="url(#bgCosA)"/>
          <rect width="800" height="900" fill="url(#bgCosB)"/>
          <g stroke="#E5B85C" stroke-linecap="round" stroke-linejoin="round" opacity="0.28">
            <circle cx="670" cy="130" r="88" stroke-width="1.1" stroke-dasharray="5 7"/>
            <circle cx="670" cy="130" r="118" stroke-width="0.9" stroke-dasharray="2 8"/>
            <path d="M662 90 A36 36 0 1 0 704 140 A28 28 0 1 1 662 90 Z" stroke-width="1.8" fill="#E5B85C" fill-opacity="0.12"/>
            <path d="M62 140 L142 182 L226 128 L314 196 L396 144" stroke-width="1.2" stroke-dasharray="4 4"/>
            <circle cx="62" cy="140" r="3.5" fill="#F2CA74"/><circle cx="142" cy="182" r="3" fill="#F2CA74"/><circle cx="226" cy="128" r="3.8" fill="#F2CA74"/><circle cx="314" cy="196" r="2.8" fill="#F2CA74"/><circle cx="396" cy="144" r="3.2" fill="#F2CA74"/>
          </g>
          <g stroke="#7CB3DE" stroke-linecap="round" opacity="0.22">
            <ellipse cx="128" cy="760" rx="84" ry="22" transform="rotate(-18 128 760)" stroke-width="1.5"/>
            <circle cx="128" cy="760" r="32" stroke-width="1.5"/>
            <path d="M104 752 C118 746, 138 748, 152 758" stroke-width="1.1"/>
            <path d="M100 768 C116 764, 140 766, 154 774" stroke-width="1"/>
            <path d="M520 790 L590 740 L674 762 L738 690" stroke-width="1.1" stroke-dasharray="3 5"/>
            <circle cx="520" cy="790" r="3" fill="#7CB3DE"/><circle cx="590" cy="740" r="2.5" fill="#7CB3DE"/><circle cx="674" cy="762" r="3" fill="#7CB3DE"/><circle cx="738" cy="690" r="3.5" fill="#7CB3DE"/>
          </g>
          <g stroke="#F2EEE4" stroke-width="1.2" stroke-linecap="round" opacity="0.32">
            <path d="M190 76v10M185 81h10M512 246v8M508 250h8M724 380v10M719 385h10M82 460v8M78 464h8M660 620v10M655 625h10M290 830v8M286 834h8"/>
          </g>
        </svg>`
    },
    {
      id: 'meadow',
      name: '草地',
      subtitle: '手繪水彩・青草微風',
      group: 'handdrawn',
      isDark: false,
      metaColor: '#EEF4E7',
      swatches: ['#EEF4E7', '#DCEAD2', '#2D6847', '#C4832B'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#EEF4E7"/>
          <path d="M0 64 Q52 50 104 62 T180 54 L180 86 L0 86 Z" fill="#D5E6C9"/>
          <path d="M0 72 Q70 58 134 70 T180 65 L180 86 L0 86 Z" fill="#BDD7AF"/>
          <g stroke="#2D6847" stroke-width="1.3" stroke-linecap="round" fill="none">
            <path d="M24 84 C22 68, 17 56, 12 46"/>
            <path d="M28 84 C30 66, 36 54, 42 44"/>
            <path d="M32 84 C32 72, 29 63, 27 56"/>
            <path d="M138 84 C135 66, 129 52, 124 40"/>
            <path d="M144 84 C146 65, 154 50, 162 39"/>
            <path d="M150 84 C150 70, 146 59, 143 51"/>
          </g>
          <g stroke="#7A9E7E" stroke-width="1" stroke-linecap="round" opacity="0.7">
            <path d="M52 24 C74 16, 98 20, 118 14"/>
            <path d="M72 34 C90 29, 108 32, 124 27"/>
          </g>
          <g stroke="#C4832B" stroke-width="1.1" stroke-linecap="round">
            <circle cx="82" cy="54" r="2.2" fill="#E6B65A"/><path d="M82 56 L80 74"/>
            <circle cx="110" cy="48" r="2" fill="#E6B65A"/><path d="M110 50 L112 72"/>
          </g>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgMeadSun" cx="85%" cy="10%" r="45%"><stop offset="0%" stop-color="#E7C873" stop-opacity="0.22"/><stop offset="100%" stop-color="#EEF4E7" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="900" fill="url(#bgMeadSun)"/>
          <path d="M0 780 Q210 726 420 770 T800 735 L800 900 L0 900 Z" fill="#CFE2C2" opacity="0.55"/>
          <path d="M0 828 Q260 772 520 820 T800 790 L800 900 L0 900 Z" fill="#B9D5A8" opacity="0.48"/>
          <g stroke="#2D6847" stroke-width="1.8" stroke-linecap="round" opacity="0.26">
            <path d="M46 900 C40 830, 26 780, 12 730"/><path d="M62 900 C66 820, 84 760, 108 712"/><path d="M78 900 C74 845, 62 805, 52 775"/>
            <path d="M690 900 C680 825, 658 765, 636 710"/><path d="M712 900 C722 820, 746 756, 774 704"/><path d="M736 900 C732 840, 720 798, 708 766"/>
            <path d="M168 900 C172 848, 184 812, 198 784"/>
            <circle cx="198" cy="784" r="5" fill="#D99B3C" fill-opacity="0.35"/>
          </g>
          <g stroke="#4E8560" stroke-width="1.3" stroke-linecap="round" opacity="0.22">
            <path d="M510 110 C570 84, 650 94, 724 66"/>
            <path d="M560 144 C612 126, 670 134, 738 112"/>
            <path d="M90 120 C120 108, 152 114, 188 96"/>
            <circle cx="196" cy="92" r="2.2" fill="#4E8560"/><path d="M196 92 L204 82 M196 92 L190 80 M196 92 L207 90"/>
            <circle cx="622" cy="182" r="2.2" fill="#4E8560"/><path d="M622 182 L630 172 M622 182 L616 170 M622 182 L633 180"/>
          </g>
        </svg>`
    },
    {
      id: 'ark',
      name: '諾雅方舟',
      subtitle: '手繪海潮・橄欖與方舟',
      group: 'handdrawn',
      isDark: false,
      metaColor: '#F2ECE0',
      swatches: ['#F2ECE0', '#1F4F6E', '#9C5E26', '#3A6949'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M4 16l2-7h12l2 7"/><path d="M8 9V6h8v3"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#F2ECE0"/>
          <path d="M26 56 A68 48 0 0 1 154 56" stroke="#C5873B" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.55"/>
          <path d="M34 56 A58 40 0 0 1 146 56" stroke="#3A6949" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
          <path d="M52 54 L60 66 L124 66 L134 52 C110 56, 74 56, 52 54 Z" fill="#9C5E26" fill-opacity="0.22" stroke="#7A4519" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M68 54 L70 43 L116 43 L118 54" fill="#9C5E26" fill-opacity="0.14" stroke="#7A4519" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M64 43 L93 35 L122 43" stroke="#7A4519" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="78" y1="48" x2="84" y2="48" stroke="#7A4519" stroke-width="1.2"/><line x1="90" y1="48" x2="96" y2="48" stroke="#7A4519" stroke-width="1.2"/><line x1="102" y1="48" x2="108" y2="48" stroke="#7A4519" stroke-width="1.2"/>
          <path d="M0 68 Q22 62 45 68 T90 68 T135 68 T180 68" stroke="#1F4F6E" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M0 76 Q25 71 50 76 T100 76 T150 76 T180 76" stroke="#1F4F6E" stroke-width="1.1" opacity="0.6" stroke-linecap="round"/>
          <path d="M134 24 C139 20, 145 21, 148 25 C151 21, 156 20, 161 23" stroke="#1F4F6E" stroke-width="1.2" stroke-linecap="round"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <g opacity="0.22">
            <path d="M90 280 A320 210 0 0 1 710 280" stroke="#B67630" stroke-width="2" stroke-dasharray="7 6"/>
            <path d="M126 280 A284 180 0 0 1 674 280" stroke="#3A6949" stroke-width="1.5" stroke-dasharray="5 6"/>
          </g>
          <g stroke="#7A4519" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.24">
            <path d="M510 770 L536 814 L724 814 L754 762 C682 778, 578 778, 510 770 Z" fill="#9C5E26" fill-opacity="0.1"/>
            <path d="M562 772 L568 732 L704 732 L710 770"/>
            <path d="M548 732 L636 704 L724 732"/>
            <path d="M584 750h14M616 750h14M648 750h14M680 750h14"/>
          </g>
          <g stroke="#1F4F6E" stroke-linecap="round" opacity="0.22">
            <path d="M0 822 Q65 802 130 822 T260 822 T390 822 T520 822 T650 822 T800 822" stroke-width="2"/>
            <path d="M0 854 Q75 836 150 854 T300 854 T450 854 T600 854 T800 854" stroke-width="1.5"/>
            <path d="M620 156 C638 140, 658 144, 670 158 C682 142, 704 140, 720 152" stroke-width="1.8"/>
          </g>
          <g stroke="#3A6949" stroke-width="1.6" stroke-linecap="round" opacity="0.24">
            <path d="M48 158 C88 146, 134 128, 178 96"/>
            <path d="M84 144 C76 126, 86 116, 100 128"/>
            <path d="M118 130 C114 110, 128 104, 138 118"/>
            <path d="M148 114 C146 96, 160 92, 168 104"/>
            <path d="M98 140 C110 154, 124 152, 122 136"/>
          </g>
        </svg>`
    },
    {
      id: 'blackhole',
      name: '黑洞',
      subtitle: '手繪視界・熾金吸積盤',
      group: 'handdrawn',
      isDark: true,
      metaColor: '#08090C',
      swatches: ['#08090C', '#181B22', '#E28A3B', '#F2C078'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-22 12 12)"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#08090C"/>
          <defs><radialGradient id="bhGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#E28A3B" stop-opacity="0.5"/><stop offset="65%" stop-color="#9A4E18" stop-opacity="0.16"/><stop offset="100%" stop-color="#08090C" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="92" cy="44" rx="68" ry="30" fill="url(#bhGlow)"/>
          <ellipse cx="92" cy="44" rx="58" ry="13" transform="rotate(-14 92 44)" stroke="#E28A3B" stroke-width="1.4" opacity="0.85"/>
          <ellipse cx="92" cy="44" rx="44" ry="9" transform="rotate(-14 92 44)" stroke="#F4C77E" stroke-width="1.1" stroke-dasharray="6 3" opacity="0.9"/>
          <circle cx="92" cy="44" r="17" fill="#050608" stroke="#F4C77E" stroke-width="1.5"/>
          <path d="M52 56 C74 48, 114 38, 138 30" stroke="#F4C77E" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M18 22 C36 26, 48 32, 56 38 M162 66 C144 62, 132 56, 124 50" stroke="#D18845" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.65"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgBhCore" cx="76%" cy="20%" r="36%"><stop offset="0%" stop-color="#E28A3B" stop-opacity="0.22"/><stop offset="60%" stop-color="#8C4716" stop-opacity="0.08"/><stop offset="100%" stop-color="#08090C" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="900" fill="url(#bgBhCore)"/>
          <g opacity="0.32" stroke-linecap="round">
            <ellipse cx="620" cy="180" rx="220" ry="46" transform="rotate(-18 620 180)" stroke="#E28A3B" stroke-width="1.8"/>
            <ellipse cx="620" cy="180" rx="172" ry="32" transform="rotate(-18 620 180)" stroke="#F4C77E" stroke-width="1.3" stroke-dasharray="10 6"/>
            <ellipse cx="620" cy="180" rx="260" ry="60" transform="rotate(-18 620 180)" stroke="#B56527" stroke-width="1" stroke-dasharray="4 8"/>
            <circle cx="620" cy="180" r="64" fill="#040507" stroke="#F4C77E" stroke-width="2"/>
            <path d="M510 216 C568 196, 676 160, 738 140" stroke="#F4C77E" stroke-width="2.4"/>
          </g>
          <g stroke="#C9884B" stroke-width="1.1" stroke-dasharray="4 7" opacity="0.2">
            <path d="M30 740 C160 690, 290 730, 410 840"/>
            <path d="M60 790 C190 740, 310 780, 430 880"/>
            <circle cx="110" cy="130" r="2.2" fill="#F2C078"/><circle cx="240" cy="84" r="1.8" fill="#F2C078"/><circle cx="180" cy="810" r="2.4" fill="#F2C078"/>
          </g>
        </svg>`
    },
    {
      id: 'garden',
      name: '花園',
      subtitle: '手繪植栽・山茶與藤蔓',
      group: 'handdrawn',
      isDark: false,
      metaColor: '#FAF3EB',
      swatches: ['#FAF3EB', '#F2E5D8', '#A6463E', '#3D6D52'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><path d="M12 4.5a3 3 0 0 1 3 3c0 1.4-1 2.2-3 2.5-2-.3-3-1.1-3-2.5a3 3 0 0 1 3-3z"/><path d="M19.5 12a3 3 0 0 1-3 3c-1.4 0-2.2-1-2.5-3 .3-2 1.1-3 2.5-3a3 3 0 0 1 3 3z"/><path d="M12 19.5a3 3 0 0 1-3-3c0-1.4 1-2.2 3-2.5 2 .3 3 1.1 3 2.5a3 3 0 0 1-3 3z"/><path d="M4.5 12a3 3 0 0 1 3-3c1.4 0 2.2 1 2.5 3-.3 2-1.1 3-2.5 3a3 3 0 0 1-3-3z"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#FAF3EB"/>
          <g stroke="#3D6D52" stroke-width="1.2" stroke-linecap="round">
            <path d="M16 82 C26 60, 44 46, 72 38"/>
            <path d="M164 82 C152 60, 134 44, 108 36"/>
            <path d="M36 62 C26 54, 24 46, 38 48"/>
            <path d="M144 60 C154 52, 156 44, 142 46"/>
          </g>
          <g stroke="#A6463E" stroke-width="1.2" fill="#A6463E" fill-opacity="0.14">
            <circle cx="72" cy="36" r="9"/><circle cx="72" cy="36" r="4.5"/>
            <circle cx="108" cy="34" r="7.5"/><circle cx="108" cy="34" r="3.5"/>
            <circle cx="42" cy="26" r="5"/>
          </g>
          <circle cx="72" cy="36" r="1.8" fill="#C78A32"/><circle cx="108" cy="34" r="1.5" fill="#C78A32"/>
          <path d="M132 18 C136 14, 140 16, 138 20 C142 18, 145 22, 140 24" stroke="#A6463E" stroke-width="1" stroke-linecap="round"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <g stroke="#3D6D52" stroke-width="1.7" stroke-linecap="round" opacity="0.24">
            <path d="M14 260 C72 210, 128 148, 210 110"/>
            <path d="M62 214 C46 184, 62 166, 86 184"/>
            <path d="M112 174 C102 146, 122 132, 140 154"/>
            <path d="M786 860 C720 800, 646 742, 560 726"/>
            <path d="M712 802 C726 770, 706 750, 684 774"/>
            <path d="M644 758 C654 726, 632 714, 616 740"/>
          </g>
          <g stroke="#A6463E" stroke-width="1.6" fill="#A6463E" fill-opacity="0.08" opacity="0.28">
            <circle cx="212" cy="108" r="28"/><circle cx="212" cy="108" r="15"/>
            <circle cx="152" cy="76" r="16"/><circle cx="152" cy="76" r="7"/>
            <circle cx="556" cy="724" r="30"/><circle cx="556" cy="724" r="16"/>
            <circle cx="614" cy="692" r="15"/><circle cx="614" cy="692" r="7"/>
          </g>
          <g stroke="#C78A32" stroke-width="1.4" opacity="0.26">
            <circle cx="212" cy="108" r="4" fill="#C78A32"/><circle cx="556" cy="724" r="4" fill="#C78A32"/>
          </g>
        </svg>`
    },
    {
      id: 'library',
      name: '圖書館',
      subtitle: '手繪書閣・黃銅燈與典籍',
      group: 'handdrawn',
      isDark: true,
      metaColor: '#18130F',
      swatches: ['#18130F', '#292019', '#D6A456', '#B54B3C'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#18130F"/>
          <defs><radialGradient id="libLamp" cx="72%" cy="28%" r="48%"><stop offset="0%" stop-color="#E8BA70" stop-opacity="0.34"/><stop offset="100%" stop-color="#18130F" stop-opacity="0"/></radialGradient></defs>
          <rect width="180" height="86" fill="url(#libLamp)"/>
          <path d="M22 86 V34 A28 24 0 0 1 78 34 V86" stroke="#8C6D46" stroke-width="1.2" opacity="0.6"/>
          <g stroke="#D6A456" stroke-width="1.1" opacity="0.72">
            <rect x="28" y="46" width="9" height="34" rx="1.5"/><rect x="39" y="52" width="8" height="28" rx="1.5"/>
            <rect x="49" y="42" width="10" height="38" rx="1.5"/><rect x="61" y="50" width="9" height="30" rx="1.5"/>
          </g>
          <path d="M104 68 C116 62, 128 62, 136 68 C144 62, 156 62, 168 68" stroke="#EFE6D5" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M106 74 C118 68, 128 68, 136 74 C144 68, 154 68, 166 74" stroke="#D6A456" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
          <path d="M126 26 H146 L152 38 H120 Z" fill="#D6A456" fill-opacity="0.25" stroke="#E8BA70" stroke-width="1.2" stroke-linejoin="round"/>
          <line x1="136" y1="38" x2="136" y2="56" stroke="#D6A456" stroke-width="1.2"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgLibLamp" cx="80%" cy="16%" r="44%"><stop offset="0%" stop-color="#E8BA70" stop-opacity="0.16"/><stop offset="100%" stop-color="#18130F" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="900" fill="url(#bgLibLamp)"/>
          <g stroke="#C69852" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.2">
            <path d="M40 310 V140 A110 95 0 0 1 260 140 V310"/>
            <line x1="40" y1="220" x2="260" y2="220"/>
            <rect x="64" y="148" width="24" height="72" rx="3"/><rect x="94" y="164" width="20" height="56" rx="3"/>
            <rect x="120" y="140" width="26" height="80" rx="3"/><rect x="154" y="158" width="22" height="62" rx="3"/>
            <rect x="184" y="150" width="28" height="70" rx="3"/>
          </g>
          <g stroke="#D6A456" stroke-width="1.6" stroke-linecap="round" opacity="0.22">
            <path d="M510 814 C554 790, 600 790, 634 814 C668 790, 714 790, 758 814"/>
            <path d="M518 836 C558 812, 600 812, 634 836 C668 812, 710 812, 750 836"/>
            <path d="M684 794 C702 752, 730 718, 764 696 C748 730, 730 760, 700 788"/>
          </g>
        </svg>`
    },
    {
      id: 'wood',
      name: '木頭',
      subtitle: '手繪木紋・溫潤檜木紙',
      group: 'handdrawn',
      isDark: false,
      metaColor: '#EFE3D2',
      swatches: ['#EFE3D2', '#DFCCB0', '#7D4925', '#3D5E45'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10c4-1.5 8 1.5 12 0s4-1 6-0.5"/><path d="M3 15c5 1.5 9-1.5 14 0s3 0.5 4 0"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#EFE3D2"/>
          <g stroke="#9B6A3F" stroke-width="1.2" stroke-linecap="round" opacity="0.48">
            <path d="M0 16 C42 10, 96 22, 180 14"/>
            <path d="M0 32 C50 24, 110 38, 180 28"/>
            <path d="M0 52 C46 44, 112 58, 180 48"/>
            <path d="M0 70 C54 64, 108 76, 180 68"/>
            <ellipse cx="118" cy="40" rx="22" ry="9" stroke-width="1.3"/>
            <ellipse cx="118" cy="40" rx="11" ry="4.5" stroke-width="1.1"/>
            <ellipse cx="46" cy="60" rx="16" ry="6.5" stroke-width="1.1"/>
          </g>
          <rect x="8" y="8" width="164" height="70" rx="6" stroke="#7D4925" stroke-width="1.1" stroke-dasharray="6 4" opacity="0.45"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <g stroke="#8E5D34" stroke-width="1.5" stroke-linecap="round" opacity="0.18">
            <path d="M0 95 C180 68, 390 132, 800 84"/>
            <path d="M0 156 C220 124, 460 184, 800 142"/>
            <path d="M0 440 C200 412, 480 478, 800 430"/>
            <path d="M0 740 C210 706, 470 772, 800 726"/>
            <path d="M0 820 C190 792, 490 846, 800 808"/>
            <ellipse cx="660" cy="148" rx="92" ry="30" stroke-width="1.6"/>
            <ellipse cx="660" cy="148" rx="52" ry="16" stroke-width="1.3"/>
            <ellipse cx="660" cy="148" rx="18" ry="6" stroke-width="1.2"/>
            <ellipse cx="140" cy="770" rx="84" ry="28" stroke-width="1.6"/>
            <ellipse cx="140" cy="770" rx="44" ry="14" stroke-width="1.3"/>
          </g>
        </svg>`
    },
    {
      id: 'daylight',
      name: '白天',
      subtitle: '手繪晴空・晨光與白雲',
      group: 'handdrawn',
      isDark: false,
      metaColor: '#EFF6FC',
      swatches: ['#EFF6FC', '#DCEBF8', '#1E5C94', '#C27E1B'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="86" fill="#EFF6FC"/>
          <circle cx="148" cy="24" r="11" fill="#F6CA6E" fill-opacity="0.45" stroke="#C27E1B" stroke-width="1.3"/>
          <g stroke="#C27E1B" stroke-width="1.2" stroke-linecap="round" opacity="0.8">
            <line x1="148" y1="6" x2="148" y2="10"/><line x1="148" y1="38" x2="148" y2="42"/>
            <line x1="130" y1="24" x2="134" y2="24"/><line x1="162" y1="24" x2="166" y2="24"/>
            <line x1="136" y1="12" x2="139" y2="15"/><line x1="157" y1="33" x2="160" y2="36"/>
          </g>
          <path d="M24 58 C24 50, 32 46, 39 48 C43 39, 57 38, 63 46 C71 45, 78 51, 76 58 Z" fill="#FFFFFF" stroke="#5B8DB8" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M96 68 C96 62, 102 59, 108 60 C112 53, 124 53, 128 60 C134 59, 140 63, 138 68 Z" fill="#FFFFFF" stroke="#5B8DB8" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M84 26 C88 22, 92 23, 95 27 C98 23, 102 22, 106 25" stroke="#1E5C94" stroke-width="1.1" stroke-linecap="round"/>
        </svg>`,
      backdropSvg: `
        <svg class="theme-art-svg" viewBox="0 0 800 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgDaySun" cx="86%" cy="10%" r="42%"><stop offset="0%" stop-color="#F6CA6E" stop-opacity="0.28"/><stop offset="100%" stop-color="#EFF6FC" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="900" fill="url(#bgDaySun)"/>
          <g stroke="#C27E1B" stroke-width="1.8" stroke-linecap="round" opacity="0.26">
            <circle cx="690" cy="110" r="34" fill="#F6CA6E" fill-opacity="0.22"/>
            <line x1="690" y1="54" x2="690" y2="66"/><line x1="690" y1="154" x2="690" y2="166"/>
            <line x1="634" y1="110" x2="646" y2="110"/><line x1="734" y1="110" x2="746" y2="110"/>
            <line x1="650" y1="70" x2="659" y2="79"/><line x1="721" y1="141" x2="730" y2="150"/>
            <line x1="730" y1="70" x2="721" y2="79"/><line x1="659" y1="141" x2="650" y2="150"/>
          </g>
          <g stroke="#4B84B5" stroke-width="1.6" stroke-linejoin="round" fill="#FFFFFF" fill-opacity="0.55" opacity="0.34">
            <path d="M52 178 C52 152, 76 140, 96 146 C108 120, 150 116, 168 142 C192 138, 214 156, 208 178 Z"/>
            <path d="M552 818 C552 794, 574 784, 594 788 C606 764, 646 762, 662 786 C686 782, 706 798, 700 818 Z"/>
          </g>
          <g stroke="#1E5C94" stroke-width="1.5" stroke-linecap="round" opacity="0.22">
            <path d="M352 128 C364 116, 378 119, 386 130 C394 118, 408 116, 420 126"/>
            <path d="M416 154 C424 146, 434 148, 440 156 C446 148, 456 146, 464 152"/>
          </g>
        </svg>`
    },
    {
      id: 'light',
      name: '和紙',
      subtitle: '經典編輯・和紙藍染',
      group: 'classic',
      isDark: false,
      metaColor: '#F5F2EB',
      swatches: ['#F5F2EB', '#FCFBF8', '#1E354D', '#B33E2E'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="180" height="86" fill="#F5F2EB"/>
          <rect x="14" y="14" width="152" height="58" rx="6" fill="#FCFBF8" stroke="#E3DED4" stroke-width="1.2"/>
          <rect x="14" y="14" width="152" height="4" rx="2" fill="#1E354D"/>
          <line x1="28" y1="34" x2="96" y2="34" stroke="#1B1D1F" stroke-width="2" stroke-linecap="round"/>
          <line x1="28" y1="46" x2="146" y2="46" stroke="#767168" stroke-width="1.4" stroke-linecap="round"/>
          <rect x="136" y="26" width="18" height="14" rx="3" fill="#F9ECEA" stroke="#B33E2E" stroke-width="1"/>
        </svg>`,
      backdropSvg: ''
    },
    {
      id: 'dark',
      name: '墨夜',
      subtitle: '經典編輯・深夜靜讀',
      group: 'classic',
      isDark: true,
      metaColor: '#111315',
      swatches: ['#111315', '#171A1E', '#7BA4D4', '#DF6C5C'],
      iconSvg: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
      previewSvg: `
        <svg viewBox="0 0 180 86" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="180" height="86" fill="#111315"/>
          <rect x="14" y="14" width="152" height="58" rx="6" fill="#171A1E" stroke="#2B3038" stroke-width="1.2"/>
          <rect x="14" y="14" width="152" height="4" rx="2" fill="#7BA4D4"/>
          <line x1="28" y1="34" x2="96" y2="34" stroke="#EFECE6" stroke-width="2" stroke-linecap="round"/>
          <line x1="28" y1="46" x2="146" y2="46" stroke="#8B8E94" stroke-width="1.4" stroke-linecap="round"/>
          <rect x="136" y="26" width="18" height="14" rx="3" fill="#2A1D1C" stroke="#DF6C5C" stroke-width="1"/>
        </svg>`,
      backdropSvg: ''
    }
  ];

  const THEME_MAP = new Map(THEMES.map((t) => [t.id, t]));

  window.LEXICON_THEMES = {
    list: THEMES,
    get(id) {
      return THEME_MAP.get(id) || THEME_MAP.get('light');
    }
  };
})();
