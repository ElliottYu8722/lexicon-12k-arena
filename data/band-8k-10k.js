// Batch 2: 8,000 - 10,000 Word Families (Level 4 · C1+)
// Chapters 4.3 & 4.4 — 24 gold-standard entries with IPA, collocations, authentic examples, head-tail cloze, and nuance notes.

window.EXTRA_CHAPTERS = window.EXTRA_CHAPTERS || [];

window.EXTRA_CHAPTERS.push(
  {
    levelId: "lvl-4",
    id: "ch-4-3",
    code: "4.3",
    title: "修辭、說服與辯論鋒芒",
    subtitle: "Rhetoric, Persuasion & Debate",
    description: "掌握 8k–9k 高階辯論、評論與說服力核心字彙：反駁謬誤、言辭犀利、切中要害與洞察言外之意。",
    words: [
      {
        id: "w_eloquent", word: "eloquent", ipa: "/ˈel.ə.kwənt/", pos: "adj.", band: "8.2k · C1+",
        zh: "雄辯滔滔的；極富說服力與文采的",
        en: "Fluent, expressive, and persuasive in speaking or writing; clearly expressing a strong feeling.",
        collocations: [
          { phrase: "an eloquent speaker / defense", zh: "口才出眾的演說家／極富說服力的辯護" },
          { phrase: "eloquent testimony to", zh: "對……極具說服力的見證" },
          { phrase: "speak eloquently on", zh: "就……侃侃而談、言辭動人" }
        ],
        examples: [
          { en: "She delivered an <b>eloquent defense</b> of public libraries as civic infrastructure.", zh: "她針對公共圖書館作為公民基礎設施的價值，發表了一番極具說服力的辯護。" },
          { en: "The scarred cedar beams stood as <b>eloquent testimony to</b> the building's three-century history.", zh: "傷痕累累的雪松樑柱，無聲卻有力地見證了這座建築三個世紀的歷史。" }
        ],
        cloze: {
          sentence: "He spoke so _____ about rural healthcare that even skeptical lawmakers applauded.",
          answer: "eloquently",
          zh: "他談論偏鄉醫療時言辭極為動人有說服力，連原本抱持懷疑的議員都起立鼓掌。",
          hint: "副詞形式：speak _____（雄辯動人地說）"
        },
        nuance: "不只形容人「口才好」，還常抽象修飾「沉默、眼神或遺跡」：an eloquent silence（無聲勝有聲的沉默）。"
      },
      {
        id: "w_incisive", word: "incisive", ipa: "/ɪnˈsaɪ.sɪv/", pos: "adj.", band: "8.8k · C1+",
        zh: "一針見血的；敏銳犀利、直切核心的",
        en: "Intelligently analytical, sharp, and clear-thinking; cutting straight to the heart of a matter.",
        collocations: [
          { phrase: "incisive analysis / commentary", zh: "一針見血的分析／評論" },
          { phrase: "an incisive question", zh: "直擊要害的提問" },
          { phrase: "incisive critique", zh: "犀利精闢的批評" }
        ],
        examples: [
          { en: "With one <b>incisive question</b>, the interviewer exposed the contradiction in the forecast.", zh: "訪談者只用一個直擊要害的提問，就揭穿了這份預測中的矛盾。" },
          { en: "Readers return to her column every Friday for its <b>incisive commentary</b> on global tech.", zh: "讀者每週五都會回到她的專欄，閱讀她對全球科技一針見血的評論。" }
        ],
        cloze: {
          sentence: "The book is celebrated for its _____ critique of modern attention-economy platforms.",
          answer: "incisive",
          zh: "這本書因對現代注意力經濟平台一針見血的批判而備受讚譽。",
          hint: "搭配詞：_____ critique / analysis（直切核心的、犀利的）"
        },
        nuance: "字根 cise＝切（如 scissors, incision），形容思考與評論像手術刀一樣俐落切中要害。"
      },
      {
        id: "w_fallacy", word: "fallacy", ipa: "/ˈfæl.ə.si/", pos: "n.", band: "8.5k · C1+",
        zh: "謬誤；邏輯漏洞；錯誤迷思",
        en: "A mistaken belief, especially one based on unsound reasoning or a flawed logical argument.",
        collocations: [
          { phrase: "logical fallacy", zh: "邏輯謬誤" },
          { phrase: "sunk-cost fallacy", zh: "沉沒成本謬誤（商管經典）" },
          { phrase: "expose / debunk a fallacy", zh: "揭穿／駁斥謬誤" }
        ],
        examples: [
          { en: "Continuing to pour money into a failing project is a textbook example of the <b>sunk-cost fallacy</b>.", zh: "持續把錢投入注定失敗的專案，是沉沒成本謬誤的教科書案例。" },
          { en: "The essay systematically <b>debunks the fallacy</b> that longer office hours equal higher output.", zh: "這篇文章系統性地駁斥了「工時越長等於產出越高」的謬誤。" }
        ],
        cloze: {
          sentence: "Assuming that correlation automatically implies causation is one of the most common logical _____.",
          answer: "fallacies",
          zh: "假設相關性必然等同於因果關係，是最常見的邏輯謬誤之一。",
          hint: "搭配詞：logical _____（邏輯謬誤，注意複數）"
        },
        nuance: "形容詞是 fallacious（謬誤的、站不住腳的，如 fallacious reasoning）。"
      },
      {
        id: "w_refute", word: "refute", ipa: "/rɪˈfjuːt/", pos: "v.", band: "8.4k · C1+",
        zh: "以證據徹底駁倒；證明……錯誤",
        en: "To prove a statement, theory, or accusation to be wrong or false using evidence or logic.",
        collocations: [
          { phrase: "conclusively refute", zh: "徹底有力地駁倒" },
          { phrase: "refute an allegation / claim", zh: "駁斥指控／說法" },
          { phrase: "irrefutable evidence", zh: "無可辯駁的鐵證（形容詞）" }
        ],
        examples: [
          { en: "Time-stamped server logs <b>conclusively refuted</b> the allegation of unauthorized access.", zh: "帶有時間戳記的伺服器紀錄徹底駁倒了未經授權存取的指控。" },
          { en: "The defense presented <b>irrefutable forensic evidence</b> clearing the suspect.", zh: "辯方提出了無可辯駁的鑑識鐵證，洗清嫌疑人的罪嫌。" }
        ],
        cloze: {
          sentence: "New archaeological excavations decisively _____ the century-old theory about the trade route.",
          answer: "refuted",
          zh: "新的考古發掘決定性地駁倒了這項流傳百年的貿易路線理論。",
          hint: "搭配詞：decisively _____（決定性地駁倒，過去式）"
        },
        nuance: "精準區分：deny 只是「口頭否認」，rebut 是「提出反論回應」，refute 則是「拿出證據徹底證明對方錯了」。"
      },
      {
        id: "w_concise", word: "concise", ipa: "/kənˈsaɪs/", pos: "adj.", band: "8.1k · C1+",
        zh: "簡明扼要的；精煉不囉嗦的",
        en: "Giving a lot of information clearly and in a few words; brief yet comprehensive.",
        collocations: [
          { phrase: "clear and concise", zh: "清晰簡潔（寫作黃金標準）" },
          { phrase: "a concise summary / overview", zh: "簡明扼要的摘要／總覽" },
          { phrase: "concisely put", zh: "簡而言之" }
        ],
        examples: [
          { en: "Busy executives appreciate memos that are <b>clear, concise</b>, and lead with the decision needed.", zh: "忙碌的高階主管欣賞清晰簡潔、開門見山點出決策重點的備忘錄。" },
          { en: "Her three-page brief offered a remarkably <b>concise overview</b> of a decade-long dispute.", zh: "她那份三頁簡報對長達十年的爭議給出了極為精煉的總覽。" }
        ],
        cloze: {
          sentence: "Editing the draft down by half made the argument far more _____ and persuasive.",
          answer: "concise",
          zh: "將草稿刪減一半後，整篇論述變得簡明扼要且具說服力得多。",
          hint: "詞義：簡潔精煉的"
        },
        nuance: "褒義詞！與 brief 不同：brief 只說「時間或字數短」，concise 強調「字少但資訊密度極高、毫無廢話」。"
      },
      {
        id: "w_coherent", word: "coherent", ipa: "/kəʊˈhɪə.rənt/", pos: "adj.", band: "8.2k · C1+",
        zh: "連貫一致的；條理分明的；自洽的",
        en: "Logical, consistent, and forming a unified whole; clear and easy to follow.",
        collocations: [
          { phrase: "a coherent strategy / narrative", zh: "連貫一致的策略／敘事" },
          { phrase: "internally coherent", zh: "內部邏輯自洽的" },
          { phrase: "coherence", zh: "連貫性／一致性（名詞）" }
        ],
        examples: [
          { en: "Without a <b>coherent long-term strategy</b>, isolated product launches rarely compound.", zh: "缺乏連貫一致的長期策略，單點式產品發表很難累積複利效應。" },
          { en: "The anthology brings twenty essays together into a surprisingly <b>coherent narrative</b>.", zh: "這本文集將二十篇散文匯聚成一條出乎意料連貫的敘事主軸。" }
        ],
        cloze: {
          sentence: "Investors struggled to see a _____ vision connecting the company's unrelated acquisitions.",
          answer: "coherent",
          zh: "投資人很難看出這家公司多起毫不相關的併購背後，有任何連貫一致的願景。",
          hint: "搭配詞：a _____ vision / strategy（連貫一致的）"
        },
        nuance: "反義詞 incoherent（語無倫次、前後矛盾的）同樣極為實用。"
      },
      {
        id: "w_contentious", word: "contentious", ipa: "/kənˈten.ʃəs/", pos: "adj.", band: "8.7k · C1+",
        zh: "極具爭議的；容易引發激烈爭論的",
        en: "Causing or likely to cause heated argument or strong disagreement.",
        collocations: [
          { phrase: "a highly contentious issue", zh: "極具爭議的議題" },
          { phrase: "contentious debate / clause", zh: "激烈的辯論／具爭議的條款" },
          { phrase: "point of contention", zh: "爭執焦點（名詞搭配）" }
        ],
        examples: [
          { en: "Congestion pricing remains one of the most <b>contentious issues</b> in urban transportation.", zh: "塞車費徵收依然是都市交通領域最具爭議的議題之一。" },
          { en: "Negotiators postponed the most <b>contentious clause</b> until the final hour of talks.", zh: "談判代表將最具爭議的條款延到會談最後一小時才處理。" }
        ],
        cloze: {
          sentence: "Zoning reform proved far more _____ at the town hall than city planners had anticipated.",
          answer: "contentious",
          zh: "土地分區改革在市民大會上引發的爭議，遠比都市規劃師預期的激烈得多。",
          hint: "詞義：極具爭議、引發激烈爭論的"
        },
        nuance: "比 controversial 更強調「雙方火藥味濃厚、正面交鋒爭吵的張力」。"
      },
      {
        id: "w_rhetoric", word: "rhetoric", ipa: "/ˈret.ər.ɪk/", pos: "n.", band: "8.3k · C1+",
        zh: "修辭藝術；華而不實的政治／宣傳辭令",
        en: "The art of effective or persuasive speaking/writing; OR impressive language lacking sincerity or substance.",
        collocations: [
          { phrase: "empty / hollow rhetoric", zh: "空洞的辭令" },
          { phrase: "fiery / inflammatory rhetoric", zh: "煽動性的激烈言辭" },
          { phrase: "rhetorical question", zh: "反問句（明知故問的修辭問句）" }
        ],
        examples: [
          { en: "Voters grew tired of <b>empty rhetoric</b> and demanded measurable improvements in transit reliability.", zh: "選民厭倦了空洞的政治辭令，要求大眾運輸可靠度有可量化的改善。" },
          { en: "Analysts warned that <b>inflammatory rhetoric</b> on both sides was narrowing diplomatic off-ramps.", zh: "分析師警告，雙方煽動性的言辭正不斷縮小外交轉圜空間。" }
        ],
        cloze: {
          sentence: "Beneath the lofty _____, the actual budget allocated almost no new funding to schools.",
          answer: "rhetoric",
          zh: "在冠冕堂皇的辭令背後，實際預算幾乎沒有撥給學校任何新經費。",
          hint: "搭配詞：lofty / empty _____（華麗卻空洞的辭令）"
        },
        nuance: "不可數名詞！在現代新聞評論中 80% 帶批評意味，指「說得很好聽但缺乏實際行動的口號」。"
      },
      {
        id: "w_dogmatic", word: "dogmatic", ipa: "/dɒɡˈmæt.ɪk/", pos: "adj.", band: "9.0k · C1+",
        zh: "教條式的；武斷固執、不容質疑的",
        en: "Inclined to lay down principles as undeniably true without considering evidence or other views.",
        collocations: [
          { phrase: "dogmatic adherence to", zh: "對……的教條式死守" },
          { phrase: "avoid being dogmatic", zh: "避免流於教條武斷" },
          { phrase: "rigid dogma", zh: "僵化的教條（名詞）" }
        ],
        examples: [
          { en: "Good engineering teams stay pragmatic rather than <b>dogmatic</b> about any single programming paradigm.", zh: "優秀的工程團隊保持務實，不會對任何單一程式典範抱持教條式偏執。" },
          { en: "His <b>dogmatic insistence</b> on outdated metrics alienated the entire research division.", zh: "他對過時指標的教條式堅持，疏遠了整個研發部門。" }
        ],
        cloze: {
          sentence: "Scientific inquiry flourishes when researchers question assumptions instead of clinging to _____ beliefs.",
          answer: "dogmatic",
          zh: "當研究人員勇於質疑假設，而非死守教條式信念時，科學探索才會蓬勃發展。",
          hint: "詞義：教條式的、固執不容質疑的"
        },
        nuance: "常與 pragmatic（務實的）或 empirical（實證的）形成經典對比。"
      },
      {
        id: "w_vindicate", word: "vindicate", ipa: "/ˈvɪn.dɪ.keɪt/", pos: "v.", band: "8.9k · C1+",
        zh: "證明……清白／正確；為……平反證實",
        en: "To clear someone of blame or suspicion; to show or prove that a decision or belief was right all along.",
        collocations: [
          { phrase: "feel completely vindicated", zh: "覺得徹底獲得平反／證實自己是對的" },
          { phrase: "vindicate one's decision / theory", zh: "證實某人的決定／理論完全正確" },
          { phrase: "full vindication", zh: "徹底平反（名詞）" }
        ],
        examples: [
          { en: "Years after being ridiculed by peers, the biologist was <b>completely vindicated</b> by new gene-sequencing data.", zh: "遭同儕嘲笑多年後，新的基因定序數據徹底證實了這位生物學家當初是對的。" },
          { en: "The long-term rally <b>vindicated her contrarian bet</b> on grid-modernization stocks.", zh: "這波長期漲勢證實了她當初逆勢押注電網現代化概念股的眼光。" }
        ],
        cloze: {
          sentence: "The newly released archives fully _____ the whistleblower who had warned of the flaw.",
          answer: "vindicated",
          zh: "新公布的檔案徹底為當初警告這項缺陷的吹哨者平反。",
          hint: "詞義：為……平反、證明其清白或正確（過去式）"
        },
        nuance: "比 prove right 更有戲劇張力！隱含「原本備受質疑、誤解或指責，最後終於真相大白、還我清白」。"
      },
      {
        id: "w_specious", word: "specious", ipa: "/ˈspiː.ʃəs/", pos: "adj.", band: "9.4k · C1+",
        zh: "似是而非的；表面聽來有理實則錯誤的",
        en: "Superficially plausible or attractive, but actually wrong, deceptive, or flawed.",
        collocations: [
          { phrase: "a specious argument / reasoning", zh: "似是而非的論點／推理" },
          { phrase: "specious claim", zh: "表面動聽實則站不住腳的主張" },
          { phrase: "expose as specious", zh: "揭穿其似是而非的本質" }
        ],
        examples: [
          { en: "The panel quickly dismantled the lobbyist's <b>specious argument</b> using independent census data.", zh: "審查小組立刻用獨立人口普查數據拆穿了遊說者似是而非的論點。" },
          { en: "Beware of <b>specious analogies</b> that oversimplify complex macroeconomic trade-offs.", zh: "要提防那些過度簡化複雜總體經濟權衡的似是而非類比。" }
        ],
        cloze: {
          sentence: "At first glance the math looked neat, yet it rested on a _____ premise that ignored inflation.",
          answer: "specious",
          zh: "乍看之下這組數字很漂亮，但它建立在一個忽略通膨、似是而非的前提之上。",
          hint: "搭配詞：a _____ premise / argument（似是而非的）"
        },
        nuance: "超高級辯論武器！區分 plausible（中性：看起來合理）與 specious（明確貶義：看起來合理但其實是錯的）。"
      },
      {
        id: "w_taciturn", word: "taciturn", ipa: "/ˈtæs.ɪ.tɜːn/", pos: "adj.", band: "9.5k · C1+",
        zh: "寡言的；沉默內斂、不愛說話的",
        en: "Reserved or uncommunicative in speech; saying little by nature or habit.",
        collocations: [
          { phrase: "a taciturn figure / mentor", zh: "沉默寡言的人物／導師" },
          { phrase: "taciturn by nature", zh: "天性寡言" },
          { phrase: "unusually taciturn", zh: "反常地沉默不語" }
        ],
        examples: [
          { en: "Though <b>taciturn by nature</b>, the chief architect commanded instant respect whenever he spoke.", zh: "雖然天性寡言，但只要首席建築師一開口，立刻贏得全場敬重。" },
          { en: "Her <b>taciturn demeanor</b> at dinner concealed a razor-sharp sense of humor.", zh: "她在晚宴上沉默內斂的神態，掩藏了極為犀利的幽默感。" }
        ],
        cloze: {
          sentence: "The usually _____ engineer surprised everyone by delivering a passionate twenty-minute keynote.",
          answer: "taciturn",
          zh: "平時沉默寡言的工程師發表了一場慷慨激昂的二十分鐘主題演講，讓眾人大感驚訝。",
          hint: "詞義：沉默寡言的（與 tacit 同字根）"
        },
        nuance: "區分 taciturn（形容人的性格「平時就不愛說話」）與 laconic（形容「說話風格極度精簡有力」）。"
      }
    ]
  },

  {
    levelId: "lvl-4",
    id: "ch-4-4",
    code: "4.4",
    title: "細緻美學、語氣與文采",
    subtitle: "Subtlety, Aesthetics & Literary Tone",
    description: "邁向 9k–10k 母語邊界的關鍵品味詞彙：精準描寫氛圍、優雅、克制、隱喻與細微變化。",
    words: [
      {
        id: "w_evocative", word: "evocative", ipa: "/ɪˈvɒk.ə.tɪv/", pos: "adj.", band: "8.8k · C1+",
        zh: "喚起強烈畫面／回憶的；引人共鳴的",
        en: "Bringing strong images, memories, or feelings vividly to mind.",
        collocations: [
          { phrase: "deeply evocative of", zh: "深刻喚起對……的聯想／記憶" },
          { phrase: "evocative prose / imagery", zh: "極具畫面感的文字／意象" },
          { phrase: "evoke nostalgia", zh: "喚起懷舊之情（動詞）" }
        ],
        examples: [
          { en: "The scent of wet cedar and roasted tea was <b>deeply evocative of</b> autumn mornings in Kyoto.", zh: "潮濕雪松與焙茶的氣息，深刻喚起了京都秋日早晨的記憶。" },
          { en: "Her <b>evocative prose</b> renders a faded coastal town with cinematic clarity.", zh: "她極具畫面感的文字，以電影般的清晰度重現了一座褪色的海濱小鎮。" }
        ],
        cloze: {
          sentence: "The minimalist score is remarkably _____ of post-war European cinema.",
          answer: "evocative",
          zh: "這段極簡配樂極能喚起人們對戰後歐洲電影的聯想。",
          hint: "搭配詞：_____ of（喚起對……的鮮明感受）"
        },
        nuance: "藝術評論、書評、設計與美食寫作的王牌褒義詞，比 moving 或 vivid 更有餘韻。"
      },
      {
        id: "w_understated", word: "understated", ipa: "/ˌʌn.dəˈsteɪ.tɪd/", pos: "adj.", band: "8.6k · C1+",
        zh: "低調內斂的；含蓄有質感的（不張揚的高級感）",
        en: "Presented or expressed in a subtle, restrained, and effective way without showiness.",
        collocations: [
          { phrase: "understated elegance / luxury", zh: "低調內斂的優雅／靜奢質感" },
          { phrase: "an understated performance", zh: "內斂克制的演技" },
          { phrase: "master of understatement", zh: "含蓄低調表達的大師（名詞）" }
        ],
        examples: [
          { en: "The boutique hotel favors <b>understated elegance</b>—raw limestone, warm linen, and zero gilded logos.", zh: "這間精品旅宿崇尚低調內斂的優雅——原始石灰岩、溫潤亞麻，完全沒有浮誇的燙金標誌。" },
          { en: "His <b>understated performance</b> carried far more emotional weight than melodramatic shouting.", zh: "他內斂克制的演出，比聲嘶力竭的灑狗血更具情感份量。" }
        ],
        cloze: {
          sentence: "Scandinavian industrial design is admired worldwide for its _____ functionality and restraint.",
          answer: "understated",
          zh: "北歐工業設計以低調內斂的實用性與克制美學享譽全球。",
          hint: "搭配詞：_____ elegance / restraint（低調含蓄的）"
        },
        nuance: "極度道地的英美高階美學讚美詞！形容設計、穿搭、語氣或演技「不炫耀卻極有品味」。"
      },
      {
        id: "w_poignant", word: "poignant", ipa: "/ˈpɔɪ.njənt/", pos: "adj.", band: "9.0k · C1+",
        zh: "令人動容心酸的；刻骨銘心、直擊心靈的",
        en: "Evoking a keen sense of sadness, tenderness, or regret; deeply touching.",
        collocations: [
          { phrase: "a poignant reminder of", zh: "令人心頭一震的深刻提醒" },
          { phrase: "poignant farewell / scene", zh: "感人至深又帶點哀傷的告別／場景" },
          { phrase: "poignancy", zh: "動人心弦的哀愁感（名詞）" }
        ],
        examples: [
          { en: "The abandoned handwritten letters offered a <b>poignant reminder of</b> lives interrupted by war.", zh: "那些遺落的手寫信件，成了戰火打斷人生的動人而心酸的見證。" },
          { en: "The documentary closes with a quiet, <b>poignant scene</b> of the craftsman locking his workshop for the last time.", zh: "紀錄片以一段安靜卻令人鼻酸的畫面作結：老工匠最後一次鎖上工作室大門。" }
        ],
        cloze: {
          sentence: "Finding his grandfather's worn pocket watch added a _____ note to the family reunion.",
          answer: "poignant",
          zh: "找到祖父磨損的懷錶，為這場家族團聚增添了一絲溫柔而心酸的感動。",
          hint: "注意發音 /ˈpɔɪ.njənt/（g 不發音），詞義：深刻動容且略帶哀愁的"
        },
        nuance: "注意發音不是 /pɔɪɡ/，g 不發音，讀 /ˈpɔɪ.njənt/！比 sad 高級，指「既溫柔又讓人心頭一酸的深刻感動」。"
      },
      {
        id: "w_meticulous", word: "meticulous", ipa: "/məˈtɪk.jə.ləs/", pos: "adj.", band: "8.4k · C1+",
        zh: "一絲不苟的；極度講究細節的",
        en: "Showing great attention to detail; very careful, thorough, and precise.",
        collocations: [
          { phrase: "meticulous attention to detail", zh: "對細節一絲不苟的講究" },
          { phrase: "meticulous planning / research", zh: "鉅細靡遺的規劃／研究" },
          { phrase: "meticulously crafted", zh: "精雕細琢打造的（副詞）" }
        ],
        examples: [
          { en: "Restoring a sixteenth-century fresco demands <b>meticulous attention to detail</b> and immense patience.", zh: "修復十六世紀濕壁畫需要對細節一絲不苟的講究與極大耐心。" },
          { en: "Every transition in the app feels <b>meticulously crafted</b> rather than bolted on as an afterthought.", zh: "這款 App 的每一個轉場都顯得精雕細琢，而非事後倉促拼湊。" }
        ],
        cloze: {
          sentence: "The biographer spent seven years conducting _____ archival research across four languages.",
          answer: "meticulous",
          zh: "這位傳記作家花了七年時間，橫跨四種語言進行一絲不苟的檔案研究。",
          hint: "詞義：極度細心、一絲不苟的"
        },
        nuance: "幾乎總是高度褒義！區分 meticulous（令人敬佩的細心）與 pedantic（令人煩躁的吹毛求疵）。"
      },
      {
        id: "w_idiosyncratic", word: "idiosyncratic", ipa: "/ˌɪd.i.ə.sɪŋˈkræt.ɪk/", pos: "adj.", band: "9.5k · C1+",
        zh: "獨樹一幟的；個人色彩極強、帶點怪癖特色的",
        en: "Peculiar or distinctive to a particular individual; quirky, unconventional, and unmistakably unique.",
        collocations: [
          { phrase: "an idiosyncratic style / approach", zh: "獨具個人怪趣與特色的風格／做法" },
          { phrase: "idiosyncratic risk", zh: "個別資產特有風險（金融術語）" },
          { phrase: "personal idiosyncrasies", zh: "個人獨特小習慣（名詞）" }
        ],
        examples: [
          { en: "Wes Anderson is instantly recognizable for his <b>idiosyncratic symmetry</b> and deadpan dialogue.", zh: "魏斯・安德森以獨樹一幟的對稱構圖與冷面台詞讓人一眼認出。" },
          { en: "Diversification reduces <b>idiosyncratic risk</b> tied to any single company's missteps.", zh: "分散投資可降低綁定於單一公司失誤的個別特有風險。" }
        ],
        cloze: {
          sentence: "Despite his _____ coding habits, he consistently delivered the cleanest architecture on the team.",
          answer: "idiosyncratic",
          zh: "儘管他的寫程式習慣獨樹一幟帶點個人怪癖，他始終交出團隊最乾淨的架構。",
          hint: "詞義：獨特個人風格的、帶點怪癖卻鮮明的"
        },
        nuance: "比 weird / quirky 更優雅、更具知識份子氣息，既可用於藝術評論也常用於計量金融。"
      },
      {
        id: "w_lucid", word: "lucid", ipa: "/ˈluː.sɪd/", pos: "adj.", band: "8.9k · C1+",
        zh: "清晰透徹的（文筆／思緒）；神智清醒的",
        en: "Expressed clearly and easily understood; bright, luminous, or mentally clear.",
        collocations: [
          { phrase: "a lucid explanation / account", zh: "清晰透徹的解釋／敘述" },
          { phrase: "lucid prose", zh: "明快澄澈的文筆" },
          { phrase: "lucid dreaming", zh: "清醒夢" }
        ],
        examples: [
          { en: "Rarely has quantum mechanics been given such a <b>lucid explanation</b> for non-specialists.", zh: "很少有人能為非專業讀者對量子力學做出如此清晰透徹的解釋。" },
          { en: "Her <b>lucid prose</b> turns dense constitutional theory into genuinely enjoyable reading.", zh: "她澄澈明快的文筆，把艱澀的憲法理論變成真正令人享受的閱讀體驗。" }
        ],
        cloze: {
          sentence: "Even when tackling technical monetary policy, the author's style remains remarkably _____.",
          answer: "lucid",
          zh: "即便處理艱深技術性的貨幣政策，作者的文風依然保持驚人的清晰透徹。",
          hint: "詞義：清晰透徹、一目了然的"
        },
        nuance: "字根 luc＝光（如 translucent, illuminate），讚美一個人「把極複雜的事講得像水晶般透亮」時必用！"
      },
      {
        id: "w_austere", word: "austere", ipa: "/ɔːˈstɪər/", pos: "adj.", band: "9.2k · C1+",
        zh: "簡樸克制的；嚴峻冷冽的；（經濟）緊縮的",
        en: "Severe or strict in manner or appearance; having no comforts or unnecessary decoration.",
        collocations: [
          { phrase: "austere beauty / minimalism", zh: "冷峻簡樸之美／極致克制的極簡主義" },
          { phrase: "austerity measures", zh: "財政緊縮政策（名詞超高頻）" },
          { phrase: "an austere lifestyle", zh: "清苦簡樸的生活方式" }
        ],
        examples: [
          { en: "The concrete chapel achieves an <b>austere beauty</b> through nothing more than daylight and shadow.", zh: "這座清水模教堂僅憑自然光與陰影，就成就了一種冷峻簡樸之美。" },
          { en: "Voters protested the government's sweeping <b>austerity measures</b> after the debt crisis.", zh: "債務危機過後，選民抗議政府全面實施的財政緊縮政策。" }
        ],
        cloze: {
          sentence: "Stripped of ornament, the monastery's _____ interior invited quiet contemplation.",
          answer: "austere",
          zh: "剝去一切裝飾後，修道院簡樸冷峻的室內空間引人靜心沉思。",
          hint: "詞義：簡樸無華、克制冷峻的"
        },
        nuance: "建築與設計界常用來形容安藤忠雄式的「極致素雅冷峻美」；名詞 austerity 則是財經新聞「緊縮財政」的固定詞。"
      },
      {
        id: "w_ameliorate", word: "ameliorate", ipa: "/əˈmiː.li.ə.reɪt/", pos: "v.", band: "9.6k · C1+",
        zh: "改善；緩和（惡劣處境、貧困或痛苦）",
        en: "To make something bad, unsatisfactory, or painful noticeably better.",
        collocations: [
          { phrase: "ameliorate working conditions", zh: "改善惡劣工作條件" },
          { phrase: "ameliorate the effects of poverty", zh: "緩解貧困帶來的衝擊" },
          { phrase: "efforts to ameliorate", zh: "致力於改善……的努力" }
        ],
        examples: [
          { en: "Targeted housing vouchers helped <b>ameliorate</b> the sharpest effects of rising rents.", zh: "精準發放的租屋補貼協助緩解了租金上漲帶來的最劇烈衝擊。" },
          { en: "Structural reforms are needed to <b>ameliorate chronic gridlock</b> rather than merely patch over it.", zh: "需要結構性改革來根本改善長期僵局，而非只是表面修補。" }
        ],
        cloze: {
          sentence: "Community clinics were expanded to _____ healthcare disparities in underserved districts.",
          answer: "ameliorate",
          zh: "當局擴建社區診所，以改善資源不足地區的醫療落差。",
          hint: "詞義：改善（原本糟糕的處境）"
        },
        nuance: "與 improve 關鍵差異：improve 可讓「本來就很好的東西變得更好」，但 ameliorate 只能用在「本來很糟糕、令人痛苦的現況」。"
      },
      {
        id: "w_alacrity", word: "alacrity", ipa: "/əˈlæk.rə.ti/", pos: "n.", band: "9.8k · C1+",
        zh: "欣然敏銳；爽快積極、毫不遲疑的熱情",
        en: "Brisk and cheerful readiness; eager willingness to act quickly.",
        collocations: [
          { phrase: "accept with alacrity", zh: "欣然爽快地接受（經典搭配）" },
          { phrase: "respond with alacrity", zh: "迅速積極地回應" },
          { phrase: "surprising alacrity", zh: "出人意料的爽快積極" }
        ],
        examples: [
          { en: "Offered the chance to lead the Tokyo studio, she <b>accepted with alacrity</b>.", zh: "一獲得領導東京工作室的機會，她立刻欣然爽快地答應了。" },
          { en: "The engineering team moved with <b>surprising alacrity</b> to patch the vulnerability before dawn.", zh: "工程團隊以驚人的敏捷積極度行動，在黎明前修補了這項漏洞。" }
        ],
        cloze: {
          sentence: "When invited to collaborate on the anthology, the veteran poet agreed with _____.",
          answer: "alacrity",
          zh: "當受邀合作編纂這本文集時，這位資深詩人欣然爽快地答應了。",
          hint: "固定搭配：agree / accept with _____（欣然爽快地）"
        },
        nuance: "幾乎總與介系詞 with 連用（with alacrity），是英美高級散文與人物側寫的點睛之筆。"
      },
      {
        id: "w_tenuous", word: "tenuous", ipa: "/ˈten.ju.əs/", pos: "adj.", band: "9.3k · C1+",
        zh: "薄弱牽強的；岌岌可危、一觸即斷的",
        en: "Very weak, slight, or insubstantial; lacking a solid basis.",
        collocations: [
          { phrase: "a tenuous link / connection", zh: "薄弱牽強的關聯" },
          { phrase: "have a tenuous grasp on", zh: "對……的掌控／理解岌岌可危" },
          { phrase: "a tenuous truce / peace", zh: "脆弱不穩的停火／和平" }
        ],
        examples: [
          { en: "The prosecutor tried to build a case on a <b>tenuous link</b> between two undated emails.", zh: "檢察官試圖靠兩封沒有日期的電郵之間薄弱牽強的關聯來立案。" },
          { en: "After three consecutive resignations, the coalition maintained only a <b>tenuous hold on power</b>.", zh: "歷經三位閣員接連請辭後，執政聯盟僅勉強維持著岌岌可危的執政地位。" }
        ],
        cloze: {
          sentence: "Critics pointed out that the connection between the two datasets was extremely _____.",
          answer: "tenuous",
          zh: "批評者指出，這兩組資料集之間的關聯極為薄弱牽強。",
          hint: "搭配詞：a _____ connection / link（薄弱牽強的）"
        },
        nuance: "字源與 thin 同源，形容「論證牽強」或「權力／和平如履薄冰」時精準度無可取代。"
      },
      {
        id: "w_sublime", word: "sublime", ipa: "/səˈblaɪm/", pos: "adj.", band: "9.1k · C1+",
        zh: "崇高絕美的；令人屏息讚嘆、超凡入聖的",
        en: "Of such excellence, grandeur, or beauty as to inspire great admiration or awe.",
        collocations: [
          { phrase: "sublime beauty / craftsmanship", zh: "令人屏息的絕美／超凡工藝" },
          { phrase: "from the sublime to the ridiculous", zh: "從崇高瞬間跌落到荒謬（經典慣用語）" },
          { phrase: "sublime indifference", zh: "超然淡定的漠不在乎" }
        ],
        examples: [
          { en: "Standing beneath the alpine glacier at dawn was an experience of <b>sublime stillness</b>.", zh: "黎明時分佇立在阿爾卑斯冰河下，是一場令人屏息的崇高靜謐體驗。" },
          { en: "The debate swung <b>from the sublime to the ridiculous</b> in less than five minutes.", zh: "這場辯論在不到五分鐘內，就從崇高宏大驟降至荒謬可笑。" }
        ],
        cloze: {
          sentence: "The cellist's rendition of Bach was nothing short of _____, holding the hall in total silence.",
          answer: "sublime",
          zh: "大提琴家對巴赫的詮釋堪稱超凡絕美，令整座音樂廳鴉雀無聲。",
          hint: "詞義：令人屏息讚嘆的、崇高絕美的"
        },
        nuance: "比 awesome / amazing 高級十倍！留給真正令人敬畏讚嘆的藝術、自然景觀或極致技藝。"
      },
      {
        id: "w_equanimity", word: "equanimity", ipa: "/ˌek.wəˈnɪm.ə.ti/", pos: "n.", band: "9.9k · C1+",
        zh: "泰然自若；臨危不亂的內心平靜與從容",
        en: "Mental calmness, composure, and evenness of temper, especially in a difficult or stressful situation.",
        collocations: [
          { phrase: "face adversity with equanimity", zh: "泰然自若地面對逆境" },
          { phrase: "accept criticism with equanimity", zh: "平心靜氣地接受批評" },
          { phrase: "remarkable equanimity", zh: "驚人的從容淡定" }
        ],
        examples: [
          { en: "Seasoned emergency surgeons learn to navigate chaos with <b>remarkable equanimity</b>.", zh: "經驗豐富的急診外科醫師學會以驚人的泰然從容駕馭混亂。" },
          { en: "She accepted both sudden fame and harsh reviews with the same quiet <b>equanimity</b>.", zh: "她以同樣安靜從容的心境，面對突如其來的成名與嚴苛的批評。" }
        ],
        cloze: {
          sentence: "Even as the deadline moved up by a week, the lead designer handled the pressure with _____.",
          answer: "equanimity",
          zh: "即便截止日提前了一週，首席設計師仍泰然自若地應對壓力。",
          hint: "搭配詞：with _____（泰然從容、平心靜氣地）"
        },
        nuance: "字根 equ（平衡）+ anim（心靈）＝「內心始終保持水平波瀾不驚」，是 10k 門檻最優雅的品格名詞之一。"
      }
    ]
  }
);
