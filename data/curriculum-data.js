// Complete 6-Level x 12-Chapter Curriculum (B1 2k → Native 15k+)
// Every entry includes: IPA, band, ZH + EN nuance, authentic collocations,
// 2 natural example sentences with translations, exact cloze answer + Chinese translation (for head-tail typed exams), and usage notes.

window.LEXICON_LEVELS = [
  // ==================== LEVEL 1: B1 (2k - 4k) ====================
  {
    id: "lvl-1",
    code: "Level 1",
    cefr: "B1",
    range: "2,000 – 4,000",
    title: "基礎精準表達",
    subtitle: "Foundation & Core Precision",
    description: "鞏固 2k–4k 必備骨幹字彙，擺脫中式直譯，建立道地搭配詞感。",
    chapters: [
      {
        id: "ch-1-1",
        code: "1.1",
        title: "態度、維持與取得",
        subtitle: "Stance, Maintenance & Acquisition",
        description: "職場與日常溝通中最常被誤用或用得過於生硬的核心動詞與形容詞。",
        words: [
          {
            id: "w_reluctant", word: "reluctant", ipa: "/rɪˈlʌk.tənt/", pos: "adj.", band: "3k · B1",
            zh: "不情願的；猶豫勉強的",
            en: "Unwilling and hesitant; disinclined to do something.",
            collocations: [
              { phrase: "be reluctant to admit", zh: "不願承認" },
              { phrase: "a reluctant compromise", zh: "勉強接受的妥協" },
              { phrase: "reluctant agreement", zh: "不情願的同意" }
            ],
            examples: [
              { en: "Many legacy firms are <b>reluctant to abandon</b> outdated workflows that still generate revenue.", zh: "許多傳統企業不情願放棄仍能帶來營收的過時流程。" },
              { en: "She gave a <b>reluctant nod</b> before signing the revised schedule.", zh: "她在簽署修改後的時程表前，勉強點了點頭。" }
            ],
            cloze: {
              sentence: "Investors remained _____ to commit additional capital until the audit was complete.",
              answer: "reluctant",
              zh: "在審計完成之前，投資人仍不情願投入更多資金。",
              hint: "搭配詞：remain _____ to do sth"
            },
            nuance: "比 unwilling 更細膩：reluctant 強調「內心猶豫拉扯、勉強為之」，常接不定詞 to do。"
          },
          {
            id: "w_maintain", word: "maintain", ipa: "/meɪnˈteɪn/", pos: "v.", band: "2.5k · B1",
            zh: "維持；保養；堅稱主張",
            en: "To keep something in good condition or at the same level; to state strongly that something is true.",
            collocations: [
              { phrase: "maintain momentum", zh: "維持動能" },
              { phrase: "maintain one's composure", zh: "保持鎮定" },
              { phrase: "maintain that...", zh: "堅稱……" }
            ],
            examples: [
              { en: "It takes deliberate discipline to <b>maintain momentum</b> after the initial excitement fades.", zh: "最初的熱情退去後，需要刻意自律才能維持動能。" },
              { en: "Throughout the hearing, the engineer <b>maintained that</b> the safety warnings had been ignored.", zh: "整場聽證會上，工程師始終堅稱安全警告遭到忽視。" }
            ],
            cloze: {
              sentence: "Even under sharp questioning, she managed to _____ her composure.",
              answer: "maintain",
              zh: "即便面對尖銳提問，她仍設法保持鎮定。",
              hint: "搭配詞：_____ one's composure"
            },
            nuance: "母語進階用法常作「堅稱／一貫主張」（maintain that...），在新聞與法律語境極為常見。"
          },
          {
            id: "w_scarce", word: "scarce", ipa: "/skeəs/", pos: "adj.", band: "3.5k · B1",
            zh: "稀缺的；不足的；罕見的",
            en: "Insufficient for the demand; occurring in small numbers or quantities.",
            collocations: [
              { phrase: "scarce resources", zh: "稀缺資源" },
              { phrase: "become increasingly scarce", zh: "變得日益稀缺" },
              { phrase: "make oneself scarce", zh: "識相地溜走避開（慣用語）" }
            ],
            examples: [
              { en: "Affordable housing has <b>become increasingly scarce</b> near major transit hubs.", zh: "主要交通樞紐周邊的可負擔住宅變得日益稀缺。" },
              { en: "When the argument turned heated, he wisely decided to <b>make himself scarce</b>.", zh: "當爭執升溫時，他明智地決定先溜走避開。" }
            ],
            cloze: {
              sentence: "Skilled semiconductor technicians remain _____ across the global market.",
              answer: "scarce",
              zh: "熟練的半導體技術人員在全球市場仍然相當稀缺。",
              hint: "詞義：稀缺的、供不應求的"
            },
            nuance: "與 rare 區分：rare 指「罕見珍稀（如稀有郵票）」，scarce 指「某種必需資源供不應求」。"
          },
          {
            id: "w_acquire", word: "acquire", ipa: "/əˈkwaɪər/", pos: "v.", band: "3k · B1",
            zh: "習得；獲得；收購",
            en: "To gain a skill, habit, or reputation through effort; to buy or obtain an asset or company.",
            collocations: [
              { phrase: "acquire a taste for", zh: "逐漸喜歡上某種風味／事物" },
              { phrase: "acquire fluency in", zh: "習得某語言的流利度" },
              { phrase: "acquire a reputation for", zh: "贏得……的名聲" }
            ],
            examples: [
              { en: "Living abroad helped him <b>acquire a taste for</b> bitter espresso.", zh: "旅居海外讓他逐漸愛上了苦濃縮咖啡。" },
              { en: "The studio quickly <b>acquired a reputation for</b> uncompromising craft.", zh: "這間工作室很快以絕不妥協的工藝贏得名聲。" }
            ],
            cloze: {
              sentence: "It takes consistent daily immersion to _____ true fluency in a second language.",
              answer: "acquire",
              zh: "要真正習得第二語言的流利度，需要持之以恆的每日沉浸。",
              hint: "搭配詞：_____ fluency（習得流利度）"
            },
            nuance: "比 get / buy 正式得多；形容語言能力時，語言學區分 learn（刻意學習）與 acquire（自然內化習得）。"
          }
        ]
      },
      {
        id: "ch-1-2",
        code: "1.2",
        title: "堅持、調適與維繫",
        subtitle: "Persistence, Adaptation & Sustainability",
        description: "描述長期努力、克服阻力與系統運作的核心高頻動詞。",
        words: [
          {
            id: "w_persist", word: "persist", ipa: "/pəˈsɪst/", pos: "v.", band: "3.5k · B1",
            zh: "堅持不懈；持續存在（常指問題或症狀）",
            en: "To continue firmly in a course of action despite difficulty; to continue to exist.",
            collocations: [
              { phrase: "persist in doing sth", zh: "執意／堅持做某事" },
              { phrase: "if symptoms persist", zh: "若症狀持續未退" },
              { phrase: "persistent inflation", zh: "居高不下的通膨（形容詞）" }
            ],
            examples: [
              { en: "Despite early setbacks, the founders <b>persisted in</b> refining the prototype.", zh: "儘管初期屢遭挫折，創辦人們仍堅持不懈地打磨原型。" },
              { en: "Structural inequalities often <b>persist</b> long after formal laws are repealed.", zh: "即使正式法規已廢除，結構性不平等往往仍持續存在。" }
            ],
            cloze: {
              sentence: "If the technical glitches _____ after the update, please contact engineering support.",
              answer: "persist",
              zh: "如果更新後技術故障仍然持續存在，請聯繫工程支援。",
              hint: "搭配詞：if ... _____（若持續未消失）"
            },
            nuance: "作「堅持做某事」時是不及物動詞，必須搭配介系詞 in（persist in doing sth）。"
          },
          {
            id: "w_sustain", word: "sustain", ipa: "/səˈsteɪn/", pos: "v.", band: "3.8k · B1",
            zh: "支撐；維持（成長）；遭受（傷害／損失）",
            en: "To strengthen or support over time; to undergo or suffer something unpleasant such as an injury or loss.",
            collocations: [
              { phrase: "sustain economic growth", zh: "維持經濟成長" },
              { phrase: "sustain heavy losses", zh: "遭受慘重損失" },
              { phrase: "sustain an injury", zh: "受傷（正式報導用語）" }
            ],
            examples: [
              { en: "Without fresh investment, the region cannot <b>sustain</b> this pace of expansion.", zh: "若無新資金挹注，該地區無法維持這樣的擴張步調。" },
              { en: "Several coastal bridges <b>sustained severe damage</b> during the typhoon.", zh: "數座沿海橋樑在颱風期間遭受嚴重毀損。" }
            ],
            cloze: {
              sentence: "The startup struggled to _____ its rapid user growth once promotional subsidies ended.",
              answer: "sustain",
              zh: "促銷補貼結束後，這間新創很難維持原本快速的使用者成長。",
              hint: "搭配詞：_____ growth（支撐、維持成長）"
            },
            nuance: "務必記住第二個高頻母語義：「遭受（傷害／損失）」，如 sustain an injury / sustain losses。"
          },
          {
            id: "w_resolve", word: "resolve", ipa: "/rɪˈzɒlv/", pos: "v. / n.", band: "3.5k · B1",
            zh: "v. 解決（紛爭）；決心 ／ n. 堅定決心",
            en: "To settle or find a solution to a conflict; firm determination to do something.",
            collocations: [
              { phrase: "resolve a dispute", zh: "解決爭議" },
              { phrase: "strengthen one's resolve", zh: "堅定某人的決心（名詞）" },
              { phrase: "resolve to do sth", zh: "下定決心做某事" }
            ],
            examples: [
              { en: "Both sides returned to the table hoping to <b>resolve the dispute</b> before the strike.", zh: "雙方重返談判桌，希望在罷工前解決爭議。" },
              { en: "Every rejection only <b>strengthened her resolve</b> to publish the research.", zh: "每一次退稿都只讓她發表這項研究的決心更加堅定。" }
            ],
            cloze: {
              sentence: "The setback tested the team's _____, yet nobody chose to quit.",
              answer: "resolve",
              zh: "這次挫折考驗了團隊的決心，但沒有人選擇放棄。",
              hint: "作名詞使用：test one's _____（考驗某人的決心）"
            },
            nuance: "作名詞的 resolve 比 determination 更精煉有力，常見於深度人物專訪與評論。"
          },
          {
            id: "w_adapt", word: "adapt", ipa: "/əˈdæpt/", pos: "v.", band: "3k · B1",
            zh: "適應；改編（作品）；調整以符合新用途",
            en: "To adjust to new conditions; to modify something for a new purpose or medium.",
            collocations: [
              { phrase: "adapt to changing realities", zh: "適應變動的現實" },
              { phrase: "be adapted from a novel", zh: "改編自小說" },
              { phrase: "adaptability", zh: "適應力（名詞）" }
            ],
            examples: [
              { en: "Organizations that fail to <b>adapt to shifting consumer habits</b> rarely survive a decade.", zh: "無法適應消費者習慣轉變的組織，很少能存活超過十年。" },
              { en: "The critically acclaimed film was <b>adapted from</b> a slender 1970s novella.", zh: "這部廣受好評的電影改編自一部 1970 年代的精簡中篇小說。" }
            ],
            cloze: {
              sentence: "Educators must quickly _____ their teaching methods to an era of generative tools.",
              answer: "adapt",
              zh: "教育工作者必須迅速調整教學方法，以適應生成式工具的時代。",
              hint: "區分 adopt（採用／領養）與 _____（調整適應）"
            },
            nuance: "經典易混字：adapt（a = adjust 調整適應）vs. adopt（o = option 採用／領養）vs. adept（e = expert 熟練的）。"
          }
        ]
      }
    ]
  },

  // ==================== LEVEL 2: B2 (4k - 6k) ====================
  {
    id: "lvl-2",
    code: "Level 2",
    cefr: "B2",
    range: "4,000 – 6,000",
    title: "中高級邏輯與社會",
    subtitle: "Analytical Reasoning & Public Discourse",
    description: "跨越一般日常對話，開始精準討論政策、商業邏輯、因果惡化與社會現象。",
    chapters: [
      {
        id: "ch-2-1",
        code: "2.1",
        title: "推理、模糊與惡化",
        subtitle: "Reasoning, Ambiguity & Decline",
        description: "評論論點是否合理、條文是否含糊、局勢是否惡化的高頻中高級字彙。",
        words: [
          {
            id: "w_ambiguous", word: "ambiguous", ipa: "/æmˈbɪɡ.ju.əs/", pos: "adj.", band: "5k · B2",
            zh: "模稜兩可的；語意雙關／含糊不清的",
            en: "Open to more than one interpretation; not having one obvious or clear meaning.",
            collocations: [
              { phrase: "deliberately ambiguous", zh: "刻意寫得模稜兩可" },
              { phrase: "morally ambiguous", zh: "道德界線模糊的" },
              { phrase: "leave no room for ambiguity", zh: "不留任何模糊空間（名詞）" }
            ],
            examples: [
              { en: "The wording of the non-compete clause was <b>deliberately ambiguous</b>.", zh: "這份競業禁止條款的措辭刻意寫得模稜兩可。" },
              { en: "Great cinema often thrives on <b>morally ambiguous</b> characters rather than pure heroes.", zh: "偉大的電影往往仰賴道德界線模糊的角色，而非純粹的英雄。" }
            ],
            cloze: {
              sentence: "The diplomat's statement was so _____ that both countries claimed victory.",
              answer: "ambiguous",
              zh: "外交官的聲明如此模稜兩可，以致兩國都宣稱自己獲得勝利。",
              hint: "詞義：模稜兩可的、可作多種解讀的"
            },
            nuance: "與 vague 區分：vague 是「細節不夠清楚」，ambiguous 是「可以有兩種以上截然不同的解讀」。"
          },
          {
            id: "w_plausible", word: "plausible", ipa: "/ˈplɔː.zə.bəl/", pos: "adj.", band: "5.5k · B2",
            zh: "看似合理的；言之成理、具可信度的",
            en: "Seeming reasonable, probable, or believable.",
            collocations: [
              { phrase: "a plausible explanation", zh: "看似合理的解釋" },
              { phrase: "plausible deniability", zh: "合理推諉（政商超高頻詞組）" },
              { phrase: "sound plausible", zh: "聽起來合情合理" }
            ],
            examples: [
              { en: "She offered a <b>plausible explanation</b> for the missing audit logs.", zh: "她針對遺失的審計紀錄提出了一個看似合理的解釋。" },
              { en: "Senior executives kept the memo unwritten to preserve <b>plausible deniability</b>.", zh: "高階主管刻意不留下書面備忘錄，以保留事後合理推諉的空間。" }
            ],
            cloze: {
              sentence: "Without stronger evidence, his theory remains _____ but unproven.",
              answer: "plausible",
              zh: "在缺乏更有力證據的情況下，他的理論雖然看似合理，但尚未獲得證實。",
              hint: "搭配詞：_____ but unproven（看似合理但未證實）"
            },
            nuance: "plausible deniability（合理推諉：讓上級事後能宣稱自己不知情）是英文新聞與影集必備語塊。"
          },
          {
            id: "w_compel", word: "compel", ipa: "/kəmˈpel/", pos: "v.", band: "5k · B2",
            zh: "迫使；強迫；（形容詞 compelling）極具說服力／扣人心弦",
            en: "To force or oblige someone to do something; (compelling) evoking strong interest or conviction.",
            collocations: [
              { phrase: "feel compelled to do sth", zh: "覺得不得不做某事" },
              { phrase: "a compelling argument", zh: "極具說服力的論點" },
              { phrase: "compelling evidence", zh: "確鑿有力的證據" }
            ],
            examples: [
              { en: "The leaked filings may <b>compel</b> regulators to reopen the antitrust inquiry.", zh: "外洩的文件可能迫使監管機構重啟反壟斷調查。" },
              { en: "She made a <b>compelling argument</b> for redesigning the onboarding flow from scratch.", zh: "她提出極具說服力的論點，主張從頭重新設計新手引導流程。" }
            ],
            cloze: {
              sentence: "Faced with mounting public outrage, the board felt _____ to issue a formal apology.",
              answer: "compelled",
              zh: "面對日益高漲的公眾憤怒，董事會覺得不得不發表正式道歉。",
              hint: "搭配詞：feel _____ to do sth（覺得不得不做，注意過去分詞）"
            },
            nuance: "形容詞 compelling 是母語者替代 very convincing / very interesting 的首選高階字。"
          },
          {
            id: "w_deteriorate", word: "deteriorate", ipa: "/dɪˈtɪə.ri.ə.reɪt/", pos: "v.", band: "5.5k · B2",
            zh: "逐漸惡化；變質退化",
            en: "To become progressively worse in quality, condition, or relationships.",
            collocations: [
              { phrase: "deteriorate rapidly", zh: "迅速惡化" },
              { phrase: "deteriorating relations", zh: "持續惡化的關係" },
              { phrase: "cognitive deterioration", zh: "認知退化（名詞）" }
            ],
            examples: [
              { en: "Diplomatic relations between the two neighbors began to <b>deteriorate</b> after the tariff dispute.", zh: "關稅爭端爆發後，兩鄰國的外交關係開始惡化。" },
              { en: "Emergency crews worked overnight as weather conditions <b>deteriorated rapidly</b>.", zh: "隨著天候迅速惡化，搶修團隊連夜趕工。" }
            ],
            cloze: {
              sentence: "Without routine maintenance, concrete infrastructure will steadily _____ over time.",
              answer: "deteriorate",
              zh: "如果沒有定期維護，混凝土基礎設施會隨時間穩定惡化。",
              hint: "詞義：逐漸惡化、劣化"
            },
            nuance: "不及物動詞！不能說 deteriorate the situation（要說 exacerbate / worsen the situation），只能說 the situation deteriorates。"
          }
        ]
      },
      {
        id: "ch-2-2",
        code: "2.2",
        title: "社會現象、誘因與倡議",
        subtitle: "Society, Incentives & Advocacy",
        description: "拆解經濟誘因、公共爭議與普遍現象時最道地的英文核心詞。",
        words: [
          {
            id: "w_prevalent", word: "prevalent", ipa: "/ˈprev.ə.lənt/", pos: "adj.", band: "5.5k · B2",
            zh: "普遍存在的；盛行的（常指現象、觀念或疾病）",
            en: "Widespread in a particular area or at a particular time.",
            collocations: [
              { phrase: "particularly prevalent among", zh: "在……族群中特別普遍" },
              { phrase: "a prevalent misconception", zh: "普遍存在的誤解" },
              { phrase: "the prevalence of", zh: "……的盛行率／普及程度" }
            ],
            examples: [
              { en: "Burnout is <b>particularly prevalent among</b> early-career healthcare workers.", zh: "職業倦怠在職涯初期的醫療人員之中特別普遍。" },
              { en: "There is a <b>prevalent misconception</b> that memorizing isolated word lists builds fluency.", zh: "有一種普遍誤解，認為死背孤立的單字表就能練出流利度。" }
            ],
            cloze: {
              sentence: "Remote hybrid schedules have become far more _____ across technology firms since 2020.",
              answer: "prevalent",
              zh: "自 2020 年以來，混合遠距辦公在科技公司之間變得普遍得多。",
              hint: "詞義：普遍盛行的"
            },
            nuance: "比 common 更具正式統計或社會觀察語氣，常搭配 among + 族群 或 in + 領域。"
          },
          {
            id: "w_incentive", word: "incentive", ipa: "/ɪnˈsen.tɪv/", pos: "n.", band: "5k · B2",
            zh: "誘因；動機；激勵機制",
            en: "Something that motivates or encourages someone to take a particular action.",
            collocations: [
              { phrase: "financial / tax incentive", zh: "財務／稅務誘因" },
              { phrase: "perverse incentive", zh: "反效果誘因（經濟學經典詞）" },
              { phrase: "have little incentive to", zh: "幾乎沒有誘因去……" }
            ],
            examples: [
              { en: "Paying support agents solely by ticket speed creates a <b>perverse incentive</b> to rush customers off the line.", zh: "單靠結案速度發獎金給客服，會造成反效果誘因，讓他們草率打發客戶。" },
              { en: "Without clear ownership, contractors <b>have little incentive to</b> fix long-term technical debt.", zh: "缺乏明確歸屬感時，外包人員幾乎沒有誘因去修復長期技術債。" }
            ],
            cloze: {
              sentence: "The municipality offered generous tax _____ to attract clean-energy startups.",
              answer: "incentives",
              zh: "市政府提供優渥的稅務誘因，以吸引潔淨能源新創進駐。",
              hint: "搭配詞：tax _____（稅務誘因，用複數）"
            },
            nuance: "perverse incentive（獎勵機制設計不良，反而鼓勵了有害行為）是商業分析與經濟學必懂語塊。"
          },
          {
            id: "w_advocate", word: "advocate", ipa: "/ˈæd.və.keɪt/", pos: "v. / n.", band: "5.5k · B2",
            zh: "v. 倡議；公開支持 ／ n. 倡導者；擁護者",
            en: "To publicly recommend or support a policy or cause; a person who puts a case on someone else's behalf.",
            collocations: [
              { phrase: "strongly advocate", zh: "強烈倡議" },
              { phrase: "play devil's advocate", zh: "故意唱反調（激發思辨）" },
              { phrase: "a vocal advocate for", zh: "……的積極發聲倡議者" }
            ],
            examples: [
              { en: "Urban planners increasingly <b>advocate</b> pedestrian-first streets over wider highways.", zh: "都市規劃師越來越倡議以行人優先的街道取代更寬的高速公路。" },
              { en: "Let me <b>play devil's advocate</b> for a moment: what if our core assumption is wrong?", zh: "容我暫時唱一下反調：如果我們的核心假設根本錯了呢？" }
            ],
            cloze: {
              sentence: "Before finalizing the strategy, she asked her deputy to play devil's _____.",
              answer: "advocate",
              zh: "在定案策略之前，她請副手故意唱反調來檢驗漏洞。",
              hint: "慣用語：play devil's _____（扮演反方提問者）"
            },
            nuance: "注意發音：動詞結尾讀 /-keɪt/，名詞結尾讀 /-kət/。動詞常直接接名詞（advocate reform），不一定要加 for。"
          },
          {
            id: "w_controversy", word: "controversy", ipa: "/ˈkɒn.trə.vɜː.si/", pos: "n.", band: "4.5k · B2",
            zh: "爭議；公開爭論",
            en: "Prolonged public disagreement or heated debate, especially over a moral or political issue.",
            collocations: [
              { phrase: "spark / stir up controversy", zh: "引發爭議" },
              { phrase: "embroiled in controversy", zh: "深陷爭議漩渦" },
              { phrase: "at the center of a controversy", zh: "身處爭議風暴中心" }
            ],
            examples: [
              { en: "The AI art prize <b>sparked fierce controversy</b> across the illustration community.", zh: "這項 AI 藝術大獎在插畫界引發了激烈爭議。" },
              { en: "The federation found itself <b>embroiled in controversy</b> weeks before the tournament.", zh: "該協會在錦標賽開打前幾週深陷爭議漩渦。" }
            ],
            cloze: {
              sentence: "The sudden change in privacy terms immediately sparked widespread _____ online.",
              answer: "controversy",
              zh: "隱私條款的突發更動立刻在網路上引發廣泛爭議。",
              hint: "搭配詞：spark _____（引發爭議）"
            },
            nuance: "動詞搭配切勿用 make controversy，母語者固定用 spark / trigger / fuel / be embroiled in controversy。"
          }
        ]
      }
    ]
  },

  // ==================== LEVEL 3: C1 (6k - 8k) ====================
  {
    id: "lvl-3",
    code: "Level 3",
    cefr: "C1",
    range: "6,000 – 8,000",
    title: "高階論述與策略思辨",
    subtitle: "Precision, Argumentation & Strategy",
    description: "升級你的專業寫作與簡報表達：用母語社論與高階商業溝通中最核心的精準動詞與形容詞。",
    chapters: [
      {
        id: "ch-3-1",
        code: "3.1",
        title: "精準論述與驗證",
        subtitle: "Precision & Verification",
        description: "在辯論、報告與深度分析中，精準表達緩和風險、獨立佐證、務實決策與嚴密檢視。",
        words: [
          {
            id: "w_mitigate", word: "mitigate", ipa: "/ˈmɪt.ɪ.ɡeɪt/", pos: "v.", band: "7k · C1",
            zh: "減輕；緩和（傷害、風險或負面後果）",
            en: "To make something harmful, unpleasant, or bad less severe or serious.",
            collocations: [
              { phrase: "mitigate the risk of", zh: "降低……的風險" },
              { phrase: "mitigate the fallout", zh: "減輕後續負面衝擊" },
              { phrase: "mitigating circumstances", zh: "可減輕責任的情節" },
              { phrase: "mitigate the impact on", zh: "緩和對……的衝擊" }
            ],
            examples: [
              { en: "Diversifying your supply chain is the fastest way to <b>mitigate the risk</b> of sudden disruptions.", zh: "分散供應鏈是降低突發中斷風險最快的方法。" },
              { en: "The CEO issued an immediate apology in an effort to <b>mitigate the fallout</b> from the data breach.", zh: "執行長立即發表道歉聲明，試圖減輕資料外洩帶來的負面衝擊。" }
            ],
            cloze: {
              sentence: "The central bank intervened swiftly to _____ the fallout from the currency crash.",
              answer: "mitigate",
              zh: "央行迅速出手干預，以減輕貨幣崩盤帶來的後續衝擊。",
              hint: "搭配詞：_____ the fallout（減輕負面衝擊）"
            },
            nuance: "對象幾乎都是負面的（risk, damage, pain, impact, fallout）。切勿與 militate against（阻礙、不利於）混淆。"
          },
          {
            id: "w_corroborate", word: "corroborate", ipa: "/kəˈrɒb.ə.reɪt/", pos: "v.", band: "8k · C1",
            zh: "佐證；證實（他人的說法、理論或證據）",
            en: "To confirm or give support to a statement, theory, or finding with independent evidence.",
            collocations: [
              { phrase: "corroborate a claim / story", zh: "佐證某項說法／證詞" },
              { phrase: "corroborating evidence", zh: "佐證證據" },
              { phrase: "corroborate one's account", zh: "證實某人的敘述" }
            ],
            examples: [
              { en: "Satellite imagery <b>corroborated the witnesses' accounts</b> of what happened along the border.", zh: "衛星影像佐證了目擊者關於邊境事件的敘述。" },
              { en: "Without <b>corroborating evidence</b>, the whistleblower's allegations remained impossible to prosecute.", zh: "缺乏佐證證據，吹哨者的指控始終無法起訴。" }
            ],
            cloze: {
              sentence: "Independent lab tests were required to _____ the researcher's groundbreaking findings.",
              answer: "corroborate",
              zh: "需要獨立實驗室的測試，來佐證這位研究人員的突破性發現。",
              hint: "搭配詞：_____ findings（以獨立證據佐證）"
            },
            nuance: "比 confirm 更精準：corroborate 強調「用另一份獨立證據去支撐既有主張」。"
          },
          {
            id: "w_pragmatic", word: "pragmatic", ipa: "/præɡˈmæt.ɪk/", pos: "adj.", band: "7k · C1",
            zh: "務實的；講求實效的",
            en: "Dealing with things sensibly and realistically, based on practical rather than theoretical considerations.",
            collocations: [
              { phrase: "take a pragmatic approach", zh: "採取務實的做法" },
              { phrase: "a pragmatic compromise", zh: "務實的妥協" },
              { phrase: "pragmatic realism", zh: "務實的現實主義" }
            ],
            examples: [
              { en: "Rather than chasing a flawless system, the engineering team <b>took a pragmatic approach</b> and shipped an MVP.", zh: "工程團隊沒有盲目追求完美系統，而是採取務實做法，先推出最小可行性產品。" },
              { en: "Critics called it a betrayal of principles, while supporters praised it as a <b>pragmatic compromise</b>.", zh: "批評者稱這是背叛原則，支持者則讚譽為務實的妥協。" }
            ],
            cloze: {
              sentence: "Given the tight budget, we need to take a _____ approach rather than an idealistic one.",
              answer: "pragmatic",
              zh: "考量到吃緊的預算，我們需要採取務實的做法，而非理想主義的做法。",
              hint: "搭配詞：take a _____ approach（採取務實做法）"
            },
            nuance: "帶中性偏正面語氣，常與 idealistic（理想主義的）或 dogmatic（教條式的）形成對比。"
          },
          {
            id: "w_scrutinize", word: "scrutinize", ipa: "/ˈskruː.tɪ.naɪz/", pos: "v.", band: "7k · C1",
            zh: "仔細審查；嚴密檢視",
            en: "To examine or inspect closely and thoroughly, often looking for flaws or hidden details.",
            collocations: [
              { phrase: "closely scrutinize", zh: "嚴密檢視" },
              { phrase: "under close scrutiny", zh: "在嚴密審查之下（名詞搭配）" },
              { phrase: "withstand scrutiny", zh: "經得起檢驗" }
            ],
            examples: [
              { en: "Regulators are <b>closely scrutinizing</b> the merger for potential antitrust violations.", zh: "監管機構正嚴密審查這起併購案是否涉及反壟斷違規。" },
              { en: "Her argument sounded persuasive at first glance, but it failed to <b>withstand scrutiny</b>.", zh: "她的論點乍聽之下很有說服力，但經不起細查檢驗。" }
            ],
            cloze: {
              sentence: "Every line of the financial report will be closely _____ by independent auditors.",
              answer: "scrutinized",
              zh: "財務報告的每一行都將受到獨立審計師的嚴密審查。",
              hint: "搭配詞：closely _____（嚴密審查，注意被動語態過去分詞）"
            },
            nuance: "比 examine 更強，隱含「帶著懷疑或高標準、逐字逐句挑毛病」的語感。"
          }
        ]
      },
      {
        id: "ch-3-2",
        code: "3.2",
        title: "削弱、前例與深層影響",
        subtitle: "Erosion, Precedent & Complexity",
        description: "精準描繪信任瓦解、史無前例的變革、細膩灰色地帶與局勢惡化。",
        words: [
          {
            id: "w_undermine", word: "undermine", ipa: "/ˌʌn.dəˈmaɪn/", pos: "v.", band: "6k · C1",
            zh: "暗中破壞；逐漸削弱（信任、權威或基礎）",
            en: "To erode the base or foundation of something, gradually weakening its effectiveness or credibility.",
            collocations: [
              { phrase: "undermine credibility / trust", zh: "削弱公信力／信任" },
              { phrase: "undermine someone's authority", zh: "動搖某人的權威" },
              { phrase: "severely undermine", zh: "嚴重削弱" }
            ],
            examples: [
              { en: "Contradictory messaging from senior leaders quickly <b>undermined employee trust</b>.", zh: "高層互相矛盾的訊息很快動搖了員工的信任。" },
              { en: "Chronic sleep deprivation can <b>severely undermine</b> both cognitive performance and immune health.", zh: "長期睡眠不足會嚴重削弱認知表現與免疫健康。" }
            ],
            cloze: {
              sentence: "Spreading unverified rumors will only _____ the credibility of the entire investigation.",
              answer: "undermine",
              zh: "散播未經查證的謠言只會削弱整場調查的公信力。",
              hint: "搭配詞：_____ the credibility（削弱公信力）"
            },
            nuance: "原意是「從地基底下挖空」，強調從內部或底部「漸進式瓦解」，而非正面摧毀（destroy）。"
          },
          {
            id: "w_unprecedented", word: "unprecedented", ipa: "/ʌnˈpres.ɪ.den.tɪd/", pos: "adj.", band: "7k · C1",
            zh: "史無前例的；前所未有的",
            en: "Never done, known, or experienced before.",
            collocations: [
              { phrase: "on an unprecedented scale", zh: "以前所未有的規模" },
              { phrase: "set a precedent", zh: "開創先例（字根搭配）" },
              { phrase: "without precedent", zh: "史無前例地" }
            ],
            examples: [
              { en: "Generative models are automating white-collar workflows <b>on an unprecedented scale</b>.", zh: "生成式模型正以前所未有的規模自動化白領工作流程。" },
              { en: "The ruling could <b>set a dangerous precedent</b> for how digital privacy is enforced.", zh: "這項裁決可能會在數位隱私執法上開創危險的先例。" }
            ],
            cloze: {
              sentence: "The coastal city experienced rainfall on an _____ scale, overwhelming its drainage system.",
              answer: "unprecedented",
              zh: "這座沿海城市遭遇了史無前例規模的降雨，導致排水系統不堪負荷。",
              hint: "搭配詞：on an _____ scale（以前所未有的規模）"
            },
            nuance: "注意發音重音在第二音節 /pres/。進階寫作可連同字根 precedent 一起活用。"
          },
          {
            id: "w_nuanced", word: "nuanced", ipa: "/ˈnjuː.ɑːnst/", pos: "adj.", band: "8k · C1",
            zh: "細膩的；富有層次與微妙差別的",
            en: "Characterized by subtle shades of meaning, expression, or complexity rather than oversimplified extremes.",
            collocations: [
              { phrase: "a nuanced understanding of", zh: "對……細膩深入的理解" },
              { phrase: "take a nuanced view", zh: "採取細緻不偏頗的觀點" },
              { phrase: "lose its nuance", zh: "失去原本的微妙語氣" }
            ],
            examples: [
              { en: "Public debates on social media rarely leave room for a <b>nuanced understanding</b> of history.", zh: "社群媒體上的公共辯論很少留有空間，讓人對複雜歷史有細膩的理解。" },
              { en: "Her biography offers a remarkably <b>nuanced portrait</b> of a controversial political figure.", zh: "她的傳記對這位具爭議的政治人物描繪得極為細膩立體。" }
            ],
            cloze: {
              sentence: "Rather than taking sides blindly, the journalist offered a _____ analysis of the conflict.",
              answer: "nuanced",
              zh: "這位記者並未盲目選邊站，而是對這場衝突提出了細膩且具層次的分析。",
              hint: "搭配詞：a _____ analysis（細膩、不非黑即白的分析）"
            },
            nuance: "母語者用來稱讚某人的分析「不流於二元對立、能看見灰色地帶」的最高頻褒義詞。"
          },
          {
            id: "w_exacerbate", word: "exacerbate", ipa: "/ɪɡˈzæs.ə.beɪt/", pos: "v.", band: "8k · C1",
            zh: "使惡化；加劇（原本就糟糕的局勢）",
            en: "To make an existing problem, bad situation, or negative feeling noticeably worse.",
            collocations: [
              { phrase: "exacerbate tensions", zh: "加劇緊張局勢" },
              { phrase: "exacerbate inequality", zh: "擴大／惡化不平等" },
              { phrase: "exacerbate an already fragile situation", zh: "讓本已脆弱的局勢雪上加霜" }
            ],
            examples: [
              { en: "Aggressive interest-rate hikes could <b>exacerbate tensions</b> in the commercial real estate market.", zh: "激進升息可能會加劇商用不動產市場的緊張局勢。" },
              { en: "Unequal access to AI tools threatens to <b>exacerbate existing economic disparities</b>.", zh: "AI 工具取得不均恐將加劇既有的經濟差距。" }
            ],
            cloze: {
              sentence: "The prolonged drought has _____ food shortages across the entire region.",
              answer: "exacerbated",
              zh: "長期的乾旱讓整個地區的糧食短缺雪上加霜。",
              hint: "搭配詞：has _____ food shortages（注意完成式過去分詞）"
            },
            nuance: "與 aggravate 近義，但 exacerbate 更正式，且受詞只能是「問題／局勢」，不能是「人」。"
          }
        ]
      }
    ]
  },

  // ==================== LEVEL 4: C1+ (8k - 10k) ====================
  {
    id: "lvl-4",
    code: "Level 4",
    cefr: "C1+",
    range: "8,000 – 10,000",
    title: "人性心理與立場張力",
    subtitle: "Human Psychology, Candor & Stance",
    description: "精準捕捉人類的矛盾、自滿、淡定、犬儒與堅定立場——讀懂英美深度訪談與高級影評的關鍵階梯。",
    chapters: [
      {
        id: "ch-4-1",
        code: "4.1",
        title: "細膩心理與微妙情緒",
        subtitle: "Inner States & Emotional Nuance",
        description: "描寫內心拉扯、轉瞬即逝的榮光、安於現狀的自滿與表面淡定。",
        words: [
          {
            id: "w_ambivalent", word: "ambivalent", ipa: "/æmˈbɪv.ə.lənt/", pos: "adj.", band: "8.5k · C1+",
            zh: "矛盾的；愛恨交織的（同時抱持正反兩種強烈感受）",
            en: "Having mixed feelings or contradictory ideas about someone or something at the same time.",
            collocations: [
              { phrase: "feel ambivalent about", zh: "對……感到矛盾" },
              { phrase: "ambivalent attitude toward", zh: "對……抱持矛盾態度" },
              { phrase: "deeply ambivalent", zh: "內心極度糾結矛盾" }
            ],
            examples: [
              { en: "Many veteran engineers <b>feel deeply ambivalent about</b> letting AI write production code.", zh: "許多資深工程師對於讓 AI 撰寫正式程式碼，內心感到既期待又抗拒。" },
              { en: "The novel explores her <b>ambivalent relationship</b> with her hometown—both suffocating and comforting.", zh: "這部小說探討她與故鄉之間既窒息又慰藉的矛盾情感。" }
            ],
            cloze: {
              sentence: "She remained _____ about the promotion, excited by the raise yet dreading the longer hours.",
              answer: "ambivalent",
              zh: "她對這項升遷內心相當矛盾，既期待加薪又害怕更長的工時。",
              hint: "搭配詞：remain _____ about（內心正反拉扯）"
            },
            nuance: "常見誤區：ambivalent ≠ indifferent（冷漠不在乎）！ambivalent 是「兩邊都在乎所以糾結」。"
          },
          {
            id: "w_ephemeral", word: "ephemeral", ipa: "/ɪˈfem.ər.əl/", pos: "adj.", band: "9k · C1+",
            zh: "短暫的；轉瞬即逝的；曇花一現的",
            en: "Lasting for a very short time; fleeting and transitory.",
            collocations: [
              { phrase: "ephemeral fame / success", zh: "曇花一現的名氣／成功" },
              { phrase: "ephemeral nature of", zh: "……轉瞬即逝的本質" },
              { phrase: "ephemeral trends", zh: "短命的潮流" }
            ],
            examples: [
              { en: "Viral stardom is notoriously <b>ephemeral</b>; yesterday's sensation is often forgotten by next month.", zh: "網路爆紅向來轉瞬即逝，昨日的焦點下個月往往就被遺忘。" },
              { en: "Japanese aesthetics often celebrate the <b>ephemeral beauty</b> of cherry blossoms.", zh: "日本美學常頌揚櫻花轉瞬即逝之美。" }
            ],
            cloze: {
              sentence: "In an algorithm-driven culture, even the biggest meme feels remarkably _____.",
              answer: "ephemeral",
              zh: "在演算法驅動的文化中，就連最火紅的迷因也顯得格外轉瞬即逝。",
              hint: "詞義：轉瞬即逝的、曇花一現的"
            },
            nuance: "比 short-lived 更具哲思與文學質感，常修飾 beauty, fame, glory, joy, trends。"
          },
          {
            id: "w_complacent", word: "complacent", ipa: "/kəmˈpleɪ.sənt/", pos: "adj.", band: "9k · C1+",
            zh: "自滿的；安於現狀而疏忽危機的",
            en: "Showing smug or uncritical satisfaction with oneself or one's achievements, unaware of potential dangers.",
            collocations: [
              { phrase: "grow / become complacent", zh: "變得自滿鬆懈" },
              { phrase: "cannot afford to be complacent", zh: "絕不能掉以輕心" },
              { phrase: "breed complacency", zh: "滋生自滿心態（名詞）" }
            ],
            examples: [
              { en: "Market leaders often <b>grow complacent</b> right before a nimble startup disrupts their industry.", zh: "市場龍頭往往在靈活的新創顛覆產業前夕，陷入安於現狀的自滿。" },
              { en: "After winning three championships, the coach warned that success can easily <b>breed complacency</b>.", zh: "連拿三座冠軍後，教練警告成功很容易滋生鬆懈心態。" }
            ],
            cloze: {
              sentence: "Despite strong early sales, the founders warned the team that they cannot afford to become _____.",
              answer: "complacent",
              zh: "儘管初期銷售強勁，創辦人仍警告團隊絕不能變得自滿鬆懈。",
              hint: "搭配詞：cannot afford to become _____（不能掉以輕心）"
            },
            nuance: "不要與 complaisant（順從討好的）混淆；complacent 幾乎必帶負面警示意味。"
          },
          {
            id: "w_nonchalant", word: "nonchalant", ipa: "/ˈnɒn.ʃə.lənt/", pos: "adj.", band: "10k · C1+",
            zh: "若無其事的；漫不經心、顯得淡定的",
            en: "Feeling or appearing casually calm and relaxed; not displaying anxiety, interest, or enthusiasm.",
            collocations: [
              { phrase: "with a nonchalant shrug", zh: "若無其事地聳聳肩" },
              { phrase: "adopt a nonchalant air", zh: "裝出一副淡定無所謂的樣子" },
              { phrase: "nonchalantly dismiss", zh: "輕描淡寫地駁回" }
            ],
            examples: [
              { en: "He tried to <b>adopt a nonchalant air</b>, though his tapping foot betrayed his nervousness.", zh: "他試圖裝出一副若無其事的樣子，但輕點著的腳卻出賣了他的緊張。" },
              { en: "With a <b>nonchalant shrug</b>, she walked away from the heated argument.", zh: "她若無其事地聳了聳肩，轉身離開了這場激烈的爭執。" }
            ],
            cloze: {
              sentence: "Despite the high stakes, the veteran poker player maintained a _____ demeanor throughout the match.",
              answer: "nonchalant",
              zh: "儘管賭注極高，這位資深撲克選手整場比賽仍保持若無其事的淡定神態。",
              hint: "詞義：淡定自若、看似漫不經心的"
            },
            nuance: "源自法語，常帶有「表面看起來很淡定（甚至刻意裝酷）」的生動畫面感。"
          }
        ]
      },
      {
        id: "ch-4-2",
        code: "4.2",
        title: "立場、坦率與犬儒",
        subtitle: "Conviction, Candor & Skepticism",
        description: "描繪人物格調、堅定忠誠、坦誠直率與看破紅塵的犬儒心態。",
        words: [
          {
            id: "w_staunch", word: "staunch", ipa: "/stɔːntʃ/", pos: "adj.", band: "9k · C1+",
            zh: "堅定的；忠貞不渝的；忠實的",
            en: "Very loyal, committed, and steadfast in attitude or principle.",
            collocations: [
              { phrase: "a staunch advocate / supporter of", zh: "……的堅定倡議者／支持者" },
              { phrase: "a staunch critic / opponent", zh: "堅定的批評者／反對者" },
              { phrase: "a staunch ally", zh: "忠實堅定的盟友" }
            ],
            examples: [
              { en: "Throughout her career, she remained a <b>staunch advocate of</b> open-source software.", zh: "在她整個職涯中，她始終是開源軟體的堅定倡議者。" },
              { en: "Even his <b>staunchest allies</b> struggled to defend the sudden policy reversal.", zh: "就連他最忠實的盟友，也很難替這項突如其來的政策大轉彎辯護。" }
            ],
            cloze: {
              sentence: "He has long been a _____ defender of press freedom, even under intense political pressure.",
              answer: "staunch",
              zh: "即便在龐大的政治壓力下，他長期以來始終是新聞自由的堅定捍衛者。",
              hint: "搭配詞：a _____ defender（堅定的捍衛者）"
            },
            nuance: "高度固定搭配！形容堅定支持或反對某立場時，用 staunch supporter / staunch critic 瞬間拉升道地感。"
          },
          {
            id: "w_candid", word: "candid", ipa: "/ˈkæn.dɪd/", pos: "adj.", band: "8.5k · C1+",
            zh: "坦率的；直言不諱的；（照片）自然抓拍的",
            en: "Truthful and straightforward; frank, especially about difficult or sensitive topics.",
            collocations: [
              { phrase: "to be candid (with you)", zh: "坦白說" },
              { phrase: "a candid assessment / conversation", zh: "坦誠的評估／對話" },
              { phrase: "candid photography", zh: "自然街拍／抓拍" }
            ],
            examples: [
              { en: "The outgoing director gave a refreshingly <b>candid assessment</b> of the company's blind spots.", zh: "即將卸任的總監對公司的盲點給出了一番令人耳目一新的坦率評估。" },
              { en: "<b>To be completely candid</b>, I don't think the current timeline is realistic.", zh: "老實說，我不認為目前的時程表切合實際。" }
            ],
            cloze: {
              sentence: "We need a _____ conversation about what went wrong during the product launch.",
              answer: "candid",
              zh: "我們需要一場坦誠不掩飾的對話，討論產品發表期間出了什麼問題。",
              hint: "搭配詞：a _____ conversation（坦誠直率的對話）"
            },
            nuance: "比 blunt（直白傷人）更正面且專業，強調「誠實、不繞彎子、值得信賴的坦率」。"
          },
          {
            id: "w_resilient", word: "resilient", ipa: "/rɪˈzɪl.jənt/", pos: "adj.", band: "8k · C1+",
            zh: "有韌性的；能迅速從打擊中復原的",
            en: "Able to withstand or recover quickly from difficult conditions, shocks, or setbacks.",
            collocations: [
              { phrase: "remarkably resilient", zh: "展現驚人韌性" },
              { phrase: "build resilience against", zh: "建立抵禦……的韌性" },
              { phrase: "a resilient economy / architecture", zh: "具韌性的經濟／系統架構" }
            ],
            examples: [
              { en: "Small businesses in the neighborhood proved <b>remarkably resilient</b> despite two years of disruption.", zh: "儘管歷經兩年動盪，社區裡的小商家仍展現出驚人的韌性。" },
              { en: "Designing a <b>resilient architecture</b> means assuming individual servers will inevitably fail.", zh: "設計具韌性的系統架構，意味著先假設單一伺服器終究會故障。" }
            ],
            cloze: {
              sentence: "Consumer spending has remained surprisingly _____ even in the face of persistent inflation.",
              answer: "resilient",
              zh: "即便面對持續高漲的通膨，消費支出仍展現出乎意料的韌性。",
              hint: "搭配詞：surprisingly _____（展現驚人韌性）"
            },
            nuance: "不只形容人，也廣泛用於經濟體、供應鏈、生態系與軟體架構（resilient system）。"
          },
          {
            id: "w_cynical", word: "cynical", ipa: "/ˈsɪn.ɪ.kəl/", pos: "adj.", band: "8.5k · C1+",
            zh: "憤世嫉俗的；懷疑人性動機的；唯利是圖的",
            en: "Believing that people are motivated purely by self-interest; distrustful of human sincerity.",
            collocations: [
              { phrase: "grow cynical about", zh: "對……變得犬儒／幻滅" },
              { phrase: "a cynical ploy / attempt", zh: "居心叵測／精於算計的手段" },
              { phrase: "cynical disregard for", zh: "冷酷地漠視……" }
            ],
            examples: [
              { en: "Voters have <b>grown increasingly cynical about</b> campaign promises that vanish after election day.", zh: "選民對選後就消失的競選承諾越來越感到幻滅與不信任。" },
              { en: "Many saw the charity donation as a <b>cynical PR ploy</b> to distract from the lawsuit.", zh: "許多人將這筆慈善捐款視為居心叵測的公關手段，目的是轉移訴訟焦點。" }
            ],
            cloze: {
              sentence: "Critics dismissed the sudden apology as a _____ ploy to win back advertisers.",
              answer: "cynical",
              zh: "批評者將這場突如其來的道歉斥為精於算計、意在挽回廣告主的手段。",
              hint: "搭配詞：a _____ ploy（居心叵測的手段）"
            },
            nuance: "兩層核心用法：形容觀察者是「不相信善意的犬儒」；形容行為（cynical ploy）則是「為了私利而精明算計」。"
          }
        ]
      }
    ]
  },

  // ==================== LEVEL 5: C2 / NATIVE CORE (10k - 12k) ====================
  {
    id: "lvl-5",
    code: "Level 5",
    cefr: "C2",
    range: "10,000 – 12,000",
    title: "母語成人核心與深度報導",
    subtitle: "Educated Native Core & Global Discourse",
    description: "突破 10,000–12,000 字母語成人門檻：無痛直讀《經濟學人》、《紐約客》與《金融時報》的核心語塊。",
    chapters: [
      {
        id: "ch-5-1",
        code: "5.1",
        title: "母語級高階動詞與搭配",
        subtitle: "C2 Power Verbs & Idiomatic Expressions",
        description: "掌握英美權威刊物最常出現、極具畫面感與表現力的高階動詞與形容詞。",
        words: [
          {
            id: "w_equivocate", word: "equivocate", ipa: "/ɪˈkwɪv.ə.keɪt/", pos: "v.", band: "11k · C2",
            zh: "含糊其詞；打太極；模稜兩可地推託",
            en: "To use ambiguous language deliberately to conceal the truth or avoid committing to a clear stance.",
            collocations: [
              { phrase: "equivocate on / over an issue", zh: "在某議題上打太極" },
              { phrase: "refuse to equivocate", zh: "拒絕含糊其詞" },
              { phrase: "without equivocation", zh: "毫不諱言地；明確地" }
            ],
            examples: [
              { en: "When journalists pressed him on the layoffs, the spokesperson began to <b>equivocate</b>.", zh: "當記者追問裁員一事時，發言人開始含糊其詞打太極。" },
              { en: "This is a moment that demands moral clarity—leaders cannot afford to <b>equivocate</b>.", zh: "此刻需要明確的道德立場——領導者不能再模稜兩可。" }
            ],
            cloze: {
              sentence: "Instead of giving a straight yes or no, the minister continued to _____ over the tax hike.",
              answer: "equivocate",
              zh: "部長沒有給出明確的是或否，而是繼續在加稅議題上含糊其詞打太極。",
              hint: "搭配詞：_____ over（在某事上打太極）"
            },
            nuance: "比 be vague 更精準：equivocate 強調「故意」說得模稜兩可，好讓自己進退有據、推卸責任。"
          },
          {
            id: "w_galvanize", word: "galvanize", ipa: "/ˈɡæl.və.naɪz/", pos: "v.", band: "10k · C2",
            zh: "激勵；促使（某人／群體）立刻採取行動；震撼喚醒",
            en: "To shock or excite someone into taking sudden, decisive action.",
            collocations: [
              { phrase: "galvanize someone into action", zh: "激勵某人立刻行動" },
              { phrase: "galvanize public support", zh: "凝聚／激發公眾支持" },
              { phrase: "a galvanizing force / speech", zh: "極具號召力的力量／演說" }
            ],
            examples: [
              { en: "The documentary <b>galvanized a generation of young voters into action</b> on climate policy.", zh: "這部紀錄片激勵了一整代年輕選民，促使他們為氣候政策採取行動。" },
              { en: "A rival's surprise breakthrough served as a <b>galvanizing force</b> for the complacent lab.", zh: "競爭對手出人意料的突破，成為喚醒這間安逸實驗室的催化力量。" }
            ],
            cloze: {
              sentence: "The grassroots crisis _____ the entire neighborhood into organizing an emergency relief fund.",
              answer: "galvanized",
              zh: "這場基層危機瞬間激勵整個社區動員起來，組織緊急救助基金。",
              hint: "搭配詞：_____ sb into doing sth（過去式）"
            },
            nuance: "比 motivate 更有電流衝擊般的力道，指某事件或演說「瞬間點燃行動力」。"
          },
          {
            id: "w_ostensible", word: "ostensible", ipa: "/ɒˈsten.sə.bəl/", pos: "adj.", band: "11k · C2",
            zh: "表面的；名義上的（暗示背後另有真正原因）",
            en: "Stated or appearing to be true, but not necessarily so; used to contrast surface motives with hidden ones.",
            collocations: [
              { phrase: "the ostensible reason / purpose", zh: "表面上的理由／目的" },
              { phrase: "ostensibly designed to", zh: "表面上是為了……（副詞超常用）" },
              { phrase: "ostensible aim", zh: "名義上的目標" }
            ],
            examples: [
              { en: "The <b>ostensible purpose</b> of the summit was trade cooperation, though security concerns dominated the talks.", zh: "峰會表面上的目的是貿易合作，但安全議題實際上主導了整場會談。" },
              { en: "The app was <b>ostensibly</b> built for wellness tracking, yet it quietly harvested location data.", zh: "這款 App 表面上是為了健康追蹤而打造，實則暗中蒐集定位資料。" }
            ],
            cloze: {
              sentence: "The new regulation is _____ aimed at consumer safety, but critics suspect it protects incumbents.",
              answer: "ostensibly",
              zh: "這項新法規表面上是為了消費者安全，但批評者懷疑它實為保護既有業者。",
              hint: "副詞形式：_____ aimed at（表面上是為了……）"
            },
            nuance: "副詞 ostensibly 在英文深度報導中出現頻率極高，一句話就能優雅點出「表裡不一」。"
          },
          {
            id: "w_buttress", word: "buttress", ipa: "/ˈbʌt.rəs/", pos: "v. / n.", band: "11k · C2",
            zh: "加強；支撐（論點、體制或信心）；扶壁",
            en: "To increase the strength of or give strong support to an argument, system, or claim.",
            collocations: [
              { phrase: "buttress an argument / claim", zh: "強化論點／主張" },
              { phrase: "buttress one's position", zh: "鞏固立場／地位" },
              { phrase: "buttressed by data", zh: "有數據強力支撐的" }
            ],
            examples: [
              { en: "She cited three longitudinal studies to <b>buttress her argument</b> against standardized testing.", zh: "她引用了三項長期追蹤研究，以強化她反對標準化測驗的論點。" },
              { en: "The central bank's reserves helped <b>buttress investor confidence</b> during the sell-off.", zh: "央行的外匯存底在拋售潮期間協助穩固了投資人信心。" }
            ],
            cloze: {
              sentence: "The defense attorney introduced forensic logs to _____ her client's alibi.",
              answer: "buttress",
              zh: "辯護律師提出鑑識紀錄，以強力支撐當事人的不在場證明。",
              hint: "搭配詞：_____ an alibi / argument（支撐、強化）"
            },
            nuance: "原指哥德式教堂外牆的「飛扶壁」，轉作動詞用來替代平凡的 support，讓寫作充滿建築般的穩固感。"
          },
          {
            id: "w_circumvent", word: "circumvent", ipa: "/ˌsɜː.kəmˈvent/", pos: "v.", band: "10k · C2",
            zh: "規避；巧妙繞過（法規、限制或障礙）",
            en: "To find a clever or deceptive way around an obstacle, rule, or restriction.",
            collocations: [
              { phrase: "circumvent regulations / sanctions", zh: "規避法規／制裁" },
              { phrase: "circumvent the system", zh: "鑽系統漏洞" },
              { phrase: "circumvent an obstacle", zh: "繞過障礙" }
            ],
            examples: [
              { en: "Shell companies are frequently used to <b>circumvent international sanctions</b>.", zh: "空殼公司經常被用來規避國際制裁。" },
              { en: "Users quickly discovered a workaround to <b>circumvent the paywall</b>.", zh: "使用者很快便找到繞過付費牆的方法。" }
            ],
            cloze: {
              sentence: "The platform updated its verification rules to stop bots from _____ the rate limits.",
              answer: "circumventing",
              zh: "平台更新了驗證規則，以防止機器人繞過速率限制。",
              hint: "搭配詞：stop ... from _____（注意動名詞 -ing）"
            },
            nuance: "比 avoid 更具「針對規則或障礙刻意繞道、鑽空子」的精準語感。"
          },
          {
            id: "w_recalcitrant", word: "recalcitrant", ipa: "/rɪˈkæl.sɪ.trənt/", pos: "adj.", band: "12k · C2",
            zh: "桀驁不馴的；頑抗不配合的；難以駕馭的",
            en: "Having an obstinately uncooperative attitude toward authority, discipline, or reform.",
            collocations: [
              { phrase: "a recalcitrant minority / member", zh: "頑抗不配合的少數派／成員" },
              { phrase: "recalcitrant attitude", zh: "抗拒配合的態度" },
              { phrase: "bring recalcitrant factions into line", zh: "讓不服從的派系就範" }
            ],
            examples: [
              { en: "The treaty stalled because of a handful of <b>recalcitrant states</b> refusing to sign.", zh: "由於少數幾個頑抗國家拒絕簽署，這項條約陷入停滯。" },
              { en: "Even the most patient mediator struggled to reason with the <b>recalcitrant committee member</b>.", zh: "就連最有耐心的調解員也很難與這位拒不配合的委員講道理。" }
            ],
            cloze: {
              sentence: "Management struggled to implement the new safety protocol among a few _____ contractors.",
              answer: "recalcitrant",
              zh: "管理層很難在少數頑抗不願配合的承包商之間落實新的安全規範。",
              hint: "詞義：頑固不配合的、桀驁不馴的"
            },
            nuance: "字源來自拉丁文「像倔強的馬向後踢腳」，比 stubborn 更強調「面對權威或新規範時的抗拒」。"
          },
          {
            id: "w_precipitate", word: "precipitate", ipa: "/prɪˈsɪp.ɪ.teɪt/", pos: "v. / adj.", band: "11k · C2",
            zh: "v. 突然引發；倉促促成（危機）／ adj. 魯莽急躁的",
            en: "To cause an undesirable event or crisis to happen suddenly, unexpectedly, or sooner than expected.",
            collocations: [
              { phrase: "precipitate a crisis", zh: "引發危機" },
              { phrase: "precipitate the collapse of", zh: "加速／促成……的崩潰" },
              { phrase: "a precipitate decision", zh: "倉促魯莽的決定（adj. 讀 /-tət/）" }
            ],
            examples: [
              { en: "The sudden bank run <b>precipitated a broader financial crisis</b> across the region.", zh: "這場突如其來的銀行擠兌，瞬間引發了整個區域更廣泛的金融危機。" },
              { en: "Her resignation <b>precipitated a fierce power struggle</b> inside the boardroom.", zh: "她的辭職在董事會內部觸發了一場激烈的權力鬥爭。" }
            ],
            cloze: {
              sentence: "A single leaked memo was enough to _____ a full-blown diplomatic crisis.",
              answer: "precipitate",
              zh: "僅僅一份外洩的備忘錄，就足以突然引發一場全面性的外交危機。",
              hint: "搭配詞：_____ a crisis（突然引發危機）"
            },
            nuance: "動詞讀 /-teɪt/，常接負面結果（crisis, war, collapse）；形容詞讀 /-tət/，表「草率急躁的」。"
          },
          {
            id: "w_disparate", word: "disparate", ipa: "/ˈdɪs.pər.ət/", pos: "adj.", band: "11k · C2",
            zh: "迥然不同的；截然相異、難以相提並論的",
            en: "Essentially different in kind; not allowing easy comparison or blending.",
            collocations: [
              { phrase: "disparate elements / groups", zh: "迥然不同的元素／群體" },
              { phrase: "unite disparate factions", zh: "團結各異的派系" },
              { phrase: "draw together disparate threads", zh: "將毫無關聯的線索串聯起來" }
            ],
            examples: [
              { en: "The anthology weaves together <b>disparate voices</b> from twelve countries into a coherent narrative.", zh: "這本文集將來自十二個國家的迥異聲音，編織成一段連貫的敘事。" },
              { en: "Data engineers spent months reconciling <b>disparate legacy databases</b> after the acquisition.", zh: "併購後，資料工程師花了數月整合彼此截然不同的舊有資料庫。" }
            ],
            cloze: {
              sentence: "The documentary masterfully connects seemingly _____ historical events into one compelling thesis.",
              answer: "disparate",
              zh: "這部紀錄片巧妙地將看似迥然不同的歷史事件串聯成一個具說服力的論點。",
              hint: "搭配詞：seemingly _____（看似毫無關聯、截然不同的）"
            },
            nuance: "不要與 desperate（絕望的）混淆；名詞是 disparity（懸殊差距，如 income disparity）。"
          }
        ]
      },
      {
        id: "ch-5-2",
        code: "5.2",
        title: "財經、政策與深度報導",
        subtitle: "Economics, Policy & Global Discourse",
        description: "無痛直讀國際財經評論與智庫報告的高頻高階名詞與形容詞。",
        words: [
          {
            id: "w_entrenched", word: "entrenched", ipa: "/ɪnˈtrentʃt/", pos: "adj.", band: "10k · C2",
            zh: "根深蒂固的；難以撼動的（觀念、利益或體制）",
            en: "Firmly established and difficult or unlikely to change; deeply ingrained.",
            collocations: [
              { phrase: "deeply entrenched", zh: "根深蒂固的" },
              { phrase: "entrenched interests", zh: "既得利益集團" },
              { phrase: "entrenched habits / attitudes", zh: "積重難返的習慣／態度" }
            ],
            examples: [
              { en: "Ambitious healthcare reforms frequently collide with <b>entrenched corporate interests</b>.", zh: "雄心勃勃的醫療改革經常與根深蒂固的企業既得利益正面衝突。" },
              { en: "Decades of underinvestment have left regional inequalities <b>deeply entrenched</b>.", zh: "數十年來的投資不足，使得區域不平等變得根深蒂固。" }
            ],
            cloze: {
              sentence: "Overcoming _____ bureaucratic habits requires more than a single executive memo.",
              answer: "entrenched",
              zh: "要克服根深蒂固的官僚習氣，光靠一份高層備忘錄遠遠不夠。",
              hint: "搭配詞：_____ habits / interests（根深蒂固的）"
            },
            nuance: "原指軍隊「挖好戰壕固守陣地」，形容體制或既得利益「很難拔除」時極為傳神。"
          },
          {
            id: "w_bellwether", word: "bellwether", ipa: "/ˈbel.weð.ər/", pos: "n.", band: "12k · C2",
            zh: "風向球；領頭指標（預示大局走勢的人事物）",
            en: "An indicator or predictor of future trends, especially in markets, politics, or culture.",
            collocations: [
              { phrase: "a bellwether stock / company", zh: "指標股／風向球企業" },
              { phrase: "serve as a bellwether for", zh: "作為……的風向球" },
              { phrase: "a bellwether district", zh: "選情風向球選區" }
            ],
            examples: [
              { en: "Analysts view semiconductor bookings as a <b>bellwether for</b> global manufacturing demand.", zh: "分析師將半導體訂單視為全球製造業需求的風向球。" },
              { en: "That suburban county has <b>served as a political bellwether</b> in every election since 1996.", zh: "自 1996 年以來，這個郊區郡在每次選舉中都是政壇風向球。" }
            ],
            cloze: {
              sentence: "Wall Street watches the logistics giant closely as a _____ for the broader economy.",
              answer: "bellwether",
              zh: "華爾街密切關注這家物流巨頭，視其為整體經濟的風向球。",
              hint: "搭配詞：a _____ for the economy（經濟風向球）"
            },
            nuance: "注意拼法不是 weather，而是 wether（領頭的閹公羊，古時脖子上掛著鈴鐺 bell）。"
          },
          {
            id: "w_watershed", word: "watershed", ipa: "/ˈwɔː.tə.ʃed/", pos: "n. / adj.", band: "11k · C2",
            zh: "分水嶺；歷史性轉折點",
            en: "An event or period marking a decisive turning point in a course of action or state of affairs.",
            collocations: [
              { phrase: "a watershed moment", zh: "分水嶺時刻；歷史轉折點" },
              { phrase: "mark a watershed in", zh: "標誌著……的重大轉折" },
              { phrase: "a watershed ruling / election", zh: "具里程碑意義的裁決／選舉" }
            ],
            examples: [
              { en: "The release of the transformer architecture <b>marked a watershed moment</b> in artificial intelligence.", zh: "Transformer 架構的發表，標誌著人工智慧領域的分水嶺時刻。" },
              { en: "Historians regard the 2008 financial collapse as a <b>watershed</b> in modern monetary policy.", zh: "歷史學家將 2008 年金融崩盤視為現代貨幣政策的轉折點。" }
            ],
            cloze: {
              sentence: "Many observers describe the court's copyright verdict as a _____ moment for creative industries.",
              answer: "watershed",
              zh: "許多觀察家將法院的著作權判決形容為創意產業的分水嶺時刻。",
              hint: "搭配詞：a _____ moment（分水嶺時刻）"
            },
            nuance: "比 turning point 更具宏大歷史重量感，a watershed moment 是母語媒體最愛用的黃金搭配。"
          },
          {
            id: "w_conundrum", word: "conundrum", ipa: "/kəˈnʌn.drəm/", pos: "n.", band: "11k · C2",
            zh: "棘手難題；兩難困境",
            en: "A confusing and difficult problem or question with no obvious or easy answer.",
            collocations: [
              { phrase: "pose a conundrum", zh: "構成一道棘手難題" },
              { phrase: "a policy / ethical conundrum", zh: "政策／倫理難題" },
              { phrase: "solve / untangle a conundrum", zh: "解開難題" }
            ],
            examples: [
              { en: "Aging populations <b>pose a fiscal conundrum</b> for governments trying to fund pensions without raising taxes.", zh: "人口老化為各國政府帶來棘手的財政難題：如何在不加稅的情況下支撐退休金。" },
              { en: "Balancing open scientific research with national security remains an enduring <b>conundrum</b>.", zh: "在開放科學研究與國家安全之間取得平衡，始終是一道棘手難題。" }
            ],
            cloze: {
              sentence: "Rising energy costs alongside strict carbon targets pose a major _____ for European manufacturers.",
              answer: "conundrum",
              zh: "能源成本攀升加上嚴格碳排目標，對歐洲製造商構成了一道重大難題。",
              hint: "搭配詞：pose a _____（構成一道難題）"
            },
            nuance: "比 problem 高級、比 dilemma 涵蓋更廣（dilemma 專指二選一，conundrum 可指任何複雜難解的困境）。"
          },
          {
            id: "w_proliferate", word: "proliferate", ipa: "/prəˈlɪf.ər.eɪt/", pos: "v.", band: "10k · C2",
            zh: "激增；迅速蔓延擴散",
            en: "To increase rapidly in numbers; to multiply and spread quickly.",
            collocations: [
              { phrase: "proliferate rapidly", zh: "迅速激增蔓延" },
              { phrase: "the proliferation of", zh: "……的氾濫／擴散（名詞極常用）" },
              { phrase: "nuclear proliferation", zh: "核武擴散" }
            ],
            examples: [
              { en: "Subscription-based micro-services have <b>proliferated</b> over the past decade, leaving consumers fatigued.", zh: "過去十年間，訂閱制微服務迅速激增，令消費者感到疲乏。" },
              { en: "Lawmakers are struggling to keep pace with the <b>proliferation of</b> hyper-realistic deepfakes.", zh: "立法者正努力跟上超逼真深偽影像氾濫的速度。" }
            ],
            cloze: {
              sentence: "In the absence of clear oversight, unregulated lending apps began to _____ across the market.",
              answer: "proliferate",
              zh: "在缺乏明確監管的情況下，未受規範的借貸 App 開始在市場上迅速蔓延激增。",
              hint: "詞義：迅速激增、四處蔓延"
            },
            nuance: "不及物動詞！不能說 proliferate something，要說 something proliferates 或 the proliferation of something。"
          },
          {
            id: "w_panacea", word: "panacea", ipa: "/ˌpæn.əˈsiː.ə/", pos: "n.", band: "12k · C2",
            zh: "萬靈丹；包治百病的靈藥（常作否定用法）",
            en: "A solution or remedy for all difficulties or diseases — almost always used to say something is NOT one.",
            collocations: [
              { phrase: "no panacea for", zh: "絕非解決……的萬靈丹" },
              { phrase: "not a panacea", zh: "不是萬靈丹" },
              { phrase: "treat X as a panacea", zh: "把 X 當成萬靈丹" }
            ],
            examples: [
              { en: "Remote work offers clear flexibility, but it is <b>no panacea for</b> poor management.", zh: "遠距工作提供了明顯彈性，但絕非解決糟糕管理的萬靈丹。" },
              { en: "Economists cautioned against <b>treating deregulation as a panacea</b> for sluggish growth.", zh: "經濟學家警告，不要把鬆綁法規當成治癒成長疲軟的萬靈丹。" }
            ],
            cloze: {
              sentence: "While artificial intelligence can boost productivity, it is no _____ for broken workflows.",
              answer: "panacea",
              zh: "雖然人工智慧能提升生產力，但它絕非解決混亂工作流程的萬靈丹。",
              hint: "固定搭配：no _____ for（絕非……的萬靈丹）"
            },
            nuance: "母語者 90% 的情況都用否定句：X is not a panacea / X is no panacea for Y。"
          },
          {
            id: "w_ramification", word: "ramification", ipa: "/ˌræm.ɪ.fɪˈkeɪ.ʃən/", pos: "n. (usually pl.)", band: "11k · C2",
            zh: "（複雜且深遠的）後果；連帶影響",
            en: "A complex or unwelcome consequence of an action or event, often unfolding over time.",
            collocations: [
              { phrase: "far-reaching ramifications", zh: "影響深遠的後果" },
              { phrase: "legal / political ramifications", zh: "法律／政治層面的連帶影響" },
              { phrase: "grasp the full ramifications of", zh: "理解……的全部深遠後果" }
            ],
            examples: [
              { en: "Few policymakers initially grasped the <b>far-reaching ramifications</b> of algorithmic news feeds.", zh: "最初很少有決策者意識到演算法推播新聞所帶來的深遠後果。" },
              { en: "Before signing the exclusivity clause, consult counsel about its <b>legal ramifications</b>.", zh: "簽署排他條款前，務必向律師諮詢其法律連帶影響。" }
            ],
            cloze: {
              sentence: "The merger could have far-reaching _____ for competition across the entire telecom sector.",
              answer: "ramifications",
              zh: "這起併購案可能對整個電信產業的競爭帶來影響深遠的連帶後果。",
              hint: "搭配詞：far-reaching _____（影響深遠的後果，用複數）"
            },
            nuance: "原意指「樹枝分叉」，幾乎總用複數 ramifications，強調「一件事引發多條意想不到的連鎖分支後果」。"
          },
          {
            id: "w_tacit", word: "tacit", ipa: "/ˈtæs.ɪt/", pos: "adj.", band: "11k · C2",
            zh: "默許的；心照不宣的；未明說卻彼此理解的",
            en: "Understood or implied without being stated openly.",
            collocations: [
              { phrase: "tacit approval / consent", zh: "默許／暗中同意" },
              { phrase: "a tacit agreement / understanding", zh: "默契；心照不宣的協議" },
              { phrase: "tacit knowledge", zh: "內隱知識（只可意會難言傳的經驗）" }
            ],
            examples: [
              { en: "By failing to object, the board effectively gave its <b>tacit approval</b> to the risky expansion.", zh: "董事會沒有提出反對，實際上等於默許了這項高風險擴張。" },
              { en: "Master craftspeople rely heavily on <b>tacit knowledge</b> that cannot easily be written into a manual.", zh: "頂尖工匠高度依賴難以寫進手冊的內隱知識。" }
            ],
            cloze: {
              sentence: "There was a _____ understanding among the editors that certain sensitive topics were off-limits.",
              answer: "tacit",
              zh: "編輯之間存在一種心照不宣的默契：某些敏感話題是不可觸碰的禁區。",
              hint: "搭配詞：a _____ understanding（心照不宣的默契）"
            },
            nuance: "與 explicit（明確說出的）直接相對。tacit approval 與 tacit knowledge 都是超高頻母語語塊。"
          }
        ]
      }
    ]
  },

  // ==================== LEVEL 6: NATIVE+ / LITERARY (12k - 15k+) ====================
  {
    id: "lvl-6",
    code: "Level 6",
    cefr: "Native+",
    range: "12,000 – 15,000+",
    title: "母語進階與文學修辭",
    subtitle: "Literary Elegance, Irony & Erudition",
    description: "邁向 12,000～15,000+ 字的母語頂尖境界：掌握精煉、犀利、充滿文采與言外之意的進階詞彙。",
    chapters: [
      {
        id: "ch-6-1",
        code: "6.1",
        title: "精煉修辭與微妙質感",
        subtitle: "Concision, Vitality & Emergence",
        description: "描繪敷衍過場、惜字如金、抽乾精力與尚未成形的高級形容詞與動詞。",
        words: [
          {
            id: "w_perfunctory", word: "perfunctory", ipa: "/pəˈfʌŋk.tər.i/", pos: "adj.", band: "13k · Native+",
            zh: "敷衍了事的；例行公事般草率應付的",
            en: "Carried out with minimum effort or reflection; done merely as a routine duty.",
            collocations: [
              { phrase: "a perfunctory glance / nod", zh: "敷衍的一瞥／點頭" },
              { phrase: "a perfunctory apology", zh: "毫無誠意的敷衍道歉" },
              { phrase: "in a perfunctory manner", zh: "草草敷衍地" }
            ],
            examples: [
              { en: "The inspector gave the warehouse only a <b>perfunctory glance</b> before signing off on the report.", zh: "稽查員只草草掃了一眼倉庫，就在報告上簽字放行。" },
              { en: "Customers were infuriated by the airline's <b>perfunctory apology</b> after a twelve-hour delay.", zh: "延誤十二小時後，航空公司那份例行公事般的敷衍道歉徹底激怒了旅客。" }
            ],
            cloze: {
              sentence: "He offered only a _____ nod across the lobby, making it clear he had no wish to chat.",
              answer: "perfunctory",
              zh: "他隔著大廳只敷衍地點了個頭，明顯表示無意閒聊。",
              hint: "搭配詞：a _____ nod（敷衍了事地點頭）"
            },
            nuance: "形容「有做這件事，但完全沒用心、只是走個過場」時，沒有比 perfunctory 更傳神的詞。"
          },
          {
            id: "w_laconic", word: "laconic", ipa: "/ləˈkɒn.ɪk/", pos: "adj.", band: "14k · Native+",
            zh: "言簡意賅的；惜字如金、酷到極致的簡潔",
            en: "Using very few words; concise to the point of seeming mysterious, dry, or curt.",
            collocations: [
              { phrase: "a laconic reply / remark", zh: "極為簡短精煉的回應" },
              { phrase: "laconic wit / humor", zh: "冷面簡潔的機智幽默" },
              { phrase: "in his characteristically laconic style", zh: "以他一貫惜字如金的風格" }
            ],
            examples: [
              { en: "Asked whether the mission had been dangerous, the astronaut gave a <b>laconic reply</b>: 'Manageable.'", zh: "被問及任務是否危險時，這位太空人惜字如金地答道：「還算可控。」" },
              { en: "Hemingway's <b>laconic prose</b> strips away ornament so every remaining word carries weight.", zh: "海明威言簡意賅的文風剝去多餘修飾，讓留下的每個字都充滿份量。" }
            ],
            cloze: {
              sentence: "Known for his _____ wit, the director answered a ten-minute question with three dry words.",
              answer: "laconic",
              zh: "這位導演以冷面簡潔的機智聞名，只用三個乾脆的字就回答了長達十分鐘的提問。",
              hint: "搭配詞：_____ wit（言簡意賅的機智）"
            },
            nuance: "源自古希臘斯巴達（Laconia）人極度精簡的說話風格。"
          },
          {
            id: "w_enervate", word: "enervate", ipa: "/ˈen.ə.veɪt/", pos: "v.", band: "13k · Native+",
            zh: "使衰弱；消耗（體力、精神或意志）",
            en: "To cause someone to feel drained of energy, vitality, or mental strength.",
            collocations: [
              { phrase: "enervating heat / humidity", zh: "讓人渾身無力的酷暑／濕熱" },
              { phrase: "emotionally enervating", zh: "消耗心神的" },
              { phrase: "enervate one's resolve", zh: "消磨某人的決心" }
            ],
            examples: [
              { en: "Months of endless bureaucracy gradually <b>enervated</b> even the most passionate reformers.", zh: "數月無止盡的官僚程序，逐漸消磨了連最熱血改革者的精力。" },
              { en: "We stepped off the train into the <b>enervating humidity</b> of an August afternoon.", zh: "我們走下火車，迎面撲來的是八月午後令人渾身無力的悶熱濕氣。" }
            ],
            cloze: {
              sentence: "The relentless stress of the lawsuit began to _____ his focus and creativity.",
              answer: "enervate",
              zh: "訴訟帶來的無止盡壓力，開始消磨他的專注力與創造力。",
              hint: "高頻陷阱字！不是補充能量，而是「消耗精力、使衰弱」"
            },
            nuance: "母語者自己都常搞錯的經典詞！字首 e-（抽離）+ nerv（筋力）＝「抽乾力氣」，和 energize 完全相反。"
          },
          {
            id: "w_inchoate", word: "inchoate", ipa: "/ɪnˈkəʊ.eɪt/", pos: "adj.", band: "15k · Native+",
            zh: "尚未成形的；初級萌芽、還模糊不清的",
            en: "Just begun and so not fully formed or developed; rudimentary and still taking shape.",
            collocations: [
              { phrase: "an inchoate idea / plan", zh: "尚未成形的想法／計畫" },
              { phrase: "inchoate feelings / anger", zh: "模糊難言的情緒／怒火" },
              { phrase: "still in an inchoate state", zh: "仍處於雛形階段" }
            ],
            examples: [
              { en: "The startup began as an <b>inchoate sketch</b> on a coffee-stained napkin.", zh: "這間新創最初只是沾滿咖啡漬的餐巾紙上一幅尚未成形的草圖。" },
              { en: "She gave eloquent voice to the <b>inchoate frustrations</b> felt by millions of young workers.", zh: "她用極富感染力的語言，說出了數百萬年輕勞工心中原本模糊難言的挫敗感。" }
            ],
            cloze: {
              sentence: "At that early stage, the AI safety framework was still an _____ set of draft principles.",
              answer: "inchoate",
              zh: "在那個早期階段，這套 AI 安全框架仍只是一組尚未成形的草案原則。",
              hint: "詞義：尚未成形、處於萌芽雛形的"
            },
            nuance: "常被誤以為是「混亂的（chaotic）」，其實指「剛萌芽、還沒完全塑形」，並非無序混亂。"
          }
        ]
      },
      {
        id: "ch-6-2",
        code: "6.2",
        title: "犀利評論、洞察與反諷",
        subtitle: "Critique, Insight & Polemics",
        description: "掌握英美書評、社論與經典文學中最具鋒芒的批評與洞察詞彙。",
        words: [
          {
            id: "w_obsequious", word: "obsequious", ipa: "/əbˈsiː.kwi.əs/", pos: "adj.", band: "13k · Native+",
            zh: "諂媚奉承的；卑躬屈膝、過度討好的",
            en: "Obedient or attentive to an excessive or servile degree, usually to curry favor.",
            collocations: [
              { phrase: "obsequious flattery", zh: "阿諛奉承" },
              { phrase: "an obsequious manner / tone", zh: "卑躬屈膝的態度／語氣" },
              { phrase: "obsequious sycophant", zh: "奴顏婢膝的馬屁精" }
            ],
            examples: [
              { en: "The CEO surrounded himself with <b>obsequious advisors</b> who never dared to challenge his assumptions.", zh: "這位執行長身邊圍滿了阿諛奉承的顧問，從來沒人敢質疑他的假設。" },
              { en: "She found the waiter's <b>obsequious manner</b> uncomfortable rather than welcoming.", zh: "她覺得服務生過度卑微討好的態度令人渾身不自在，而非賓至如歸。" }
            ],
            cloze: {
              sentence: "Instead of honest feedback, the tyrant received nothing but _____ praise from his inner circle.",
              answer: "obsequious",
              zh: "這位暴君從核心圈得到的不是誠實建言，而全是阿諛奉承的讚美。",
              hint: "詞義：阿諛奉承、卑躬屈膝的"
            },
            nuance: "強烈貶義！與 deferential（有格調的敬重）形成鮮明對比。"
          },
          {
            id: "w_perspicacious", word: "perspicacious", ipa: "/ˌpɜː.spɪˈkeɪ.ʃəs/", pos: "adj.", band: "14k · Native+",
            zh: "有洞察力的；目光如炬、敏銳看透本質的",
            en: "Having a ready insight into and keen understanding of complex things.",
            collocations: [
              { phrase: "a perspicacious observer / critic", zh: "目光如炬的觀察家／評論者" },
              { phrase: "perspicacious remarks", zh: "一針見血的見解" },
              { phrase: "remarkable perspicacity", zh: "非凡的洞察力（名詞）" }
            ],
            examples: [
              { en: "As a <b>perspicacious observer</b> of human nature, Jane Austen exposed vanity with a single sentence.", zh: "身為洞察人性的敏銳觀察家，珍・奧斯汀寥寥一句就能揭穿虛榮。" },
              { en: "Only a few <b>perspicacious investors</b> spotted the housing bubble two years before it burst.", zh: "只有極少數目光如炬的投資人，在房市泡沫破裂前兩年就察覺端倪。" }
            ],
            cloze: {
              sentence: "Her _____ essay anticipated the social fallout of smartphones a decade before they existed.",
              answer: "perspicacious",
              zh: "她那篇極具洞察力的文章，在智慧型手機問世前十年就預見了其社會衝擊。",
              hint: "詞義：極具洞察力的、敏銳的"
            },
            nuance: "區分雙胞胎字：perspicacious 形容「人或見解有洞察力」，perspicuous 形容「文章表達清晰易懂」。"
          },
          {
            id: "w_apocryphal", word: "apocryphal", ipa: "/əˈpɒk.rɪ.fəl/", pos: "adj.", band: "14k · Native+",
            zh: "真偽難辨的；廣為流傳但多半是杜撰的",
            en: "Of doubtful authenticity, although widely circulated as being true.",
            collocations: [
              { phrase: "an apocryphal story / anecdote", zh: "真偽難辨的傳聞／軼事" },
              { phrase: "widely considered apocryphal", zh: "普遍被認為是杜撰的" },
              { phrase: "almost certainly apocryphal", zh: "幾乎肯定是後人附會的" }
            ],
            examples: [
              { en: "The tale of Newton getting hit on the head by an apple is <b>almost certainly apocryphal</b>.", zh: "牛頓被蘋果砸到頭的故事，幾乎肯定是後人杜撰附會的。" },
              { en: "Whether true or <b>apocryphal</b>, the anecdote perfectly captures the founder's obsession with detail.", zh: "無論真假，這則軼事都完美捕捉了創辦人對細節的執著。" }
            ],
            cloze: {
              sentence: "Historians note that Marie Antoinette's 'Let them eat cake' quote is almost certainly _____.",
              answer: "apocryphal",
              zh: "歷史學家指出，瑪麗・安東尼那句「何不食蛋糕」的名言幾乎肯定是後人杜撰的。",
              hint: "搭配詞：almost certainly _____（幾乎肯定是杜撰流傳的）"
            },
            nuance: "形容「大家都在講、聽起來很精彩，但查無實據的著名軼事」時，apocryphal 是最道地的高階用字。"
          },
          {
            id: "w_invective", word: "invective", ipa: "/ɪnˈvek.tɪv/", pos: "n.", band: "14k · Native+",
            zh: "惡毒謾罵；激烈的痛斥言辭",
            en: "Insulting, abusive, or highly critical language.",
            collocations: [
              { phrase: "a stream / torrent of invective", zh: "連珠砲般的惡毒謾罵" },
              { phrase: "hurl invective at", zh: "對……破口大罵" },
              { phrase: "personal invective", zh: "人身攻擊式的謾罵" }
            ],
            examples: [
              { en: "What started as a policy debate quickly descended into a <b>torrent of personal invective</b>.", zh: "原本的政策辯論很快就淪為排山倒海的人身攻擊與謾罵。" },
              { en: "The columnist resisted the urge to <b>hurl invective</b>, opting instead for cold, devastating irony.", zh: "這位專欄作家克制住破口大罵的衝動，改用冷峻而致命的反諷。" }
            ],
            cloze: {
              sentence: "The comment section degenerated into bitter _____ rather than constructive disagreement.",
              answer: "invective",
              zh: "留言區淪為尖銳惡毒的謾罵，而非具建設性的意見交鋒。",
              hint: "搭配詞：bitter _____（尖銳惡毒的謾罵）"
            },
            nuance: "不可數名詞！常出現在政治評論、書評與文學批評中，搭配 hurl / unleash / torrent of invective。"
          }
        ]
      }
    ]
  }
];
