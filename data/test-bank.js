// Calibrated Vocabulary Size Test Bank (1,000 - 20,000 Word Families)
// Paul Nation VST methodology: 10 frequency bands x 4 calibrated items = 40 items

window.VOCAB_TEST_BANK = [
  // BAND 1: 1k - 2k (A2)
  { id: "t1_1", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "borrow", pos: "v.", context: "Can I borrow your umbrella for the afternoon?", options: ["暫時借用", "徹底修理", "隨手丟棄", "仔細檢查"], answer: 0, note: "borrow sth from sb（向某人借入）；借出則用 lend。" },
  { id: "t1_2", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "crowd", pos: "n.", context: "A large crowd gathered outside the station.", options: ["暴風雨", "人群", "行李箱", "時間表"], answer: 1, note: "a crowd of people（一群人）；draw a crowd（吸引人潮）。" },
  { id: "t1_3", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "arrange", pos: "v.", context: "She will arrange the meeting for next Tuesday.", options: ["取消", "忘記", "安排", "拒絕"], answer: 2, note: "arrange a meeting / arrange for sb to do sth。" },
  { id: "t1_4", band: 1, freqLabel: "1k–2k", cefr: "A2", word: "narrow", pos: "adj.", context: "The car could barely fit through the narrow street.", options: ["吵雜的", "昂貴的", "狹窄的", "平坦的"], answer: 2, note: "a narrow escape（死裡逃生）；narrow down（縮小範圍）。" },

  // BAND 2: 2k - 4k (B1)
  { id: "t2_1", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "reluctant", pos: "adj.", context: "He seemed reluctant to talk about his past.", options: ["興高采烈的", "不情願的", "經驗豐富的", "粗心大意的"], answer: 1, note: "be reluctant to do sth（不情願做某事）。" },
  { id: "t2_2", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "maintain", pos: "v.", context: "It is difficult to maintain such a high speed for hours.", options: ["維持；主張", "破壞；摧毀", "模仿；抄襲", "隱藏；掩蓋"], answer: 0, note: "maintain momentum（維持動能）；maintain that...（堅稱……）。" },
  { id: "t2_3", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "scarce", pos: "adj.", context: "Fresh water became scarce during the long summer.", options: ["清澈的", "稀缺的", "危險的", "廉價的"], answer: 1, note: "scarce resources（稀缺資源）；make oneself scarce（溜走避開）。" },
  { id: "t2_4", band: 2, freqLabel: "2k–4k", cefr: "B1", word: "acquire", pos: "v.", context: "It takes years to acquire fluency in a new language.", options: ["放棄", "獲得；習得", "懷疑", "翻譯"], answer: 1, note: "acquire a taste for（逐漸喜歡上）；acquire skills（習得技能）。" },

  // BAND 3: 4k - 6k (B2)
  { id: "t3_1", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "ambiguous", pos: "adj.", context: "The wording of the contract was deliberately ambiguous.", options: ["模稜兩可的", "極其嚴苛的", "完全透明的", "過時陳舊的"], answer: 0, note: "ambiguous language / morally ambiguous（道德上模糊的）。" },
  { id: "t3_2", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "deteriorate", pos: "v.", context: "Relations between the two neighbors began to deteriorate.", options: ["迅速改善", "逐漸惡化", "暫時凍結", "公開和解"], answer: 1, note: "deteriorate rapidly / deteriorating conditions（惡化的情況）。" },
  { id: "t3_3", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "plausible", pos: "adj.", context: "She offered a plausible explanation for the delay.", options: ["荒謬可笑的", "看似合理的", "令人震驚的", "過於簡短的"], answer: 1, note: "plausible deniability（合理推諉）；a plausible theory。" },
  { id: "t3_4", band: 3, freqLabel: "4k–6k", cefr: "B2", word: "compel", pos: "v.", context: "The new evidence may compel the court to reopen the case.", options: ["說服並安撫", "迫使；強迫", "允許並鼓勵", "延後並擱置"], answer: 1, note: "feel compelled to do sth（覺得不得不做）；compelling argument（極具說服力的論點）。" },

  // BAND 4: 6k - 8k (C1)
  { id: "t4_1", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "mitigate", pos: "v.", context: "The agency introduced measures to mitigate the impact.", options: ["徹底放大", "減輕；緩和", "精準預測", "全面記錄"], answer: 1, note: "mitigate risk / mitigate the fallout（減輕負面影響）。" },
  { id: "t4_2", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "ubiquitous", pos: "adj.", context: "Smartphones have become ubiquitous in modern daily life.", options: ["無所不在的", "極其罕見的", "價格高昂的", "容易損壞的"], answer: 0, note: "ubiquitous presence（隨處可見的存在）。" },
  { id: "t4_3", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "pragmatic", pos: "adj.", context: "They took a pragmatic approach to solving the budget crisis.", options: ["理想主義的", "務實的", "過於情緒化的", "墨守成規的"], answer: 1, note: "a pragmatic solution / pragmatic compromise（務實的妥協）。" },
  { id: "t4_4", band: 4, freqLabel: "6k–8k", cefr: "C1", word: "scrutinize", pos: "v.", context: "Auditors will scrutinize every line of the financial report.", options: ["草草簽署", "仔細審查", "刻意隱瞞", "重新編排"], answer: 1, note: "under close scrutiny（在嚴密審查之下）。" },

  // BAND 5: 8k - 10k (C1+)
  { id: "t5_1", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "exacerbate", pos: "v.", context: "The sudden policy shift could exacerbate existing tensions.", options: ["使惡化；加劇", "徹底化解", "暫時轉移", "客觀評估"], answer: 0, note: "exacerbate a problem / exacerbate inequality。" },
  { id: "t5_2", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "ephemeral", pos: "adj.", context: "Fame on social media is often surprisingly ephemeral.", options: ["永恆不朽的", "短暫的；轉瞬即逝的", "極具爭議的", "深思熟慮的"], answer: 1, note: "ephemeral beauty / ephemeral trends（曇花一現的潮流）。" },
  { id: "t5_3", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "staunch", pos: "adj.", context: "She remained a staunch supporter of educational reform.", options: ["搖擺不定的", "堅定的；忠實的", "冷漠旁觀的", "暗中反對的"], answer: 1, note: "a staunch advocate / staunch ally（堅定盟友）。" },
  { id: "t5_4", band: 5, freqLabel: "8k–10k", cefr: "C1+", word: "corroborate", pos: "v.", context: "Two independent witnesses came forward to corroborate his account.", options: ["推翻並反駁", "佐證；證實", "誇大其詞", "逐字記錄"], answer: 1, note: "corroborate a claim / corroborating evidence（佐證證據）。" },

  // BAND 6: 10k - 12k (C2)
  { id: "t6_1", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "equivocate", pos: "v.", context: "When pressed for a direct answer, the spokesperson began to equivocate.", options: ["坦率承認", "含糊其詞；打太極", "憤怒反擊", "詳細舉證"], answer: 1, note: "equivocate over/on an issue；名詞 equivocation（含糊推託）。" },
  { id: "t6_2", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "ostensible", pos: "adj.", context: "His ostensible reason for visiting was to inspect the factory.", options: ["表面的；名義上的", "隱藏在內心深處的", "無可爭議的", "極其荒謬的"], answer: 0, note: "ostensible purpose（表面目的）；副詞 ostensibly（表面上）。" },
  { id: "t6_3", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "recalcitrant", pos: "adj.", context: "The committee struggled to deal with a recalcitrant member.", options: ["極度順從的", "桀驁不馴的；頑抗的", "健忘糊塗的", "過度熱心的"], answer: 1, note: "recalcitrant attitude / recalcitrant minority（不願配合的少數派）。" },
  { id: "t6_4", band: 6, freqLabel: "10k–12k", cefr: "C2", word: "amalgamate", pos: "v.", context: "The two regional banks decided to amalgamate next spring.", options: ["宣布破產", "合併；融合", "分拆獨立", "互相控告"], answer: 1, note: "amalgamate into / an amalgamation of styles。" },

  // BAND 7: 12k - 14k (Native Core+)
  { id: "t7_1", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "obsequious", pos: "adj.", context: "The manager disliked the clerk's obsequious manner.", options: ["傲慢無禮的", "諂媚奉承的；卑躬屈膝的", "冷靜克制的", "漫不經心的"], answer: 1, note: "obsequious flattery（阿諛奉承）。" },
  { id: "t7_2", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "perfunctory", pos: "adj.", context: "He gave the document only a perfunctory glance before signing.", options: ["敷衍了事的；例行公事的", "鉅細靡遺的", "充滿敵意的", "極具洞察力的"], answer: 0, note: "a perfunctory nod / perfunctory apology（敷衍的道歉）。" },
  { id: "t7_3", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "enervate", pos: "v.", context: "The relentless humidity seemed to enervate everyone in the room.", options: ["使精力充沛", "使衰弱；消耗精力", "使情緒激動", "使思緒清晰"], answer: 1, note: "極易與 energize 混淆！enervate 是「使失去元氣／削弱」。" },
  { id: "t7_4", band: 7, freqLabel: "12k–14k", cefr: "C2+", word: "disparate", pos: "adj.", context: "The festival brought together artists from disparate backgrounds.", options: ["迥然不同的；無關聯的", "極其貧困的", "高度相似的", "聲名顯赫的"], answer: 0, note: "disparate elements / disparate groups（截然不同的群體）。" },

  // BAND 8: 14k - 16k (Literary / GRE)
  { id: "t8_1", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "perspicacious", pos: "adj.", context: "Her perspicacious remarks cut straight to the heart of the debate.", options: ["有洞察力的；敏銳的", "囉嗦冗長的", "固執己見的", "令人困惑的"], answer: 0, note: "perspicacious observer（目光如炬的觀察者）；區分 perspicuous（表達清晰的）。" },
  { id: "t8_2", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "invective", pos: "n.", context: "The editorial degenerated into bitter personal invective.", options: ["熱烈讚美", "惡毒謾罵；痛斥", "客觀推理", "幽默反諷"], answer: 1, note: "a stream of invective / hurl invective at sb。" },
  { id: "t8_3", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "laconic", pos: "adj.", context: "Known for his laconic style, he replied with a single word.", options: ["簡潔精煉的；言簡意賅的", "憂鬱多愁的", "浮誇華麗的", "尖酸刻薄的"], answer: 0, note: "源自斯巴達（Laconia）人的簡短說話風格：a laconic reply。" },
  { id: "t8_4", band: 8, freqLabel: "14k–16k", cefr: "Native+", word: "apocryphal", pos: "adj.", context: "Most historians believe that famous anecdote is apocryphal.", options: ["確鑿無疑的", "真偽難辨的；杜撰的", "極具啟發性的", "家喻戶曉的"], answer: 1, note: "an apocryphal story（可能是杜撰流傳的軼事）。" },

  // BAND 9: 16k - 18k (Scholarly)
  { id: "t9_1", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "pusillanimous", pos: "adj.", context: "Critics condemned the leadership as pusillanimous in the face of pressure.", options: ["膽小怯懦的；缺乏勇氣的", "慷慨大度的", "野心勃勃的", "狡猾多端的"], answer: 0, note: "與 magnanimous（寬宏大量）相對；pusillanimous response（怯懦的回應）。" },
  { id: "t9_2", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "recondite", pos: "adj.", context: "His thesis dealt with a recondite corner of medieval law.", options: ["淺顯易懂的", "深奧難懂的；冷門晦澀的", "廣受歡迎的", "充滿爭議的"], answer: 1, note: "recondite knowledge / recondite allusions（晦澀的典故）。" },
  { id: "t9_3", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "vituperative", pos: "adj.", context: "The review was unusually vituperative, attacking the author personally.", options: ["充滿溢美之詞的", "嚴厲咒罵的；刻薄斥責的", "中立持平的", "語帶保留的"], answer: 1, note: "vituperative attack / vituperative language（惡毒痛罵的言辭）。" },
  { id: "t9_4", band: 9, freqLabel: "16k–18k", cefr: "Erudite", word: "inchoate", pos: "adj.", context: "At that stage, the movement was still an inchoate collection of ideas.", options: ["尚未成形的；初級萌芽的", "根深蒂固的", "徹底瓦解的", "高度組織化的"], answer: 0, note: "an inchoate plan / inchoate feelings（模糊未成形的感受）。" },

  // BAND 10: 18k - 20k+ (Master)
  { id: "t10_1", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "sesquipedalian", pos: "adj.", context: "Readers grew weary of the professor's sesquipedalian prose.", options: ["愛用冗長大字的；長詞連篇的", "簡明直白的", "充滿詩意韻律的", "邏輯嚴密的"], answer: 0, note: "字面意為「一英尺半長的」，形容賣弄超長單字的文風。" },
  { id: "t10_2", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "ultracrepidarian", pos: "adj./n.", context: "Social media has turned everyone into an ultracrepidarian commentator.", options: ["對外行領域指手畫腳的（人）", "極度謹慎保守的（人）", "博學多聞的通才", "沉默寡言的旁觀者"], answer: 0, note: "源自拉丁諺語，指愛在自己專業外高談闊論的人。" },
  { id: "t10_3", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "fissiparous", pos: "adj.", context: "Fissiparous tendencies within the coalition threatened its survival.", options: ["容易分裂的；傾向內鬨瓦解的", "團結一致的", "迅速擴張的", "長期停滯的"], answer: 0, note: "引申為政黨或組織「易分裂、派系林立的」。" },
  { id: "t10_4", band: 10, freqLabel: "18k–20k+", cefr: "Master", word: "hebetude", pos: "n.", context: "Weeks of isolation left him in a state of dull hebetude.", options: ["精神麻木；遲鈍倦怠", "狂喜亢奮", "極度焦慮", "清醒敏銳"], answer: 0, note: "文學與醫學語境中形容極度的「遲鈍、麻木感」。" }
];
