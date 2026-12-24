// Batch 1: 7,000 - 8,000 Word Families (Level 3 · C1)
// Chapters 3.3 & 3.4 — 24 gold-standard entries with IPA, collocations, authentic examples, head-tail cloze, and nuance notes.

window.EXTRA_CHAPTERS = window.EXTRA_CHAPTERS || [];

window.EXTRA_CHAPTERS.push(
  {
    levelId: "lvl-3",
    id: "ch-3-3",
    code: "3.3",
    title: "系統、創新與複雜度",
    subtitle: "Systems, Innovation & Complexity",
    description: "精準描繪技術演進、瓶頸阻礙、結構性轉型與系統運作的核心 7k–8k 高階詞彙。",
    words: [
      {
        id: "w_ubiquitous", word: "ubiquitous", ipa: "/juːˈbɪk.wɪ.təs/", pos: "adj.", band: "7.2k · C1",
        zh: "無所不在的；隨處可見的",
        en: "Present, appearing, or found everywhere at the same time.",
        collocations: [
          { phrase: "ubiquitous presence", zh: "無處不在的存在" },
          { phrase: "become virtually ubiquitous", zh: "變得幾乎隨處可見" },
          { phrase: "ubiquitous computing", zh: "普適計算（科技用語）" }
        ],
        examples: [
          { en: "Contactless payment terminals have <b>become virtually ubiquitous</b> across urban transit systems.", zh: "感應式支付終端機在都會交通系統中已幾乎隨處可見。" },
          { en: "Its <b>ubiquitous presence</b> in modern kitchens makes it hard to believe the microwave is relatively new.", zh: "微波爐在現代廚房無所不在，讓人難以相信它其實是相對新穎的發明。" }
        ],
        cloze: {
          sentence: "Short-form vertical videos have become _____ across nearly every social platform.",
          answer: "ubiquitous",
          zh: "直式短影音如今幾乎在每一個社群平台上都無所不在。",
          hint: "詞義：無所不在的、隨處可見的"
        },
        nuance: "比 everywhere 更精煉正式；常用於形容科技、品牌或文化現象「已經滲透到生活每個角落」。"
      },
      {
        id: "w_catalyst", word: "catalyst", ipa: "/ˈkæt.əl.ɪst/", pos: "n.", band: "7.1k · C1",
        zh: "催化劑；促成劇變的關鍵導火線",
        en: "A person or event that precipitates a major change or accelerates a process.",
        collocations: [
          { phrase: "act / serve as a catalyst for", zh: "成為……的催化劑" },
          { phrase: "a powerful catalyst for reform", zh: "推動改革的強大催化劑" },
          { phrase: "catalyze growth", zh: "催化成長（動詞）" }
        ],
        examples: [
          { en: "The energy shock <b>served as a catalyst for</b> rapid investment in grid-scale batteries.", zh: "這場能源衝擊成為加速電網級儲能投資的催化劑。" },
          { en: "Her investigative series became a <b>catalyst for sweeping regulatory reform</b>.", zh: "她的深度調查系列報導成為全面監管改革的導火線。" }
        ],
        cloze: {
          sentence: "The sudden shift to remote work acted as a _____ for cloud-security innovation.",
          answer: "catalyst",
          zh: "突然轉向遠距辦公成為雲端資安創新的催化劑。",
          hint: "搭配詞：act as a _____ for（成為……的催化劑）"
        },
        nuance: "原為化學名詞，在商業與評論寫作中幾乎必搭介系詞 for（a catalyst for change）。"
      },
      {
        id: "w_paradigm", word: "paradigm", ipa: "/ˈpær.ə.daɪm/", pos: "n.", band: "7.5k · C1",
        zh: "典範；思維框架；主流模式",
        en: "A typical example, pattern, or underlying framework of assumptions in a discipline.",
        collocations: [
          { phrase: "a paradigm shift", zh: "典範轉移（根本性變革）" },
          { phrase: "challenge the prevailing paradigm", zh: "挑戰既有主流典範" },
          { phrase: "a new paradigm for", zh: "……的新典範" }
        ],
        examples: [
          { en: "Large language models represent a genuine <b>paradigm shift</b> in how humans interface with software.", zh: "大型語言模型代表了人類與軟體互動方式的真正典範轉移。" },
          { en: "The study <b>challenged the prevailing paradigm</b> that adult brains cannot form new neural pathways.", zh: "這項研究挑戰了「成人大腦無法建立新神經迴路」的既有主流典範。" }
        ],
        cloze: {
          sentence: "CRISPR gene editing triggered a fundamental _____ shift in modern biotechnology.",
          answer: "paradigm",
          zh: "CRISPR 基因編輯在現代生物技術領域引發了根本性的典範轉移。",
          hint: "固定搭配：a _____ shift（典範轉移）"
        },
        nuance: "注意發音結尾 g 不發音，讀 /ˈpær.ə.daɪm/。避免濫用於小改動，母語者保留給「改寫整個領域底層邏輯」的變革。"
      },
      {
        id: "w_obsolete", word: "obsolete", ipa: "/ˌɒb.səlˈiːt/", pos: "adj.", band: "7.2k · C1",
        zh: "過時的；被淘汰廢棄的",
        en: "No longer produced or used; out of date because something newer has replaced it.",
        collocations: [
          { phrase: "render sth obsolete", zh: "使某物徹底過時淘汰" },
          { phrase: "planned obsolescence", zh: "計畫性報廢（名詞）" },
          { phrase: "rapidly become obsolete", zh: "迅速過時淘汰" }
        ],
        examples: [
          { en: "Streaming platforms quickly <b>rendered physical DVD rentals obsolete</b>.", zh: "串流平台迅速讓實體 DVD 出租徹底走入歷史。" },
          { en: "Consumer advocates criticized manufacturers for designing devices with <b>planned obsolescence</b>.", zh: "消費者倡議團體批評製造商在裝置設計中暗藏計畫性報廢。" }
        ],
        cloze: {
          sentence: "Advances in solid-state storage have largely rendered traditional spinning hard drives _____.",
          answer: "obsolete",
          zh: "固態儲存技術的進步已大幅讓傳統機械硬碟變得過時淘汰。",
          hint: "搭配詞：render sth _____（使某物過時）"
        },
        nuance: "比 outdated 更強烈：outdated 只是「有點跟不上潮流」，obsolete 則是「已被新技術完全取代、不再具備實用價值」。"
      },
      {
        id: "w_redundant", word: "redundant", ipa: "/rɪˈdʌn.dənt/", pos: "adj.", band: "7.3k · C1",
        zh: "多餘贅述的；（英式）被裁員的；（工程）備援冗餘的",
        en: "Not or no longer needed or useful; superfluous; (engineering) duplicated as a backup.",
        collocations: [
          { phrase: "make someone redundant", zh: "裁撤某人職位（英式高頻）" },
          { phrase: "redundant wording", zh: "冗餘重複的措辭" },
          { phrase: "redundant safety systems", zh: "備援安全系統（工程褒義）" }
        ],
        examples: [
          { en: "Tight editorial writing strips out every <b>redundant adjective</b> until only meaning remains.", zh: "精煉的社論寫作會刪去所有多餘的形容詞，只留下核心意義。" },
          { en: "Commercial aircraft rely on triple-<b>redundant hydraulic systems</b> to prevent single-point failures.", zh: "商用客機仰賴三重備援液壓系統，以防止單點故障。" }
        ],
        cloze: {
          sentence: "Automation made several manual data-entry roles _____ within two quarters.",
          answer: "redundant",
          zh: "自動化在兩季之內就讓好幾個手動資料輸入職位變得多餘而被裁撤。",
          hint: "搭配詞：make roles _____（使職位多餘／裁撤）"
        },
        nuance: "一字三境：寫作上是貶義「囉嗦多餘」，英式職場是「資遣裁員」，系統工程則是褒義「備援防呆」。"
      },
      {
        id: "w_impede", word: "impede", ipa: "/ɪmˈpiːd/", pos: "v.", band: "7.6k · C1",
        zh: "阻礙；妨礙；拖慢進程",
        en: "To delay or prevent someone or something by obstructing them; to hinder progress.",
        collocations: [
          { phrase: "impede progress / growth", zh: "阻礙進展／成長" },
          { phrase: "severely impede", zh: "嚴重妨礙" },
          { phrase: "impediment to", zh: "……的障礙（名詞）" }
        ],
        examples: [
          { en: "Fragmented privacy rules across jurisdictions can <b>impede cross-border research</b>.", zh: "各司法管轄區零散不一的隱私法規，可能會阻礙跨境研究。" },
          { en: "Heavy snowstorms <b>severely impeded</b> rescue crews trying to reach the mountain village.", zh: "暴風雪嚴重阻礙了試圖前往山村的搜救隊伍。" }
        ],
        cloze: {
          sentence: "Excessive red tape continues to _____ the rollout of renewable energy grids.",
          answer: "impede",
          zh: "過度的官僚繁文縟節持續阻礙再生能源電網的佈建。",
          hint: "搭配詞：_____ the rollout / progress（阻礙推進）"
        },
        nuance: "字源來自拉丁文「絆住雙腳（ped）」，比 block 更強調「讓前進變得困難緩慢」，而非完全堵死。"
      },
      {
        id: "w_bolster", word: "bolster", ipa: "/ˈbəʊl.stər/", pos: "v.", band: "7.8k · C1",
        zh: "提振；加強；鞏固（信心、經濟或論點）",
        en: "To support, strengthen, or prop up something that needs reinforcement.",
        collocations: [
          { phrase: "bolster confidence / morale", zh: "提振信心／士氣" },
          { phrase: "bolster one's argument", zh: "強化某人的論點" },
          { phrase: "bolster defenses", zh: "加強防禦" }
        ],
        examples: [
          { en: "Stronger-than-expected export numbers helped <b>bolster investor confidence</b>.", zh: "優於預期的出口數據協助提振了投資人信心。" },
          { en: "The hospital hired additional nurses to <b>bolster staffing</b> ahead of winter flu season.", zh: "醫院在冬季流感季前增聘護理師，以強化人力配置。" }
        ],
        cloze: {
          sentence: "The central bank's liquidity pledge was designed to _____ market confidence.",
          answer: "bolster",
          zh: "央行的流動性承諾旨在提振市場信心。",
          hint: "搭配詞：_____ confidence（提振、鞏固信心）"
        },
        nuance: "財經新聞與商業簡報極高頻動詞，替代平凡的 boost / support 立刻顯得專業道地。"
      },
      {
        id: "w_streamline", word: "streamline", ipa: "/ˈstriːm.laɪn/", pos: "v.", band: "7.4k · C1",
        zh: "精簡流程；使更流暢高效",
        en: "To make a system, organization, or process simpler, faster, and more efficient.",
        collocations: [
          { phrase: "streamline operations / workflows", zh: "精簡營運／工作流程" },
          { phrase: "streamline the approval process", zh: "簡化審批流程" },
          { phrase: "a streamlined interface", zh: "極簡流暢的介面" }
        ],
        examples: [
          { en: "The redesign <b>streamlined the checkout workflow</b> from seven screens down to two.", zh: "這次改版將結帳流程從七個畫面精簡到只剩兩個。" },
          { en: "Municipalities are adopting digital portals to <b>streamline permit approvals</b>.", zh: "各市政府正導入數位入口網站，以簡化許可證審批流程。" }
        ],
        cloze: {
          sentence: "New software tools helped the legal team _____ contract reviews by forty percent.",
          answer: "streamline",
          zh: "新軟體工具協助法務團隊將合約審閱流程精簡加快了百分之四十。",
          hint: "搭配詞：_____ workflows / reviews（精簡高效化）"
        },
        nuance: "原指空氣動力學的「流線型設計」，轉喻商業流程「去掉摩擦與贅餘步驟」。"
      },
      {
        id: "w_intricate", word: "intricate", ipa: "/ˈɪn.trɪ.kət/", pos: "adj.", band: "7.4k · C1",
        zh: "錯綜複雜的；精巧細緻的",
        en: "Very complicated or detailed, with many interrelated parts arranged skillfully.",
        collocations: [
          { phrase: "intricate details / patterns", zh: "精巧細緻的細節／紋樣" },
          { phrase: "an intricate web of", zh: "錯綜複雜的……網絡" },
          { phrase: "intricately woven", zh: "精密交織的" }
        ],
        examples: [
          { en: "Mechanical watchmakers spend hundreds of hours assembling <b>intricate gear trains</b>.", zh: "機械製錶師花費數百小時組裝精巧細緻的齒輪傳動機構。" },
          { en: "The investigation uncovered an <b>intricate web of</b> offshore holding companies.", zh: "調查揭露了一個錯綜複雜的離岸控股公司網絡。" }
        ],
        cloze: {
          sentence: "Global semiconductor supply chains depend on an _____ network of specialized suppliers.",
          answer: "intricate",
          zh: "全球半導體供應鏈仰賴一個錯綜複雜的專業供應商網絡。",
          hint: "搭配詞：an _____ network / web（錯綜複雜且精密的）"
        },
        nuance: "與 complicated 不同：intricate 往往帶有「結構精密、令人讚嘆的細緻複雜感」。"
      },
      {
        id: "w_viable", word: "viable", ipa: "/ˈvaɪ.ə.bəl/", pos: "adj.", band: "7.1k · C1",
        zh: "切實可行的；能長期存活運作的",
        en: "Capable of working successfully; feasible and able to survive or sustain itself.",
        collocations: [
          { phrase: "economically / commercially viable", zh: "具備經濟／商業可行性的" },
          { phrase: "a viable alternative", zh: "切實可行的替代方案" },
          { phrase: "minimum viable product (MVP)", zh: "最小可行性產品" }
        ],
        examples: [
          { en: "Falling battery prices have made utility-scale solar storage <b>economically viable</b>.", zh: "電池價格下跌已讓電網級太陽能儲能具備經濟可行性。" },
          { en: "Without a <b>viable alternative</b>, commuters have no choice but to endure rising tolls.", zh: "在缺乏切實可行的替代方案下，通勤族只能忍受不斷上漲的過路費。" }
        ],
        cloze: {
          sentence: "Nuclear fusion is promising, yet remains years away from becoming a commercially _____ power source.",
          answer: "viable",
          zh: "核融合前景可期，但距離成為具備商業可行性的能源仍需數年時間。",
          hint: "搭配詞：commercially _____（具商業可行性的）"
        },
        nuance: "比 possible 更具商業與工程分量：possible 只是「理論上做得到」，viable 是「實務上活得下來、算得過帳」。"
      },
      {
        id: "w_volatile", word: "volatile", ipa: "/ˈvɒl.ə.taɪl/", pos: "adj.", band: "7.5k · C1",
        zh: "劇烈波動的；反覆無常、一觸即發的",
        en: "Liable to change rapidly and unpredictably, especially for the worse.",
        collocations: [
          { phrase: "volatile markets / prices", zh: "劇烈波動的市場／價格" },
          { phrase: "a politically volatile region", zh: "政局動盪一觸即發的地區" },
          { phrase: "market volatility", zh: "市場波動率（名詞）" }
        ],
        examples: [
          { en: "Cryptocurrency valuations remain notoriously <b>volatile</b> during macroeconomic shifts.", zh: "加密貨幣估值在總體經濟變動期間依然以劇烈波動著稱。" },
          { en: "Diplomats urged restraint in an already <b>volatile border region</b>.", zh: "外交官呼籲在這個本已一觸即發的邊境地區保持克制。" }
        ],
        cloze: {
          sentence: "Currency traders braced for another week of _____ exchange rates ahead of the rate decision.",
          answer: "volatile",
          zh: "在利率決議公布前，外匯交易員嚴陣以待又一週劇烈波動的匯率。",
          hint: "詞義：劇烈波動的、不穩定的"
        },
        nuance: "原指化學物質「易揮發、易爆」，引申到金融市場、政局或人的脾氣（a volatile temper）。"
      },
      {
        id: "w_disruptive", word: "disruptive", ipa: "/dɪsˈrʌp.tɪv/", pos: "adj.", band: "7.2k · C1",
        zh: "顛覆性的（商業創新）；干擾破壞秩序的",
        en: "Innovative in a way that radically transforms an industry; or causing trouble and interrupting order.",
        collocations: [
          { phrase: "disruptive technology / innovation", zh: "顛覆性科技／創新" },
          { phrase: "disruptive behavior", zh: "擾亂秩序的行為" },
          { phrase: "a disruptive force in", zh: "……領域的顛覆力量" }
        ],
        examples: [
          { en: "Low-cost index funds proved to be one of the most <b>disruptive innovations</b> in modern finance.", zh: "低成本指數基金證明是現代金融史上最具顛覆性的創新之一。" },
          { en: "The airline enforces a strict zero-tolerance policy toward <b>disruptive passengers</b>.", zh: "該航空公司對擾亂秩序的乘客採取嚴格的零容忍政策。" }
        ],
        cloze: {
          sentence: "Incumbent automakers underestimated how quickly _____ electric startups would capture market share.",
          answer: "disruptive",
          zh: "傳統車廠低估了具顛覆性的電動車新創搶佔市佔率的速度。",
          hint: "搭配詞：_____ innovation / startups（顛覆性的）"
        },
        nuance: "注意語境正負極性：在矽谷與商管語境是高度褒義「顛覆創新」，在教室或機艙語境則是貶義「搗亂干擾」。"
      }
    ]
  },

  {
    levelId: "lvl-3",
    id: "ch-3-4",
    code: "3.4",
    title: "法治、治理與問責",
    subtitle: "Law, Governance & Accountability",
    description: "閱讀國際新聞、政策白皮書與商務合約不可或缺的 7k–8k 治理、合規與道德問責詞彙。",
    words: [
      {
        id: "w_accountable", word: "accountable", ipa: "/əˈkaʊn.tə.bəl/", pos: "adj.", band: "7.1k · C1",
        zh: "須負起責任的；受問責監督的",
        en: "Required or expected to justify actions or decisions; answerable for outcomes.",
        collocations: [
          { phrase: "hold someone accountable for", zh: "追究某人對……的責任（黃金搭配）" },
          { phrase: "public accountability", zh: "公共問責制（名詞）" },
          { phrase: "be directly accountable to", zh: "直接向……負責" }
        ],
        examples: [
          { en: "An independent press exists to <b>hold powerful institutions accountable</b>.", zh: "獨立新聞媒體的存在是為了監督並追究權力機構的責任。" },
          { en: "Automated scoring algorithms must still leave a human decision-maker <b>accountable for</b> errors.", zh: "自動化評分演算法仍必須保留人類決策者來為錯誤負責。" }
        ],
        cloze: {
          sentence: "Shareholders demanded mechanisms to hold executives _____ for repeated compliance failures.",
          answer: "accountable",
          zh: "股東要求建立機制，追究高階主管屢次合規失職的責任。",
          hint: "黃金搭配：hold sb _____ for（追究某人責任）"
        },
        nuance: "hold someone accountable 是英文公共討論與職場管理中出現頻率極高的必背語塊。"
      },
      {
        id: "w_arbitrary", word: "arbitrary", ipa: "/ˈɑː.bɪ.trər.i/", pos: "adj.", band: "7.5k · C1",
        zh: "武斷任意的；毫無依據的；專斷獨行的",
        en: "Based on random choice or personal whim rather than any clear reason, rule, or system.",
        collocations: [
          { phrase: "seem completely arbitrary", zh: "顯得完全武斷毫無根據" },
          { phrase: "an arbitrary deadline / limit", zh: "隨意訂定的截止日／上限" },
          { phrase: "arbitrary exercise of power", zh: "恣意濫用權力" }
        ],
        examples: [
          { en: "Employees resented what felt like an <b>arbitrary return-to-office mandate</b> with no data behind it.", zh: "員工反感這項背後缺乏數據支撐、顯得武斷任意的返工命令。" },
          { en: "Constitutional safeguards exist to prevent the <b>arbitrary exercise of state power</b>.", zh: "憲政保障機制的存在是為了防止國家權力被恣意濫用。" }
        ],
        cloze: {
          sentence: "Critics argued that the age cutoff was entirely _____ and ignored individual readiness.",
          answer: "arbitrary",
          zh: "批評者主張這項年齡門檻完全是武斷訂定的，忽視了個人的準備程度。",
          hint: "詞義：武斷的、缺乏客觀依據的"
        },
        nuance: "常與 random 區分：random 偏向機率隨機，arbitrary 則是強烈批判「決策者拍腦袋、不講道理或濫權」。"
      },
      {
        id: "w_coercion", word: "coercion", ipa: "/kəʊˈɜː.ʃən/", pos: "n.", band: "7.9k · C1",
        zh: "脅迫；威逼強迫",
        en: "The practice of persuading someone to do something by using force, pressure, or threats.",
        collocations: [
          { phrase: "economic / political coercion", zh: "經濟／政治脅迫" },
          { phrase: "under coercion", zh: "在脅迫之下" },
          { phrase: "coerce someone into doing sth", zh: "脅迫某人做某事（動詞）" }
        ],
        examples: [
          { en: "A contract signed <b>under coercion</b> is legally void in almost every jurisdiction.", zh: "在脅迫之下簽署的合約，在幾乎所有司法管轄區內皆屬無效。" },
          { en: "Trade alliances increasingly discuss collective responses to <b>economic coercion</b>.", zh: "貿易聯盟越來越常討論如何集體應對經濟脅迫。" }
        ],
        cloze: {
          sentence: "True consent must be given freely, entirely absent of intimidation or _____.",
          answer: "coercion",
          zh: "真正的同意必須出於自由意願，完全不存在恐嚇或脅迫。",
          hint: "詞義：脅迫、強逼（名詞）"
        },
        nuance: "動詞為 coerce（coerce sb into doing sth），形容詞為 coercive（強制脅迫性的，如 coercive tactics）。"
      },
      {
        id: "w_compliance", word: "compliance", ipa: "/kəmˈplaɪ.əns/", pos: "n.", band: "7.3k · C1",
        zh: "合規；遵守法規；順從配合",
        en: "The action or fact of obeying a rule, law, standard, or official demand.",
        collocations: [
          { phrase: "in compliance with", zh: "符合／遵守……規定" },
          { phrase: "regulatory compliance", zh: "法規遵循（企業高頻）" },
          { phrase: "ensure full compliance", zh: "確保完全合規" }
        ],
        examples: [
          { en: "Every exported device must be certified <b>in compliance with</b> European safety directives.", zh: "每台出口裝置都必須通過認證，以符合歐洲安全指令。" },
          { en: "Fintech startups spend a substantial share of early capital on <b>regulatory compliance</b>.", zh: "金融科技新創將相當大比例的早期資金投入法規遵循。" }
        ],
        cloze: {
          sentence: "The audit confirmed that the hospital was operating in full _____ with data-protection laws.",
          answer: "compliance",
          zh: "審計確認該醫院完全遵守資料保護法規運作。",
          hint: "固定搭配：in full _____ with（完全符合規定）"
        },
        nuance: "對應動詞是 comply with（務必加 with！）；形容詞 compliant（合規的，如 GDPR-compliant）。"
      },
      {
        id: "w_jurisdiction", word: "jurisdiction", ipa: "/ˌdʒʊə.rɪsˈdɪk.ʃən/", pos: "n.", band: "7.7k · C1",
        zh: "司法管轄權；管轄區域",
        en: "The official power to make legal decisions and judgments; the territory over which legal authority extends.",
        collocations: [
          { phrase: "fall under / within the jurisdiction of", zh: "屬於……的管轄範圍" },
          { phrase: "across multiple jurisdictions", zh: "橫跨多個司法管轄區" },
          { phrase: "lack jurisdiction over", zh: "對……無管轄權" }
        ],
        examples: [
          { en: "Maritime piracy on the high seas often raises tangled questions of <b>jurisdiction</b>.", zh: "公海上的海盜行為常引發錯綜複雜的司法管轄權問題。" },
          { en: "Tax enforcement becomes vastly harder when assets move <b>across multiple jurisdictions</b>.", zh: "當資產橫跨多個司法管轄區流動時，稅務執法會變得困難得多。" }
        ],
        cloze: {
          sentence: "The federal agency clarified that local zoning disputes do not fall within its _____.",
          answer: "jurisdiction",
          zh: "聯邦機構澄清，地方土地分區爭議並不屬於其管轄範圍。",
          hint: "搭配詞：fall within one's _____（屬於管轄範圍）"
        },
        nuance: "國際商務、科技法規與新聞報導超高頻詞，記住固定動詞搭配 fall under / fall within + jurisdiction。"
      },
      {
        id: "w_mandate", word: "mandate", ipa: "/ˈmæn.deɪt/", pos: "n. / v.", band: "7.4k · C1",
        zh: "n. 正式授權；強制指令 ／ v. 強制規定",
        en: "An official order or commission to do something; the authority granted by voters to a government.",
        collocations: [
          { phrase: "a clear electoral mandate", zh: "明確的民意授權" },
          { phrase: "mandate disclosure", zh: "強制規定資訊揭露" },
          { phrase: "exceed one's mandate", zh: "逾越職權／授權範圍" }
        ],
        examples: [
          { en: "The sweeping victory gave the new administration a <b>clear mandate</b> to overhaul tax policy.", zh: "壓倒性勝選賦予新政府明確的民意授權，得以全面改革稅制。" },
          { en: "New aviation rules <b>mandate</b> real-time battery diagnostics on all cargo flights.", zh: "新的航空法規強制規定所有貨運航班必須配備即時電池診斷。" }
        ],
        cloze: {
          sentence: "Critics warned that the central bank was stepping beyond its original _____.",
          answer: "mandate",
          zh: "批評者警告央行正跨出其原有的法定授權範圍。",
          hint: "搭配詞：beyond one's _____（逾越授權範圍）"
        },
        nuance: "名詞有兩大高頻義：「選民賦予的政治授權」與「官方強制令」；動詞 mandate 比 require 更具法律強制力。"
      },
      {
        id: "w_negligence", word: "negligence", ipa: "/ˈneɡ.lɪ.dʒəns/", pos: "n.", band: "7.8k · C1",
        zh: "過失；疏忽大意；失職（法律核心詞）",
        en: "Failure to take proper care in doing something, especially resulting in damage or injury to another.",
        collocations: [
          { phrase: "gross negligence", zh: "重大過失（法律固定詞組）" },
          { phrase: "medical negligence", zh: "醫療疏失" },
          { phrase: "guilty of negligence", zh: "構成過失責任" }
        ],
        examples: [
          { en: "The court found the contractor liable for <b>gross negligence</b> after ignoring three structural warnings.", zh: "承包商忽視三次結構安全警告，法院判定其須負重大過失責任。" },
          { en: "Distinguishing honest human error from actionable <b>negligence</b> is central to tort law.", zh: "區分無心之過與可訴究的過失，是侵權法的核心。" }
        ],
        cloze: {
          sentence: "Investigators concluded the bridge collapse was caused by years of inspection _____.",
          answer: "negligence",
          zh: "調查人員認定橋樑倒塌是由多年來檢修疏忽失職所造成。",
          hint: "詞義：疏忽、過失（名詞）"
        },
        nuance: "千萬別與 negligible（微不足道的）搞混！negligence / negligent 是「疏忽失職」，negligible 是「小到可忽略」。"
      },
      {
        id: "w_oversight", word: "oversight", ipa: "/ˈəʊ.və.saɪt/", pos: "n.", band: "7.5k · C1",
        zh: "監督管理（不可數）；無心疏漏（可數）",
        en: "Watchful and responsible supervision; OR an unintentional failure to notice or do something.",
        collocations: [
          { phrase: "independent / regulatory oversight", zh: "獨立／監管機構的監督" },
          { phrase: "an administrative oversight", zh: "行政上的一時疏漏" },
          { phrase: "lack proper oversight", zh: "缺乏適當監督" }
        ],
        examples: [
          { en: "Lawmakers called for stronger <b>independent oversight</b> of frontier AI training runs.", zh: "立法者呼籲對前沿 AI 模型訓練建立更強的獨立監督機制。" },
          { en: "Leaving her name off the acknowledgments was an embarrassing <b>oversight</b>, not a deliberate snub.", zh: "致謝名單漏掉她的名字是一次尷尬的無心疏漏，並非刻意冷落。" }
        ],
        cloze: {
          sentence: "Without transparent board _____, risky off-balance-sheet debts went undetected for years.",
          answer: "oversight",
          zh: "由於缺乏透明的董事會監督，高風險的表外債務多年未被察覺。",
          hint: "搭配詞：board _____（董事會監督）"
        },
        nuance: "經典「反義同形詞（Contronym）」！不可數表「嚴密監督」，加冠詞 an oversight 卻表「不小心漏看犯錯」，必須看語境！"
      },
      {
        id: "w_sanction", word: "sanction", ipa: "/ˈsæŋk.ʃən/", pos: "n. / v.", band: "7.4k · C1",
        zh: "制裁懲罰（常用複數）；正式批准認可（正式）",
        en: "A threatened penalty for disobeying a law or rule; OR official permission or approval for an action.",
        collocations: [
          { phrase: "impose / lift economic sanctions", zh: "實施／解除經濟制裁" },
          { phrase: "official sanction", zh: "官方正式批准" },
          { phrase: "state-sanctioned", zh: "由國家默許或核准的" }
        ],
        examples: [
          { en: "Coalition partners agreed to <b>impose targeted sanctions</b> on banks financing illegal arms.", zh: "聯盟夥伴同意對資助非法武器的銀行實施精準制裁。" },
          { en: "The expedition could not proceed without the <b>official sanction</b> of the antiquities ministry.", zh: "沒有古物部的正式批准，這趟探險無法展開。" }
        ],
        cloze: {
          sentence: "Several nations threatened to impose sweeping trade _____ unless the ceasefire held.",
          answer: "sanctions",
          zh: "數個國家威脅，除非停火協議得以維持，否則將實施全面貿易制裁。",
          hint: "搭配詞：impose trade _____（實施貿易制裁，複數）"
        },
        nuance: "另一個經典「反義同形詞」！複數 sanctions 幾乎總是「制裁」，但單數或動詞 sanction sth 在正式英文常指「官方核准」。"
      },
      {
        id: "w_stipulate", word: "stipulate", ipa: "/ˈstɪp.jə.leɪt/", pos: "v.", band: "7.9k · C1",
        zh: "明文規定；於合約中列明條件",
        en: "To demand or specify a requirement explicitly, typically as part of a contract or agreement.",
        collocations: [
          { phrase: "explicitly stipulate that", zh: "明文規定……" },
          { phrase: "as stipulated in the contract", zh: "如合約所明文規定" },
          { phrase: "stipulation", zh: "明文條件／但書（名詞）" }
        ],
        examples: [
          { en: "The lease <b>explicitly stipulates that</b> tenants may not sublet the studio without written consent.", zh: "租約明文規定，未經書面同意，房客不得轉租該工作室。" },
          { en: "All deliveries must arrive within 48 hours, <b>as stipulated in</b> the service-level agreement.", zh: "如服務水準協議所明定，所有交貨必須於 48 小時內送達。" }
        ],
        cloze: {
          sentence: "The grant agreement clearly _____ that all research datasets must be published openly.",
          answer: "stipulates",
          zh: "補助協議清楚明文規定，所有研究資料集皆須公開釋出。",
          hint: "搭配詞：clearly _____ that（明文規定，注意第三人稱單數）"
        },
        nuance: "合約與法律寫作必備動詞，比 say / require 精準百倍，強調「白紙黑字列明的約束條件」。"
      },
      {
        id: "w_stringent", word: "stringent", ipa: "/ˈstrɪn.dʒənt/", pos: "adj.", band: "7.8k · C1",
        zh: "嚴格苛刻的；嚴密的（法規、標準或審查）",
        en: "Strict, precise, and exacting, especially regarding regulations, criteria, or controls.",
        collocations: [
          { phrase: "stringent regulations / standards", zh: "嚴格的法規／標準" },
          { phrase: "impose stringent requirements", zh: "祭出嚴苛要求" },
          { phrase: "meet stringent safety criteria", zh: "符合嚴格的安全標準" }
        ],
        examples: [
          { en: "Medical implants must pass <b>stringent clinical testing</b> before reaching patients.", zh: "醫療植入物在用於病患之前，必須通過極為嚴格的臨床測試。" },
          { en: "Banks introduced more <b>stringent lending criteria</b> following the regional credit crunch.", zh: "區域信貸緊縮後，銀行導入了更嚴格的放款標準。" }
        ],
        cloze: {
          sentence: "Aviation authorities enforce _____ maintenance checks on every commercial airframe.",
          answer: "stringent",
          zh: "民航主管機關對每架商用機體實施嚴密嚴格的維修檢查。",
          hint: "搭配詞：_____ checks / regulations（嚴格嚴密的）"
        },
        nuance: "比 strict 更正式、更常修飾「法規、標準、安檢、條件」，一般不拿來形容「嚴厲的老師或父母」。"
      },
      {
        id: "w_unilateral", word: "unilateral", ipa: "/ˌjuː.nɪˈlæt.ər.əl/", pos: "adj.", band: "7.6k · C1",
        zh: "單方面的；未經他方同意逕自採取的",
        en: "Performed by or affecting only one person, group, or country without the agreement of others.",
        collocations: [
          { phrase: "unilateral action / decision", zh: "單方面行動／決定" },
          { phrase: "a unilateral ceasefire", zh: "單方面停火" },
          { phrase: "act unilaterally", zh: "單方面逕行採取行動（副詞）" }
        ],
        examples: [
          { en: "Allies warned against <b>unilateral tariff hikes</b> that could fracture the regional pact.", zh: "盟友警告不要採取單方面調高關稅的行動，以免撕裂區域協定。" },
          { en: "The platform cannot <b>unilaterally alter</b> revenue splits without triggering developer backlash.", zh: "平台無法在不引發開發者反彈的情況下，單方面修改分潤比例。" }
        ],
        cloze: {
          sentence: "The union condemned management's _____ decision to cut pension contributions without negotiation.",
          answer: "unilateral",
          zh: "工會譴責管理層未經協商就單方面削減退休金提撥的決定。",
          hint: "詞義：單方面的（對應 bilateral 雙邊、multilateral 多邊）"
        },
        nuance: "建議連同字族一起記：unilateral（單邊）、bilateral（雙邊）、multilateral（多邊），國際報導幾乎天天出現。"
      }
    ]
  }
);
