// Calibrated Vocabulary Size Test Bank (1,000 - 20,000 Word Families)
// Paul Nation VST methodology: 10 frequency bands x 4 calibrated items = 40 items

window.VOCAB_TEST_BANK = [
  // BAND 1: 1k - 2k (A2)
  {
    id: "t1_1", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "borrow", ipa: "/ˈbɒr.oʊ/", pos: "v.",
    context: "Can I borrow your umbrella for the afternoon?",
    contextZh: "我下午可以向你借一下雨傘嗎？",
    options: ["暫時借用", "徹底修理", "隨手丟棄", "仔細檢查"],
    optionNotes: [
      "正解：borrow 指向別人「借入、暫時借用」，句中指下午暫時借用雨傘。",
      "誤選項：「徹底修理」對應 repair / fix / overhaul，與 borrow 的借入動作無關。",
      "誤選項：「隨手丟棄」對應 discard / throw away，與向人商借物品的語境相反。",
      "誤選項：「仔細檢查」對應 inspect / examine，無法表達暫時借用的意思。"
    ],
    answer: 0,
    note: "borrow sth from sb（向某人借入）；借出給別人則用 lend。"
  },
  {
    id: "t1_2", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "crowd", ipa: "/kraʊd/", pos: "n.",
    context: "A large crowd gathered outside the station.",
    contextZh: "車站外聚集了一大群人。",
    options: ["暴風雨", "人群", "行李箱", "時間表"],
    optionNotes: [
      "誤選項：「暴風雨」對應 storm / tempest，容易與 cloud（雲）拼字混淆，但 crowd 指人潮。",
      "正解：crowd 指聚集在某處的「人群、群眾」，常搭配 gather（聚集）。",
      "誤選項：「行李箱」對應 suitcase / luggage，雖常見於車站語境，但並非 crowd 的意思。",
      "誤選項：「時間表」對應 timetable / schedule，同樣是車站情境干擾項。"
    ],
    answer: 1,
    note: "a crowd of people（一群人）；draw a crowd（吸引人潮）。"
  },
  {
    id: "t1_3", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "arrange", ipa: "/əˈreɪndʒ/", pos: "v.",
    context: "She will arrange the meeting for next Tuesday.",
    contextZh: "她會把會議安排在下週二。",
    options: ["取消", "忘記", "安排", "拒絕"],
    optionNotes: [
      "誤選項：「取消」對應 cancel / call off，與句中為下週二排定會議的語意相反。",
      "誤選項：「忘記」對應 forget / overlook，無法與 for next Tuesday 構成合理搭配。",
      "正解：arrange 指「安排、籌備、整理」，常接時間或活動如 arrange a meeting。",
      "誤選項：「拒絕」對應 refuse / decline / reject，與 arrange 無關。"
    ],
    answer: 2,
    note: "arrange a meeting（安排會議）／ arrange for sb to do sth（安排某人做某事）。"
  },
  {
    id: "t1_4", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "narrow", ipa: "/ˈnær.oʊ/", pos: "adj.",
    context: "The car could barely fit through the narrow street.",
    contextZh: "這輛車幾乎勉強才能開過這條狹窄的街道。",
    options: ["吵雜的", "昂貴的", "狹窄的", "平坦的"],
    optionNotes: [
      "誤選項：「吵雜的」對應 noisy / loud，與車輛是否能勉強通過無關。",
      "誤選項：「昂貴的」對應 expensive / costly，通常形容價格而非街道寬度。",
      "正解：narrow 指「狹窄的、勉強的」，呼應句中 could barely fit through（幾乎過不去）。",
      "誤選項：「平坦的」對應 flat / level，無法解釋為何車子難以通過。"
    ],
    answer: 2,
    note: "a narrow escape（死裡逃生）；narrow down（縮小範圍）。"
  },

  // BAND 2: 2k - 4k (B1)
  {
    id: "t2_1", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "reluctant", ipa: "/rɪˈlʌk.tənt/", pos: "adj.",
    context: "He seemed reluctant to talk about his past.",
    contextZh: "他似乎不太情願談論自己的過去。",
    options: ["興高采烈的", "不情願的", "經驗豐富的", "粗心大意的"],
    optionNotes: [
      "誤選項：「興高采烈的」對應 eager / enthusiastic / thrilled，與 reluctant 語意正好相反。",
      "正解：reluctant 指「不情願的、勉強的」，常以 be reluctant to do sth 表達遲疑抗拒。",
      "誤選項：「經驗豐富的」對應 experienced / seasoned，與談論過去的態度無關。",
      "誤選項：「粗心大意的」對應 careless / reckless，無法說明不想談論過去的心態。"
    ],
    answer: 1,
    note: "be reluctant to do sth（不情願做某事）；名詞為 reluctance。"
  },
  {
    id: "t2_2", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "maintain", ipa: "/meɪnˈteɪn/", pos: "v.",
    context: "It is difficult to maintain such a high speed for hours.",
    contextZh: "要連續好幾個小時維持如此高的速度並不容易。",
    options: ["維持；主張", "破壞；摧毀", "模仿；抄襲", "隱藏；掩蓋"],
    optionNotes: [
      "正解：maintain 指「維持、保養」，也可指「堅稱、主張」，句中指長時間維持高速。",
      "誤選項：「破壞；摧毀」對應 destroy / damage / ruin，與維持原狀語意相反。",
      "誤選項：「模仿；抄襲」對應 imitate / mimic / copy，與速度搭配不合。",
      "誤選項：「隱藏；掩蓋」對應 conceal / hide，與句中 for hours 持續高速的語境不符。"
    ],
    answer: 0,
    note: "maintain momentum（維持動能）；maintain that...（堅稱……）。"
  },
  {
    id: "t2_3", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "scarce", ipa: "/skers/", pos: "adj.",
    context: "Fresh water became scarce during the long summer.",
    contextZh: "漫長的夏季期間，淡水變得相當稀缺。",
    options: ["清澈的", "稀缺的", "危險的", "廉價的"],
    optionNotes: [
      "誤選項：「清澈的」對應 clear / transparent，形容水質而非數量短缺。",
      "正解：scarce 指「稀缺的、不足的」，呼應漫長乾熱夏季造成淡水短缺的情境。",
      "誤選項：「危險的」對應 dangerous / hazardous，易與 scared（害怕的）字形混淆。",
      "誤選項：「廉價的」對應 cheap / inexpensive，與資源短缺的語意相反。"
    ],
    answer: 1,
    note: "scarce resources（稀缺資源）；make oneself scarce（溜走避開）。"
  },
  {
    id: "t2_4", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "acquire", ipa: "/əˈkwaɪər/", pos: "v.",
    context: "It takes years to acquire fluency in a new language.",
    contextZh: "要習得一門新語言的流利度需要耗費數年時間。",
    options: ["放棄", "獲得；習得", "懷疑", "翻譯"],
    optionNotes: [
      "誤選項：「放棄」對應 abandon / give up，與耗費多年精進語言的語意相反。",
      "正解：acquire 指透過努力或學習「獲得、習得（技能或知識）」，亦可指併購。",
      "誤選項：「懷疑」對應 doubt / suspect，常與 inquire（詢問）或 require（需要）混淆。",
      "誤選項：「翻譯」對應 translate / interpret，雖與語言相關，但非 acquire 之義。"
    ],
    answer: 1,
    note: "acquire a taste for（逐漸喜歡上）；acquire skills（習得技能）。"
  },

  // BAND 3: 4k - 6k (B2)
  {
    id: "t3_1", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "ambiguous", ipa: "/æmˈbɪɡ.ju.əs/", pos: "adj.",
    context: "The wording of the contract was deliberately ambiguous.",
    contextZh: "這份合約的措辭刻意寫得模稜兩可。",
    options: ["模稜兩可的", "極其嚴苛的", "完全透明的", "過時陳舊的"],
    optionNotes: [
      "正解：ambiguous 指「模稜兩可的、含糊不清的」，字根 ambi-（兩者）暗示可有不只一種解讀。",
      "誤選項：「極其嚴苛的」對應 stringent / harsh / rigorous，無法表現雙重解讀的模糊感。",
      "誤選項：「完全透明的」對應 transparent / unambiguous / explicit，與 ambiguous 正好相反。",
      "誤選項：「過時陳舊的」對應 obsolete / outdated / archaic，與合約語意模糊無關。"
    ],
    answer: 0,
    note: "ambiguous language（含糊的措辭）／ morally ambiguous（道德上模糊的）。"
  },
  {
    id: "t3_2", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "deteriorate", ipa: "/dɪˈtɪr.i.ə.reɪt/", pos: "v.",
    context: "Relations between the two neighbors began to deteriorate.",
    contextZh: "這兩戶鄰居之間的關係開始惡化。",
    options: ["迅速改善", "逐漸惡化", "暫時凍結", "公開和解"],
    optionNotes: [
      "誤選項：「迅速改善」對應 improve / ameliorate，與 deteriorate 的貶義方向相反。",
      "正解：deteriorate 指狀態、品質或關係「惡化、變壞」，字根源自拉丁文「更差」。",
      "誤選項：「暫時凍結」對應 freeze / stall / suspend，指停滯而非每況愈下。",
      "誤選項：「公開和解」對應 reconcile，與關係變壞的意思相反。"
    ],
    answer: 1,
    note: "deteriorate rapidly（迅速惡化）／ deteriorating conditions（惡化的情況）。"
  },
  {
    id: "t3_3", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "plausible", ipa: "/ˈplɔː.zə.bəl/", pos: "adj.",
    context: "She offered a plausible explanation for the delay.",
    contextZh: "她為這次延誤提出了一個看似合理的解釋。",
    options: ["荒謬可笑的", "看似合理的", "令人震驚的", "過於簡短的"],
    optionNotes: [
      "誤選項：「荒謬可笑的」對應 absurd / ridiculous / implausible，是 plausible 的反義詞。",
      "正解：plausible 指說法「看似合理、合情理且具可信度的」，但未必已百分之百證實。",
      "誤選項：「令人震驚的」對應 shocking / startling / astounding，與合理性無關。",
      "誤選項：「過於簡短的」對應 brief / terse / curt，與解釋是否令人信服無關。"
    ],
    answer: 1,
    note: "plausible deniability（合理推諉）；a plausible theory（看似合理的理論）。"
  },
  {
    id: "t3_4", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "compel", ipa: "/kəmˈpel/", pos: "v.",
    context: "The new evidence may compel the court to reopen the case.",
    contextZh: "這項新證據可能會迫使法院重啟本案調查。",
    options: ["說服並安撫", "迫使；強迫", "允許並鼓勵", "延後並擱置"],
    optionNotes: [
      "誤選項：「說服並安撫」對應 persuade / appease，語氣遠較 compel 溫和，缺乏強制力。",
      "正解：compel 指以力量、壓力或證據「迫使、強迫」某人不得不做某事（字根 -pel 表推動）。",
      "誤選項：「允許並鼓勵」對應 permit / encourage，與強制重審的語意不符。",
      "誤選項：「延後並擱置」對應 postpone / defer / shelve，與重啟案件語意相反。"
    ],
    answer: 1,
    note: "feel compelled to do sth（覺得不得不做）；compelling argument（極具說服力的論點）。"
  },

  // BAND 4: 6k - 8k (C1)
  {
    id: "t4_1", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "mitigate", ipa: "/ˈmɪt.ɪ.ɡeɪt/", pos: "v.",
    context: "The agency introduced measures to mitigate the impact.",
    contextZh: "該機構推出多項措施以減輕衝擊。",
    options: ["徹底放大", "減輕；緩和", "精準預測", "全面記錄"],
    optionNotes: [
      "誤選項：「徹底放大」對應 amplify / magnify / aggravate，與 mitigate 語意完全相反。",
      "正解：mitigate 指「減輕、緩和」風險、損害或痛苦，常見於政策與商業報告。",
      "誤選項：「精準預測」對應 predict / forecast / anticipate，與採取措施降低傷害不同。",
      "誤選項：「全面記錄」對應 document / chronicle，無「減輕衝擊」之意。"
    ],
    answer: 1,
    note: "mitigate risk（降低風險）／ mitigate the fallout（減輕負面影響）。"
  },
  {
    id: "t4_2", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "ubiquitous", ipa: "/juːˈbɪk.wɪ.təs/", pos: "adj.",
    context: "Smartphones have become ubiquitous in modern daily life.",
    contextZh: "智慧型手機在現代日常生活中已變得無所不在。",
    options: ["無所不在的", "極其罕見的", "價格高昂的", "容易損壞的"],
    optionNotes: [
      "正解：ubiquitous 指「無所不在的、隨處可見的」，源自拉丁文 ubique（到處）。",
      "誤選項：「極其罕見的」對應 rare / scarce / uncommon，為 ubiquitous 的反義詞。",
      "誤選項：「價格高昂的」對應 costly / exorbitant / pricey，與普及度無關。",
      "誤選項：「容易損壞的」對應 fragile / delicate / brittle，與智慧型手機隨處可見的語境不符。"
    ],
    answer: 0,
    note: "ubiquitous presence（隨處可見的存在）；名詞為 ubiquity。"
  },
  {
    id: "t4_3", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "pragmatic", ipa: "/præɡˈmæt.ɪk/", pos: "adj.",
    context: "They took a pragmatic approach to solving the budget crisis.",
    contextZh: "他們採取務實的做法來解決這場預算危機。",
    options: ["理想主義的", "務實的", "過於情緒化的", "墨守成規的"],
    optionNotes: [
      "誤選項：「理想主義的」對應 idealistic / utopian，正好與 pragmatic（重視實際可行性）相對。",
      "正解：pragmatic 指「務實的、講求實效的」，著重現實條件而非空泛理論。",
      "誤選項：「過於情緒化的」對應 emotional / sentimental，與理性務實的處事方式不符。",
      "誤選項：「墨守成規的」對應 dogmatic / rigid / hidebound，指僵化守舊而非靈活務實。"
    ],
    answer: 1,
    note: "a pragmatic solution（務實的解決方案）／ pragmatic compromise（務實的妥協）。"
  },
  {
    id: "t4_4", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "scrutinize", ipa: "/ˈskruː.tɪ.naɪz/", pos: "v.",
    context: "Auditors will scrutinize every line of the financial report.",
    contextZh: "稽核人員將會仔細審查這份財務報告的每一行內容。",
    options: ["草草簽署", "仔細審查", "刻意隱瞞", "重新編排"],
    optionNotes: [
      "誤選項：「草草簽署」對應 rubber-stamp / sign off hastily，與稽核人員逐行細查正好相反。",
      "正解：scrutinize 指「仔細審查、嚴密檢視」，特別用於挑出細微錯誤或漏洞。",
      "誤選項：「刻意隱瞞」對應 conceal / cover up / suppress，與審計公開查核的語意不符。",
      "誤選項：「重新編排」對應 rearrange / reformat，僅指版面調整而非深入審查。"
    ],
    answer: 1,
    note: "under close scrutiny（在嚴密審查之下）；名詞為 scrutiny。"
  },

  // BAND 5: 8k - 10k (C1+)
  {
    id: "t5_1", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "exacerbate", ipa: "/ɪɡˈzæs.ə.beɪt/", pos: "v.",
    context: "The sudden policy shift could exacerbate existing tensions.",
    contextZh: "這項突如其來的政策轉向可能會加劇原本就存在的緊張局勢。",
    options: ["使惡化；加劇", "徹底化解", "暫時轉移", "客觀評估"],
    optionNotes: [
      "正解：exacerbate 指使既有的問題、衝突或症狀「更加惡化、加劇」。",
      "誤選項：「徹底化解」對應 resolve / defuse / alleviate，與 exacerbate 語意相反。",
      "誤選項：「暫時轉移」對應 divert / deflect / shift，指轉移焦點而非火上加油。",
      "誤選項：「客觀評估」對應 assess / evaluate，屬中性檢視動作，無惡化之意。"
    ],
    answer: 0,
    note: "exacerbate a problem（使問題惡化）／ exacerbate inequality（加劇不平等）。"
  },
  {
    id: "t5_2", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "ephemeral", ipa: "/ɪˈfem.ər.əl/", pos: "adj.",
    context: "Fame on social media is often surprisingly ephemeral.",
    contextZh: "社群媒體上的名氣往往短暫得令人驚訝。",
    options: ["永恆不朽的", "短暫的；轉瞬即逝的", "極具爭議的", "深思熟慮的"],
    optionNotes: [
      "誤選項：「永恆不朽的」對應 eternal / enduring / perpetual，為 ephemeral 的反義詞。",
      "正解：ephemeral 指「短暫的、曇花一現的」，希臘字源原指「僅存活一天的」。",
      "誤選項：「極具爭議的」對應 controversial / contentious，與名氣存續時間長短無關。",
      "誤選項：「深思熟慮的」對應 deliberate / thoughtful / considered，與本字無關。"
    ],
    answer: 1,
    note: "ephemeral beauty（轉瞬即逝的美）／ ephemeral trends（曇花一現的潮流）。"
  },
  {
    id: "t5_3", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "staunch", ipa: "/stɔːntʃ/", pos: "adj.",
    context: "She remained a staunch supporter of educational reform.",
    contextZh: "她始終是教育改革的堅定支持者。",
    options: ["搖擺不定的", "堅定的；忠實的", "冷漠旁觀的", "暗中反對的"],
    optionNotes: [
      "誤選項：「搖擺不定的」對應 wavering / fickle / ambivalent，與 staunch 堅定不移相反。",
      "正解：staunch 形容立場或信念「堅定的、忠貞的」，常搭配 supporter / ally / critic。",
      "誤選項：「冷漠旁觀的」對應 indifferent / detached / apathetic，缺乏積極支持的忠誠感。",
      "誤選項：「暗中反對的」對應 covertly opposed，與 supporter（支持者）的語意矛盾。"
    ],
    answer: 1,
    note: "a staunch advocate（堅定倡議者）／ staunch ally（堅定盟友）。"
  },
  {
    id: "t5_4", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "corroborate", ipa: "/kəˈrɒb.ə.reɪt/", pos: "v.",
    context: "Two independent witnesses came forward to corroborate his account.",
    contextZh: "兩名獨立目擊證人挺身而出，佐證了他的說法。",
    options: ["推翻並反駁", "佐證；證實", "誇大其詞", "逐字記錄"],
    optionNotes: [
      "誤選項：「推翻並反駁」對應 refute / contradict / debunk，與 corroborate 相反。",
      "正解：corroborate 指提出額外證據或證詞來「佐證、證實」既有陳述或理論。",
      "誤選項：「誇大其詞」對應 exaggerate / embellish，指渲染誇張而非證實真偽。",
      "誤選項：「逐字記錄」對應 transcribe，易與 collaborate（合作）或 record 混淆。"
    ],
    answer: 1,
    note: "corroborate a claim（佐證說法）／ corroborating evidence（佐證證據）。"
  },

  // BAND 6: 10k - 12k (C2)
  {
    id: "t6_1", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "equivocate", ipa: "/ɪˈkwɪv.ə.keɪt/", pos: "v.",
    context: "When pressed for a direct answer, the spokesperson began to equivocate.",
    contextZh: "當被追問要求正面答覆時，發言人開始含糊其詞、打起太極。",
    options: ["坦率承認", "含糊其詞；打太極", "憤怒反擊", "詳細舉證"],
    optionNotes: [
      "誤選項：「坦率承認」對應 admit candidly / own up，與迴避正面回答正好相反。",
      "正解：equivocate 字根 equi-（相等）+ voc-（聲音），指刻意用模稜兩可的措辭「含糊其詞、規避表態」。",
      "誤選項：「憤怒反擊」對應 retaliate / lash out，強調情緒對抗而非言語閃躲。",
      "誤選項：「詳細舉證」對應 substantiate / elaborate with evidence，與迴避問題不符。"
    ],
    answer: 1,
    note: "equivocate over/on an issue（在某議題上打太極）；名詞 equivocation（含糊推託）。"
  },
  {
    id: "t6_2", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "ostensible", ipa: "/ɒˈsten.sə.bəl/", pos: "adj.",
    context: "His ostensible reason for visiting was to inspect the factory.",
    contextZh: "他這次造訪表面的理由是視察工廠。",
    options: ["表面的；名義上的", "隱藏在內心深處的", "無可爭議的", "極其荒謬的"],
    optionNotes: [
      "正解：ostensible 指「表面的、名義上的、貌似的」，通常暗示背後另有真正的隱情或動機。",
      "誤選項：「隱藏在內心深處的」對應 ulterior / underlying / covert，正好是 ostensible 的反面。",
      "誤選項：「無可爭議的」對應 indisputable / undeniable，與「表面說法未必為真」的語感不符。",
      "誤選項：「極其荒謬的」對應 preposterous / absurd，與名義上的理由無關。"
    ],
    answer: 0,
    note: "ostensible purpose（表面目的）；副詞 ostensibly（表面上、名義上）。"
  },
  {
    id: "t6_3", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "recalcitrant", ipa: "/rɪˈkæl.sɪ.trənt/", pos: "adj.",
    context: "The committee struggled to deal with a recalcitrant member.",
    contextZh: "委員會費盡心力應付一位桀驁不馴、拒不配合的成員。",
    options: ["極度順從的", "桀驁不馴的；頑抗的", "健忘糊塗的", "過度熱心的"],
    optionNotes: [
      "誤選項：「極度順從的」對應 compliant / docile / submissive，與 recalcitrant 語意相反。",
      "正解：recalcitrant 原指馬匹「向後踢腿不服管教」，引申為「頑抗權威、拒不配合的」。",
      "誤選項：「健忘糊塗的」對應 forgetful / absent-minded，無法解釋為何委員會難以管束。",
      "誤選項：「過度熱心的」對應 overzealous / officious，並非抗拒合作之意。"
    ],
    answer: 1,
    note: "recalcitrant attitude（不配合的態度）／ recalcitrant minority（不願配合的少數派）。"
  },
  {
    id: "t6_4", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "amalgamate", ipa: "/əˈmæl.ɡə.meɪt/", pos: "v.",
    context: "The two regional banks decided to amalgamate next spring.",
    contextZh: "這兩家區域銀行決定於明年春季合併。",
    options: ["宣布破產", "合併；融合", "分拆獨立", "互相控告"],
    optionNotes: [
      "誤選項：「宣布破產」對應 declare bankruptcy / go insolvent，並非組織整併之意。",
      "正解：amalgamate 指組織、企業或元素「合併、融合為一體」，原指金屬與水銀合成汞齊。",
      "誤選項：「分拆獨立」對應 spin off / demerge / split up，是 amalgamate 的反義詞。",
      "誤選項：「互相控告」對應 litigate / sue each other，與兩家銀行攜手整併無關。"
    ],
    answer: 1,
    note: "amalgamate into（合併成）／ an amalgamation of styles（多種風格的融合）。"
  },

  // BAND 7: 12k - 14k (Native Core+)
  {
    id: "t7_1", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "obsequious", ipa: "/əbˈsiː.kwi.əs/", pos: "adj.",
    context: "The manager disliked the clerk's obsequious manner.",
    contextZh: "經理很反感那位職員卑躬屈膝、阿諛奉承的態度。",
    options: ["傲慢無禮的", "諂媚奉承的；卑躬屈膝的", "冷靜克制的", "漫不經心的"],
    optionNotes: [
      "誤選項：「傲慢無禮的」對應 arrogant / haughty / insolent，與過分討好的姿態正好相反。",
      "正解：obsequious 含強烈貶義，形容對上司或權貴「卑躬屈膝、過分諂媚奉承的」。",
      "誤選項：「冷靜克制的」對應 composed / restrained，通常為褒義或中性，不合經理反感的語境。",
      "誤選項：「漫不經心的」對應 nonchalant / casual / offhand，缺乏刻意巴結討好之意。"
    ],
    answer: 1,
    note: "obsequious flattery（阿諛奉承）；同義近字包括 sycophantic、fawning。"
  },
  {
    id: "t7_2", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "perfunctory", ipa: "/pəˈfʌŋk.tər.i/", pos: "adj.",
    context: "He gave the document only a perfunctory glance before signing.",
    contextZh: "他在簽署前只對那份文件敷衍地瞥了一眼。",
    options: ["敷衍了事的；例行公事的", "鉅細靡遺的", "充滿敵意的", "極具洞察力的"],
    optionNotes: [
      "正解：perfunctory 指做事缺乏熱忱與專注、「敷衍了事的、走個過場的」，呼應句中 only... glance。",
      "誤選項：「鉅細靡遺的」對應 thorough / meticulous / exhaustive，為 perfunctory 的反義詞。",
      "誤選項：「充滿敵意的」對應 hostile / antagonistic，與草率看一眼無關。",
      "誤選項：「極具洞察力的」對應 insightful / penetrating，與敷衍心態相反。"
    ],
    answer: 0,
    note: "a perfunctory nod（敷衍點頭）／ perfunctory apology（敷衍的道歉）。"
  },
  {
    id: "t7_3", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "enervate", ipa: "/ˈen.ə.veɪt/", pos: "v.",
    context: "The relentless humidity seemed to enervate everyone in the room.",
    contextZh: "揮之不去的濕熱似乎抽乾了屋內每個人的精力。",
    options: ["使精力充沛", "使衰弱；消耗精力", "使情緒激動", "使思緒清晰"],
    optionNotes: [
      "誤選項：「使精力充沛」對應 energize / invigorate；最常見的假朋友陷阱，enervate 意思正好相反！",
      "正解：enervate 字根 e-（去除）+ nerv-（神經／力氣），指「使精疲力竭、使衰弱無力」。",
      "誤選項：「使情緒激動」對應 agitate / stir up，與濕悶天氣讓人提不起勁的語感不符。",
      "誤選項：「使思緒清晰」對應 clarify / sharpen，與身心倦怠無力相反。"
    ],
    answer: 1,
    note: "極易與 energize 混淆！enervate 是「使失去元氣／削弱」；形容詞為 enervating。"
  },
  {
    id: "t7_4", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "disparate", ipa: "/ˈdɪs.pər.ət/", pos: "adj.",
    context: "The festival brought together artists from disparate backgrounds.",
    contextZh: "這場藝術節匯聚了來自截然不同背景的藝術家。",
    options: ["迥然不同的；無關聯的", "極其貧困的", "高度相似的", "聲名顯赫的"],
    optionNotes: [
      "正解：disparate 字根 dis-（分開）+ par（相等），指本質上「迥然不同、難以相提並論的」。",
      "誤選項：「極其貧困的」對應 destitute / impoverished，容易受 desperate（絕望的）字形干擾。",
      "誤選項：「高度相似的」對應 homogeneous / akin / comparable，與 disparate 語意相反。",
      "誤選項：「聲名顯赫的」對應 illustrious / eminent / renowned，與背景差異無關。"
    ],
    answer: 0,
    note: "disparate elements（截然不同的元素）／ disparate groups（迥異的群體）；注意與 desperate 區分。"
  },

  // BAND 8: 14k - 16k (Literary / GRE)
  {
    id: "t8_1", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "perspicacious", ipa: "/ˌpɜː.spɪˈkeɪ.ʃəs/", pos: "adj.",
    context: "Her perspicacious remarks cut straight to the heart of the debate.",
    contextZh: "她極具洞察力的發言直指這場辯論的核心。",
    options: ["有洞察力的；敏銳的", "囉嗦冗長的", "固執己見的", "令人困惑的"],
    optionNotes: [
      "正解：perspicacious 字根 per-（穿透）+ spic-（看），指眼光銳利、「具高度洞察力的」。",
      "誤選項：「囉嗦冗長的」對應 verbose / loquacious / prolix，與直指核心的精準發言相反。",
      "誤選項：「固執己見的」對應 obstinate / opinionated / pigheaded，含貶義且非洞察力之意。",
      "誤選項：「令人困惑的」對應 perplexing / baffling / opaque，與看透本質的意思相反。"
    ],
    answer: 0,
    note: "perspicacious observer（目光如炬的觀察者）；區分 perspicuous（文章表達清晰的）。"
  },
  {
    id: "t8_2", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "invective", ipa: "/ɪnˈvek.tɪv/", pos: "n.",
    context: "The editorial degenerated into bitter personal invective.",
    contextZh: "這篇社論淪為充滿惡意的人身謾罵。",
    options: ["熱烈讚美", "惡毒謾罵；痛斥", "客觀推理", "幽默反諷"],
    optionNotes: [
      "誤選項：「熱烈讚美」對應 praise / accolade / panegyric，與 degenerated into bitter... 的負面語氣相反。",
      "正解：invective（不可數名詞）指尖酸刻薄、充滿敵意的「惡毒謾罵、痛斥言辭」。",
      "誤選項：「客觀推理」對應 objective reasoning / deduction，與社論「墮落淪為」的貶抑語境矛盾。",
      "誤選項：「幽默反諷」對應 satire / irony / banter，語氣較輕巧，不如 invective 猛烈惡毒。"
    ],
    answer: 1,
    note: "a stream of invective（連珠炮般的謾罵）／ hurl invective at sb（對某人破口大罵）。"
  },
  {
    id: "t8_3", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "laconic", ipa: "/ləˈkɒn.ɪk/", pos: "adj.",
    context: "Known for his laconic style, he replied with a single word.",
    contextZh: "他向來以言簡意賅聞名，這次也只回了一個字。",
    options: ["簡潔精煉的；言簡意賅的", "憂鬱多愁的", "浮誇華麗的", "尖酸刻薄的"],
    optionNotes: [
      "正解：laconic 源自古希臘斯巴達所在的 Laconia 地區，形容談吐或文風「簡潔精煉、惜字如金的」。",
      "誤選項：「憂鬱多愁的」對應 melancholic / lugubrious，易與字形相近字混淆，但與只回一字無關。",
      "誤選項：「浮誇華麗的」對應 bombastic / ornate / grandiloquent，與簡潔風格正好相反。",
      "誤選項：「尖酸刻薄的」對應 caustic / acerbic / mordant，強調攻擊性而非簡短。"
    ],
    answer: 0,
    note: "源自斯巴達（Laconia）人的簡短說話風格：a laconic reply（言簡意賅的回覆）。"
  },
  {
    id: "t8_4", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "apocryphal", ipa: "/əˈpɒk.rɪ.fəl/", pos: "adj.",
    context: "Most historians believe that famous anecdote is apocryphal.",
    contextZh: "多數歷史學家認為那則著名的軼事其實是杜撰流傳的。",
    options: ["確鑿無疑的", "真偽難辨的；杜撰的", "極具啟發性的", "家喻戶曉的"],
    optionNotes: [
      "誤選項：「確鑿無疑的」對應 authentic / verified / corroborated，是 apocryphal 的反義詞。",
      "正解：apocryphal 指流傳甚廣但來源可疑、「真偽難辨或出於杜撰的」（源自聖經外典 Apocrypha）。",
      "誤選項：「極具啟發性的」對應 edifying / illuminating / inspiring，未觸及史實真偽。",
      "誤選項：「家喻戶曉的」對應 well-known / household，句中已用 famous，apocryphal 強調其不可信。"
    ],
    answer: 1,
    note: "an apocryphal story（可能是杜撰流傳的軼事）；常出現在史學與新聞評論中。"
  },

  // BAND 9: 16k - 18k (Scholarly)
  {
    id: "t9_1", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "pusillanimous", ipa: "/ˌpjuː.sɪˈlæn.ɪ.məs/", pos: "adj.",
    context: "Critics condemned the leadership as pusillanimous in the face of pressure.",
    contextZh: "評論家痛批領導階層在壓力面前膽小怯懦、毫無擔當。",
    options: ["膽小怯懦的；缺乏勇氣的", "慷慨大度的", "野心勃勃的", "狡猾多端的"],
    optionNotes: [
      "正解：pusillanimous 字根 pusill-（微小）+ anim-（心靈／勇氣），指「膽小怯懦、缺乏決斷勇氣的」。",
      "誤選項：「慷慨大度的」對應 magnanimous（字根 magn- 大 + anim- 心靈），為極易混淆的反義詞！",
      "誤選項：「野心勃勃的」對應 ambitious / driven，與在壓力下退縮的批評語境不符。",
      "誤選項：「狡猾多端的」對應 wily / cunning / Machiavellian，強調權謀而非膽怯。"
    ],
    answer: 0,
    note: "與 magnanimous（寬宏大量）相對；pusillanimous response（怯懦的回應）。"
  },
  {
    id: "t9_2", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "recondite", ipa: "/ˈrek.ən.daɪt/", pos: "adj.",
    context: "His thesis dealt with a recondite corner of medieval law.",
    contextZh: "他的論文探討中世紀法律中一個深奧冷門的領域。",
    options: ["淺顯易懂的", "深奧難懂的；冷門晦澀的", "廣受歡迎的", "充滿爭議的"],
    optionNotes: [
      "誤選項：「淺顯易懂的」對應 accessible / lucid / straightforward，是 recondite 的反義詞。",
      "正解：recondite 指知識、學問或典故「深奧難懂、鮮為人知且冷門晦澀的」。",
      "誤選項：「廣受歡迎的」對應 popular / mainstream，與冷門偏僻的學術角落意思相反。",
      "誤選項：「充滿爭議的」對應 polemical / contentious，與艱深晦澀無直接關聯。"
    ],
    answer: 1,
    note: "recondite knowledge（冷門深奧的知識）／ recondite allusions（晦澀的典故）。"
  },
  {
    id: "t9_3", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "vituperative", ipa: "/vɪˈtjuː.pər.ə.tɪv/", pos: "adj.",
    context: "The review was unusually vituperative, attacking the author personally.",
    contextZh: "這篇書評措辭異常刻薄痛罵，甚至對作者展開人身攻擊。",
    options: ["充滿溢美之詞的", "嚴厲咒罵的；刻薄斥責的", "中立持平的", "語帶保留的"],
    optionNotes: [
      "誤選項：「充滿溢美之詞的」對應 laudatory / effusive / fulsome，與人身攻擊的書評相反。",
      "正解：vituperative 指言辭極度尖銳、「嚴厲咒罵、惡毒斥責的」，呼應 attacking personally。",
      "誤選項：「中立持平的」對應 impartial / even-handed / dispassionate，與人身攻擊相矛盾。",
      "誤選項：「語帶保留的」對應 guarded / qualified / tentative，語氣過於溫和。"
    ],
    answer: 1,
    note: "vituperative attack（惡毒痛罵的攻擊）／ vituperative language（刻薄咒罵的言辭）。"
  },
  {
    id: "t9_4", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "inchoate", ipa: "/ɪnˈkoʊ.ət/", pos: "adj.",
    context: "At that stage, the movement was still an inchoate collection of ideas.",
    contextZh: "在那個階段，這場運動仍只是一堆尚未成形、初具雛形的想法。",
    options: ["尚未成形的；初級萌芽的", "根深蒂固的", "徹底瓦解的", "高度組織化的"],
    optionNotes: [
      "正解：inchoate 指事物「剛起步、尚未完全成形或仍模糊凌亂的」，呼應 At that stage 與 collection of ideas。",
      "誤選項：「根深蒂固的」對應 entrenched / deep-seated，形容發展已久而非剛萌芽。",
      "誤選項：「徹底瓦解的」對應 defunct / disintegrated，指終結崩解而非初始雛形。",
      "誤選項：「高度組織化的」對應 structured / well-organized / cohesive，與 inchoate 正好相反。"
    ],
    answer: 0,
    note: "an inchoate plan（尚未成形的計畫）／ inchoate feelings（模糊未成形的感受）。"
  },

  // BAND 10: 18k - 20k+ (Master)
  {
    id: "t10_1", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "sesquipedalian", ipa: "/ˌses.kwɪ.pɪˈdeɪ.li.ən/", pos: "adj.",
    context: "Readers grew weary of the professor's sesquipedalian prose.",
    contextZh: "讀者對這位教授愛用冗長大字、長詞連篇的文風感到厭倦。",
    options: ["愛用冗長大字的；長詞連篇的", "簡明直白的", "充滿詩意韻律的", "邏輯嚴密的"],
    optionNotes: [
      "正解：sesquipedalian 源自拉丁文 sesqui-（一倍半）+ ped-（英尺），戲稱「一英尺半長的大字」或愛賣弄長詞的文風。",
      "誤選項：「簡明直白的」對應 concise / succinct / plainspoken，與長詞連篇正好相反。",
      "誤選項：「充滿詩意韻律的」對應 lyrical / poetic / rhythmic，不會讓讀者因詞藻過長而疲倦。",
      "誤選項：「邏輯嚴密的」對應 rigorous / cogent / airtight，與單字長度無關。"
    ],
    answer: 0,
    note: "字面意為「一英尺半長的」，形容賣弄超長單字的文風或本身極長的單字。"
  },
  {
    id: "t10_2", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "ultracrepidarian", ipa: "/ˌʌl.trə.krep.ɪˈdeə.ri.ən/", pos: "adj./n.",
    context: "Social media has turned everyone into an ultracrepidarian commentator.",
    contextZh: "社群媒體讓每個人都成了對自身專業外領域指手畫腳的評論員。",
    options: ["對外行領域指手畫腳的（人）", "極度謹慎保守的（人）", "博學多聞的通才", "沉默寡言的旁觀者"],
    optionNotes: [
      "正解：ultracrepidarian 源自拉丁諺語「鞋匠不該對涼鞋（crepida）以上的部位品頭論足」，指愛對外行領域高談闊論的人。",
      "誤選項：「極度謹慎保守的（人）」對應 ultraconservative / circumspect，易因字首 ultra- 誤判。",
      "誤選項：「博學多聞的通才」對應 polymath / Renaissance person，屬高度褒義，與指手畫腳的貶義相反。",
      "誤選項：「沉默寡言的旁觀者」對應 taciturn bystander，與愛發評論的 commentator 矛盾。"
    ],
    answer: 0,
    note: "源自古希臘畫家故事的拉丁諺語，專門諷刺超越自己專業範圍大放厥詞的人。"
  },
  {
    id: "t10_3", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "fissiparous", ipa: "/fɪˈsɪp.ər.əs/", pos: "adj.",
    context: "Fissiparous tendencies within the coalition threatened its survival.",
    contextZh: "聯盟內部容易分裂、派系內鬨的傾向威脅到了它的存續。",
    options: ["容易分裂的；傾向內鬨瓦解的", "團結一致的", "迅速擴張的", "長期停滯的"],
    optionNotes: [
      "正解：fissiparous 與 fission（分裂）同源，原指生物分裂生殖，引申為團體「易分裂、傾向內鬨瓦解的」。",
      "誤選項：「團結一致的」對應 cohesive / unified / monolithic，與分裂瓦解正好相反。",
      "誤選項：「迅速擴張的」對應 burgeoning / expansionist / proliferating，與威脅聯盟存續的語境不符。",
      "誤選項：「長期停滯的」對應 stagnant / moribund / static，指停滯不前而非分裂瓦解。"
    ],
    answer: 0,
    note: "政治與組織評論高頻母語大字，形容政黨或組織「易分裂、派系林立的」。"
  },
  {
    id: "t10_4", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "hebetude", ipa: "/ˈheb.ɪ.tjuːd/", pos: "n.",
    context: "Weeks of isolation left him in a state of dull hebetude.",
    contextZh: "數週的孤立讓他陷入一種麻木遲鈍的倦怠狀態。",
    options: ["精神麻木；遲鈍倦怠", "狂喜亢奮", "極度焦慮", "清醒敏銳"],
    optionNotes: [
      "正解：hebetude 指心智或感官上的「麻木、遲鈍、倦怠無感」，呼應句中的 dull 與長期孤立。",
      "誤選項：「狂喜亢奮」對應 euphoria / elation / rapture，與 dull（沉悶呆滯）語氣完全相反。",
      "誤選項：「極度焦慮」對應 angst / agitation / trepidation，屬高張力不安，而非遲鈍麻木。",
      "誤選項：「清醒敏銳」對應 lucidity / acuity / alertness，是 hebetude 的反義詞。"
    ],
    answer: 0,
    note: "文學與醫學語境中形容極度的「遲鈍、麻木感」，常與 lassitude / torpor 並列。"
  }
];

// Alias so app.js diagnostic runner always finds the 40-item bank cleanly
window.DIAGNOSTIC_TEST_BANK = window.VOCAB_TEST_BANK;
