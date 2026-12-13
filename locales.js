"use strict";

window.APP_LOCALES = {
  zh: {
    htmlLang: "zh-Hant",
    pageTitle: "做好領導｜LeadWell — 情境領導力互動羅盤",
    appTitle: "🧭 做好領導｜LeadWell",
    appSubtitle: "結合經典權變與情境領導診斷、動機理論橋樑與認知偏誤防呆的互動決策工具",

    entryBadge: "第一步：選擇你的管理切入點",
    entryTitle: "你今日想從邊個角度優化團隊表現？",
    entrySubtitle: "兩種管理透鏡各有側重，完成後可隨時切換體驗兩套互動模擬器：",
    routeFAria: "進入路線 A：Fiedler 權變模型環境適配模擬器",
    routeFTag: "路線 A｜環境適配與優化（Fiedler 權變模型）",
    routeFTitle: "發揮我嘅核心管理取向，透過微調團隊環境提升效能",
    routeFDesc: "適合接手新團隊、梳理分工與職權，或者想模擬「改善關係／清晰度」如何令績效大幅躍升。",
    routeSAria: "進入路線 B：Hersey-Blanchard SLT / SLII 動態教練模擬器",
    routeSTag: "路線 B｜動態教練與賦能（Hersey-Blanchard SLT / SLII）",
    routeSTitle: "因應下屬嘅能力與信心狀態，靈活切換帶教與授權方式",
    routeSDesc: "適合一對一教練（Coaching）、指派具體任務，並配對「掃障礙」或「願景激勵」行動清單。",

    fqBadge: "路線 A｜Fiedler 領導風格與情境定位",
    fqTitle1: "1. 探索你嘅核心領導取向（LPC 簡化評估）",
    fqSub1: "請回想一位你過往共事過、合作上最需要磨合的同事，憑直覺喺以下 5 項指標打分（1 至 8 分）：",
    lpcExplainTitle: "💡 LPC 計分邏輯 ＋ 認知偏誤防呆（System 2 慢思考）",
    lpcExplainBody: "你對「最難共事同事」嘅評價越包容（總分越高），反映你喺逆境下仍看重人際和諧，屬於「關係導向型」；評價越嚴格（總分越低），代表你優先關注工作成敗，屬於「任務導向型」。作答時請啟動慢思考，回顧整體長期合作表現，避免只受單一近期衝突影響。",
    demoBtn: "⚡ 課堂示範：一鍵填入示範數據（任務導向 × 情境 V）",
    lpcError: "請先完成全部 5 題 LPC 評估（紅色框線為未作答題目），系統先可以準確為你定位。",
    fqTitle2: "2. 評估你目前面對嘅團隊情境",
    fqSub2: "預設以經典「情境 V（磨合中／結構高／職權強）」作起點，你可按真實情況調整，稍後亦可喺圖表上自由撥動模擬：",
    qRelLabel: "指標一：領導者－成員關係（團隊對你嘅信任與支持度）",
    qRelGood: "好（互信良好、氣氛融洽）",
    qRelPoor: "待改善（仍在磨合、信任度一般）",
    qStrLabel: "指標二：任務結構（工作目標、步驟與標準清晰度）",
    qStrHigh: "高（目標明確、流程清晰）",
    qStrLow: "低（探索階段、變數較多）",
    qPowLabel: "指標三：職位權力（你喺賞罰、資源分配與決策上嘅影響力）",
    qPowStrong: "強（擁有充分授權與決策權）",
    qPowWeak: "弱（跨部門協作或授權有限）",
    fqSubmit: "生成互動效能曲線與改造建議 →",

    lpcItems: [
      { left: "較難溝通 (1)", right: "容易溝通 (8)", aria: "LPC 第 1 題：溝通程度" },
      { left: "較為冷漠 (1)", right: "友善溫暖 (8)", aria: "LPC 第 2 題：友善程度" },
      { left: "缺乏耐性 (1)", right: "樂於傾聽 (8)", aria: "LPC 第 3 題：傾聽耐性" },
      { left: "較難信任 (1)", right: "值得信賴 (8)", aria: "LPC 第 4 題：信任程度" },
      { left: "容易緊張 (1)", right: "沉著冷靜 (8)", aria: "LPC 第 5 題：情緒穩定度" }
    ],

    sharedNotice: "🔗 你正在查看透過分享連結開啟的診斷結果（純網址參數還原，無伺服器或資料庫儲存）。",
    frBadge: "路線 A 診斷報告｜互動情境改造模擬器",
    frChartTitle: "📈 Fiedler 績效曲線互動模擬（試下撥動下方開關，觀察光點躍升！）",
    legendTask: "━━ 任務導向",
    legendRel: "┄┄ 關係導向",
    mobileHintFiedler: "👆 手機畫面可左右滑動，清楚檢視全部 I–VIII 情境區間",
    svgFiedlerAria: "Fiedler 權變模型績效曲線互動圖",
    svgZoneFav: "非常有利情境 (I – III)",
    svgZoneMod: "適中情境 (IV – VI)",
    svgZoneUnfav: "非常不利 (VII – VIII)",
    svgYAxisFiedler: "團隊預期績效",
    svgHigh: "高",
    svgLow: "低",
    oct1Sub: "好/高/強",
    oct2Sub: "好/高/弱",
    oct3Sub: "好/低/強",
    oct4Sub: "好/低/弱",
    oct5Sub: "差/高/強",
    oct6Sub: "差/高/弱",
    oct7Sub: "差/低/強",
    oct8Sub: "差/低/弱",
    svgOctLegend: "指標順序：關係（好/差） / 任務結構（高/低） / 職權（強/弱）",
    swRelTitle: "1. 領導者－成員關係",
    swGood: "好 (Good)",
    swPoor: "待改善 (Poor)",
    swStrTitle: "2. 任務結構清晰度",
    swHigh: "高 (High)",
    swLow: "低 (Low)",
    swPowTitle: "3. 領導者職位權力",
    swStrong: "強 (Strong)",
    swWeak: "弱 (Weak)",
    fallbackTitle: "🔀 如果現實中「情境暫時改唔到」，主管可以點做？",
    fallbackItems: [
      { strong: "重新配對領導者（Fiedler 原意）：", text: "若團隊架構與客戶需求均無法改動，考慮授權一位風格更契合當前情境嘅副手或資深同事主導日常執行。" },
      { strong: "先切換 SLT 提升下屬準備度：", text: "透過一對一帶教將關鍵成員由 R1/R2 帶到 R3/R4，團隊能力與信任提升後，再重新評估情境。" },
      { strong: "接受「次優但可持續」：", text: "有時強行改動職權或推翻流程反而會破壞士氣；保持團隊穩定運作、分階段微調，往往比一步到位更務實。" }
    ],

    fiedlerStyles: {
      taskTitle: "你的核心領導取向：任務導向型（Task-Oriented",
      taskDesc: "你重視執行效率、清晰目標與成果交付。喺「非常有利（I–III）」或危機應變嘅「非常不利（VII–VIII）」情境中，你嘅果斷風格能發揮最大威力！",
      relTitle: "你的核心領導取向：關係導向型（Relationship-Oriented",
      relDesc: "你重視團隊信任、心理安全感與協調溝通。喺情況複雜、需要凝聚共識嘅「適中情境（IV–VI）」下，你嘅包容與協調力能帶出最高績效！",
      scoreSuffix: (score) => `，LPC 簡測：${score}/40）`,
      noScoreSuffix: "）"
    },
    zones: { fav: "非常有利", mod: "適中", unfav: "非常不利" },
    fiedlerBanner: {
      optTitle: (num, zone) => `✨ 目前定位：第 ${num} 類情境（${zone}）—— 處於你的高績效區間！`,
      modTitle: (num, zone) => `💡 目前定位：第 ${num} 類情境（${zone}）—— 具備明顯「躍升空間」！`,
      optTask: "你嘅任務導向與果斷決策完全契合當前環境，團隊執行效率處於高位，建議穩住核心優勢並持續推進目標。",
      optRel: "你嘅溝通與關係協調能力正正係呢個適中情境嘅關鍵潤滑劑，能有效化解張力、帶動高績效。",
      modTask: "試下將上方「領導者－成員關係」由「待改善」撥去「好」（或釐清任務結構／爭取授權），你會即刻睇到光點由低谷跳升入「非常有利區（I–III）」，績效大幅拉升！",
      modRel: "試下撥動上方開關：若身處非常有利區（I–III），可適度下放任務結構鼓勵探索；若身處不利區（VII–VIII），只要改善關係或釐清結構，即可跳入你嘅高績效適中區（IV–VI）！",
      srAnnounce: (num, zone, isOpt) => `已切換至第 ${num} 類情境，${zone}，${isOpt ? "高績效區間" : "具備躍升空間"}`
    },
    octantExamples: {
      good_high_strong: "🏢 職場實景（第 I 類）：深受團隊愛戴嘅部門主管，帶領熟手團隊執行標準化嘅季度審計或合規項目，且擁有充分資源審批權。",
      good_high_weak: "🏢 職場實景（第 II 類）：口碑極佳嘅項目經理，帶領跨部門同事按清晰 SOP 籌備週年活動，雖無直接人事賞罰權但大家非常配合。",
      good_low_strong: "🏢 職場實景（第 III 類）：團隊非常信任嘅總監，帶隊探索全新 AI 應用試點（未有固定做法），並掌握預算與決策權。",
      good_low_weak: "🏢 職場實景（第 IV 類）：跨部門義工或青年委員會召集人，人緣好好，但工作方向開放且冇正式上下級職權，極需關係協調。",
      poor_high_strong: "🏢 職場實景（第 V 類）：空降新主管接手一支運作成熟、流程清晰嘅團隊；你有正式職權，但成員仲喺度觀望、信任度仍在建立中。",
      poor_high_weak: "🏢 職場實景（第 VI 類）：臨時被委派協調其他部門跟進既定合規表格，流程清楚但同事反應冷淡、你又缺乏直接賞罰權。",
      poor_low_strong: "🏢 職場實景（第 VII 類）：危機接管主管，面對士氣低落且流程混亂嘅突發事故現場，但獲高層賦予緊急指揮權，必須果斷下令止血。",
      poor_low_weak: "🏢 職場實景（第 VIII 類）：緊急跨部門救火小組，成員彼此陌生且目標未明，協調者又無實權，需先快速鎖定核心任務與分工先能破局。"
    },
    fiedlerPlaybooks: {
      poorRel: {
        tag: "後端實戰處方：Path-Goal 支持型 ＋ Herzberg 保健因素修復",
        title: "點樣將「領導者－成員關係」由磨合推向高度互信？",
        items: [
          { strong: "消除環境不滿（Hygiene Factors）：", text: "喺高壓或空降初期主動體諒團隊困難，先傾聽、後定規矩，消除不確定性帶嚟嘅防備心理。" },
          { strong: "個別化關懷（Individualized Consideration）：", text: "安排 15 分鐘一對一傾談，了解關鍵骨幹嘅工作痛點與個人發展期望。" },
          { strong: "以身作則（Idealized Influence）：", text: "幫團隊解決一個佢哋困擾已久嘅跨部門難題，用實際擔當建立信任口碑。" }
        ]
      },
      lowStrOrPow: {
        tag: "後端實戰處方：Path-Goal 排障導航 ＋ SMART 目標邊界",
        title: "點樣將模糊嘅「任務結構」由低變高、彌補職權不足？",
        items: [
          { strong: "SMART 里程碑拆解（Expectancy 期望值提升）：", text: "將抽象目標拆解成 3 個可衡量階段與驗收標準，令成員確信「只要努力就做得到」。" },
          { strong: "主動排障（Path Clearing）：", text: "識別跨部門審批或資源樽頸，由主管出面協調打通，令成員專注核心產出。" },
          { strong: "參與型借力（Participative）：", text: "當職權較弱時，邀請跨部門持份者共同擬定時間表，以「共識」取代「命令」。" }
        ]
      },
      optimal: {
        tag: "後端實戰處方：Transformational 變革型領導 ＋ Herzberg 激勵因素",
        title: "環境條件已經理想，點樣注入內在激勵再創高峰？",
        items: [
          { strong: "願景激勵（Inspirational Motivation）：", text: "向團隊描繪項目背後嘅長遠價值與影響力，將日常工作昇華為使命感。" },
          { strong: "智力激發與工作豐富化（Motivators）：", text: "賦予資深成員流程創新空間與自主決策權，容許安全試錯，激發成就感。" }
        ]
      }
    },

    sqBadge: "路線 B｜SLT / SLII 下屬準備度（Readiness）評估",
    sqTitle: "評估該名下屬喺「呢項特定任務」上嘅狀態",
    sqSub: "同一位下屬面對唔同任務嘅準備度都可能唔同，請針對眼前一項具體工作選擇：",
    sltBiasTitle: "🧠 認知偏誤防呆（System 2 慢思考）",
    sltBiasBody: "請就「眼前呢一項具體任務」客觀評估——避免因為對方平時表現優秀就假設佢樣樣皆精（月暈效應），亦避免因一次偶然失誤而否定佢嘅整體能力（尖角效應）。",
    qAbilityLabel: "1. 任務能力（Ability）：佢係咪已經掌握完成呢項任務所需嘅知識、技巧同經驗？",
    qAbilityNo: "學習起步中（暫未完全掌握）",
    qAbilityYes: "具備能力（已掌握相關技能）",
    qWillingLabel: "2. 意願與信心（Willingness）：佢對獨自承擔呢項任務嘅熱誠同自信心點樣？",
    qWillingNo: "信心／動力待建立（較猶豫或被動）",
    qWillingYes: "積極有信心（主動投入、樂於承擔）",
    sqSubmit: "生成四象限動態圖與帶教處方 →",

    srBadge: "路線 B 診斷報告｜SLT / SLII 動態帶教與激勵處方",
    srChartTitle: "🎯 情境領導四象限互動圖（拖動下方滑塊或點擊階段，觀察帶教重心演變！）",
    mobileHintSLT: "👆 手機畫面可左右滑動檢視完整四象限軌跡圖",
    svgSLTAria: "Hersey-Blanchard 情境領導四象限互動圖",
    svgYAxisSLT: "關係行為（支持與雙向溝通）",
    svgXAxisSLT: "任務行為（具體指導與流程規範）",
    svgS3Title: "S3 參與／支持型 (Supporting)",
    svgS3Axes: "低任務指導 × 高關係支持",
    svgS3Match: "對應 R3：有能力、信心／動力波動",
    svgS2Title: "S2 推銷／教練型 (Coaching)",
    svgS2Axes: "高任務指導 × 高關係支持",
    svgS2Match: "對應 R2：能力建立中、積極有熱誠",
    svgS4Title: "S4 授權型 (Delegating)",
    svgS4Axes: "低任務指導 × 低關係干預",
    svgS4Match: "對應 R4：高能力、高意願與信心",
    svgS1Title: "S1 指示／指導型 (Directing)",
    svgS1Axes: "高任務指導 × 低關係支持",
    svgS1Match: "對應 R1：學習起步期、需清晰指引",
    sliderTitle: "🚀 下屬成熟度成長進度條（左右拖動模擬成長軌跡）",
    sliderAria: "拖動模擬下屬準備度由 R1 至 R4 的變化",
    sliderLabel: (stage, code) => `目前：${stage} → ${code}`,
    tickR1: "R1 起步",
    tickR2: "R2 探索",
    tickR3: "R3 蓄力",
    tickR4: "R4 成熟",
    stageBtnR1Top: "R1 起步期",
    stageBtnR1Sub: "→ S1 指示/指導",
    stageBtnR2Top: "R2 探索期",
    stageBtnR2Sub: "→ S2 推銷/教練",
    stageBtnR3Top: "R3 蓄力期",
    stageBtnR3Sub: "→ S3 參與/支持",
    stageBtnR4Top: "R4 成熟期",
    stageBtnR4Sub: "→ S4 授權",

    sltStages: {
      R1: {
        styleCode: "S1",
        headline: "建議風格：S1 指示／指導型（Telling / Directing）—— 對應 R1 起步期",
        subdesc: "高任務指導 × 低關係支持：下屬正處於新任務學習起步階段，最需要清晰路線圖與具體操作步驟。",
        actionTitle: "核心帶教重心：界定角色、拆解步驟、建立早期成功感",
        actionDesc: "明確告知「做啲乜、點樣做、幾時交」，減少抽象指令，透過密集而友善嘅進度檢視幫佢穩步上手。",
        example: "🏢 職場實景（R1 起步期）：剛入職嘅行政助理第一次接觸全新審批系統，唔知由邊度入手亦驚撳錯掣，最需要你一步步示範並畀清單佢跟。",
        pbTag: "後端實戰處方：Path-Goal 導航 ＋ Vroom 期望值（Expectancy）建立",
        pbTitle: "點樣幫起步期下屬最快上手並建立信心？",
        pbItems: [
          { strong: "提供標準範本（SOP）：", text: "畀一份過往優秀案例或檢查清單（Checklist），拉高佢「我有能力完成」嘅期望值（Expectancy）。" },
          { strong: "掃除環境障礙：", text: "確保佢開工第一日已齊備系統權限、工具與對接窗口。" },
          { strong: "小步快跑回饋：", text: "將任務斬件成 2–3 日小目標，每完成一步即給予具體正面肯定。" }
        ],
        srAnnounce: "已切換至 R1 起步期，建議風格 S1 Telling Directing"
      },
      R2: {
        styleCode: "S2",
        headline: "建議風格：S2 推銷／教練型（Selling / Coaching）—— 對應 R2 熱情探索期",
        subdesc: "高任務指導 × 高關係支持：下屬充滿熱誠與幹勁，但實戰經驗仍在累積中，需要你一邊教路、一邊鼓舞。",
        actionTitle: "核心帶教重心：雙向溝通、解釋背後原因、保護工作熱誠",
        actionDesc: "唔單止講解做法，更要解釋「點解要咁做」，邀請佢提問並肯定佢嘅主動性，加速技能內化。",
        example: "🏢 職場實景（R2 探索期）：初入行嘅客服或工程主任好有衝勁想表現，但未熟實戰細節容易撞板，需要你一邊拆解技巧一邊鼓勵佢。",
        pbTag: "後端實戰處方：Path-Goal 教練式支持 ＋ VIE 價值連結",
        pbTitle: "點樣將佢嘅「熱誠」轉化為「穩定專業能力」？",
        pbItems: [
          { strong: "支持型指導（Supportive Coaching）：", text: "遇到挫折時先肯定投入度，再一齊拆解技術難點，保護自信。" },
          { strong: "提供可控實戰機會：", text: "安排低風險項目畀佢主導，喺旁觀察並即時提供微調建議。" },
          { strong: "透明化成長回報（Instrumentality & Valence）：", text: "講清楚掌握呢項技能後對佢職涯發展與團隊貢獻嘅正面回報。" }
        ],
        srAnnounce: "已切換至 R2 探索期，建議風格 S2 Selling Coaching"
      },
      R3: {
        styleCode: "S3",
        headline: "建議風格：S3 參與／支持型（Participating / Supporting）—— 對應 R3 成熟蓄力期",
        subdesc: "低任務指導 × 高關係支持：下屬完全識做，但可能因為缺乏自信、工作重複或方向感不足而動力波動。",
        actionTitle: "核心帶教重心：減少微觀管理、共同決策、重燃內在動力",
        actionDesc: "唔需要再教佢「點做」，改為問佢：「你點睇？你建議我哋點推進？」將決策參與權交返畀佢。",
        example: "🏢 職場實景（R3 蓄力期）：做咗三年嘅資深同事技術完全過關，但最近首次獨立面對大客顯得猶豫，或對重複報表感到倦怠，需要你傾聽同共同拍板。",
        pbTag: "後端實戰處方：Transformational 願景激勵 ＋ Herzberg 激勵因素",
        pbTitle: "點樣喚醒資深成員嘅自信心與投入感？",
        pbItems: [
          { strong: "願景激勵（Inspirational Motivation）：", text: "將手頭工作連結到團隊長遠影響力，令佢感受到工作嘅獨特意義。" },
          { strong: "共同制定方案：", text: "請佢提出兩個可行方案並由佢主導選擇，強化心理擁有感（Ownership）。" },
          { strong: "個別化關懷：", text: "肯定佢過往嘅專業實績，幫佢消除自我懷疑，做佢背後嘅支撐。" }
        ],
        srAnnounce: "已切換至 R3 蓄力期，建議風格 S3 Participating Supporting"
      },
      R4: {
        styleCode: "S4",
        headline: "建議風格：S4 授權型（Delegating）—— 對應 R4 獨當一面期",
        subdesc: "低任務指導 × 低關係干預：下屬既有高超能力，又具備高度自律與信心，係團隊核心骨幹。",
        actionTitle: "核心帶教重心：充分信任授權、定好治理護欄、賦能創新突破",
        actionDesc: "放心將整項任務嘅決策與執行權交畀佢，只需對齊最終目標與關鍵底線，避免過度干預造成束縛。",
        example: "🏢 職場實景（R4 成熟期）：經驗老到嘅資深經理或核心主管，熟知業務全局且自我驅動力強，只需對齊 KPI 與授權邊界即可放心交託。",
        pbTag: "後端實戰處方：Transformational 智力激發 ＋ 授權成熟度護欄",
        pbTitle: "授權唔等於「放手唔理」—— 點樣帶動高潛力骨幹再突破？",
        pbItems: [
          { strong: "智力激發（Intellectual Stimulation）：", text: "鼓勵佢挑戰既有工作流程，授權佢帶領跨團隊創新或自動化優化。" },
          { strong: "設好授權護欄（Delegation Guardrails）：", text: "事前議定成功指標（KPI）、預算權限與異常升級機制，做到放手而不失控。" },
          { strong: "賦予導師與更高舞台：", text: "邀請佢指導 R1/R2 新成員並向高層展示成果，將個人能力複製成組織能力。" }
        ],
        srAnnounce: "已切換至 R4 成熟期，建議風格 S4 Delegating"
      }
    },

    btnBackHome: "← 返回主頁",
    btnTrySLT: "試埋路線 B（SLT / SLII 動態帶教）→",
    btnTryFiedler: "試埋路線 A（Fiedler 環境模擬）→",
    btnCopySummary: "📋 複製診斷摘要",
    btnCopyLink: "🔗 複製結果分享連結",

    toastDemoLoaded: "⚡ 已載入課堂示範數據（LPC 18 分 × 情境 V），請按下方生成曲線",
    toastSummaryCopied: "✅ 已複製診斷摘要，可直接貼上 WhatsApp / Teams 討論",
    toastLinkCopied: "🔗 已複製結果分享連結，對方打開即見同一個語言與模擬狀態",
    toastCopyFail: "複製失敗，請手動選取複製",
    summaryHeaderFiedler: "🧭 【做好領導 LeadWell｜Fiedler 診斷摘要】",
    summaryHeaderSLT: "🧭 【做好領導 LeadWell｜SLT / SLII 診斷摘要】",
    summaryFooter: "— 由「做好領導｜LeadWell」v3.1 (CC BY-NC 4.0) 生成",

    scopeSummary: "📘 工具定位、理論邊界聲明、保安與四大框架對照表（點擊展開）",
    scopePosLabel: "工具定位：",
    scopePosText: "本工具為任務與團隊層級的互動管理決策輔助器，兼容經典管理學課程與現代行政人員能力框架（CMI / ICPM 術語雙軌對照），採用 CC BY-NC 4.0 授權。",
    scopeLimitsLabel: "理論簡化、學術邊界與保安聲明：",
    scopeLimits: [
      { strong: "Fiedler 權變模型（1960s）：", text: "原理論假設領導風格相對固定；本工具將其定位為「快速診斷透鏡」而非性格定論，現代領導力發展普遍認同風格可透過學習拓展。" },
      { strong: "LPC 簡化版信度限制：", text: "完整原版 LPC 量表包含 16–18 題（信度約 0.7–0.8）；本網頁採用 5 題精簡版以兼顧互動流暢度，結果僅供方向性參考。" },
      { strong: "動機與決策理論橋樑（啟發式整合）：", text: "後端處方結合 Path-Goal、變革型領導、Herzberg 雙因素理論及 Vroom VIE 期望理論概念，並融入 Kahneman System 2 認知偏誤防呆，屬於實務導向的行動處方整合。" },
      { strong: "保安與私隱設計（Strict CSP & Zero-Data-Retention）：", text: "所有檔案分離部署並啟用嚴格內容安全政策（禁止內聯腳本與外部載入），於瀏覽器本地運算，不收集、不儲存亦不外傳任何個人資料。" }
    ],
    thFramework: "理論框架",
    thRole: "本工具角色",
    thLogic: "核心管理邏輯",
    scopeTable: [
      ["Fiedler 權變模型", "前端診斷（路線 A）", "以 LPC 辨識核心取向，透過微調「關係、結構、職權」三大情境因素或重新配對角色提升績效。"],
      ["Hersey-Blanchard SLT / SLII", "前端診斷（路線 B）", "按個別下屬喺特定任務嘅能力與意願（R1–R4），動態切換 S1–S4 領導風格。"],
      ["Path-Goal ＋ VIE 期望理論", "後端執行與排障處方", "透過 SOP 導航與排除工作障礙，提升下屬完成任務的期望值（Expectancy）與目標清晰度。"],
      ["變革型領導 ＋ Herzberg 雙因素", "後端信任與激勵處方", "先修復關係與環境保健因素消除不滿，再以願景激勵、智力激發與授權護欄點燃高階動力。"]
    ]
  },

  en: {
    htmlLang: "en",
    pageTitle: "LeadWell | Situational Leadership Interactive Compass",
    appTitle: "🧭 LeadWell",
    appSubtitle: "Interactive decision aid blending classic contingency models, motivation theory bridges, and cognitive bias guardrails",

    entryBadge: "Step 1: Choose Your Leadership Lens",
    entryTitle: "Which perspective would you like to use to elevate team performance today?",
    entrySubtitle: "Both frameworks complement each other—you can switch and explore both simulators anytime:",
    routeFAria: "Enter Track A: Fiedler Contingency Model Situational Simulator",
    routeFTag: "Track A | Situational Fit & Engineering (Fiedler Contingency Model)",
    routeFTitle: "Leverage my core leadership orientation and engineer the team environment for peak output",
    routeFDesc: "Ideal when taking over a team, clarifying roles and authority, or simulating how small environmental shifts drive major performance gains.",
    routeSAria: "Enter Track B: Hersey-Blanchard SLT / SLII Dynamic Coaching Simulator",
    routeSTag: "Track B | Dynamic Coaching & Empowerment (Hersey-Blanchard SLT / SLII)",
    routeSTitle: "Flex my coaching and delegation style to match an employee's task readiness",
    routeSDesc: "Ideal for 1-on-1 coaching and task delegation, paired with practical obstacle-clearing or vision-inspiring action checklists.",

    fqBadge: "Track A | Fiedler Orientation & Situation Mapping",
    fqTitle1: "1. Identify Your Core Orientation (Mini LPC Assessment)",
    fqSub1: "Think of a past or current colleague you found most challenging to work with, and rate them intuitively on these 5 scales (1 to 8):",
    lpcExplainTitle: "💡 LPC Scoring Logic + Cognitive Bias Guardrail (System 2 Thinking)",
    lpcExplainBody: "A more generous rating of your Least Preferred Co-worker (higher total score) indicates you still value interpersonal harmony under strain—meaning Relationship-Oriented. A stricter rating (lower total score) indicates you prioritize task completion first—meaning Task-Oriented. Engage System 2 slow thinking: evaluate overall collaboration patterns rather than a single recent friction point.",
    demoBtn: "⚡ Classroom Demo: Load Sample Data (Task-Oriented × Octant V)",
    lpcError: "Please complete all 5 LPC items (highlighted in red) so the simulator can accurately map your orientation.",
    fqTitle2: "2. Map Your Current Team Situation",
    fqSub2: "Defaults to the classic Octant V (Developing Trust / High Structure / Strong Power). Adjust to match your reality, or toggle live on the chart next:",
    qRelLabel: "Factor 1: Leader–Member Relations (Trust, respect, and team climate)",
    qRelGood: "Good (High trust & supportive climate)",
    qRelPoor: "Developing (Trust still being built)",
    qStrLabel: "Factor 2: Task Structure (Clarity of goals, procedures, and standards)",
    qStrHigh: "High (Clear goals & defined SOPs)",
    qStrLow: "Low (Exploratory & ambiguous)",
    qPowLabel: "Factor 3: Position Power (Authority over rewards, resources, and decisions)",
    qPowStrong: "Strong (Full formal authority)",
    qPowWeak: "Weak (Cross-functional / limited authority)",
    fqSubmit: "Generate Interactive Performance Curve →",

    lpcItems: [
      { left: "Guarded (1)", right: "Open (8)", aria: "LPC Item 1: Communication openness" },
      { left: "Unfriendly (1)", right: "Friendly (8)", aria: "LPC Item 2: Friendliness" },
      { left: "Impatient (1)", right: "Patient (8)", aria: "LPC Item 3: Patience" },
      { left: "Untrustworthy (1)", right: "Trustworthy (8)", aria: "LPC Item 4: Trustworthiness" },
      { left: "Tense (1)", right: "Relaxed (8)", aria: "LPC Item 5: Composure" }
    ],

    sharedNotice: "🔗 You are viewing a shared diagnostic snapshot (restored from URL parameters only—no backend or data storage).",
    frBadge: "Track A Report | Interactive Situational Engineering Simulator",
    frChartTitle: "📈 Fiedler Performance Curve (Toggle switches below to watch performance leap!)",
    legendTask: "━━ Task-Oriented",
    legendRel: "┄┄ Relationship-Oriented",
    mobileHintFiedler: "👆 Swipe left or right to view all Octants I–VIII clearly",
    svgFiedlerAria: "Interactive Fiedler Contingency Model performance curve",
    svgZoneFav: "Favorable (I–III)",
    svgZoneMod: "Moderate (IV–VI)",
    svgZoneUnfav: "Unfavorable (VII–VIII)",
    svgYAxisFiedler: "Expected Team Performance",
    svgHigh: "High",
    svgLow: "Low",
    oct1Sub: "G / H / S",
    oct2Sub: "G / H / W",
    oct3Sub: "G / L / S",
    oct4Sub: "G / L / W",
    oct5Sub: "P / H / S",
    oct6Sub: "P / H / W",
    oct7Sub: "P / L / S",
    oct8Sub: "P / L / W",
    svgOctLegend: "Order: Relations (Good/Poor) / Structure (High/Low) / Power (Strong/Weak)",
    swRelTitle: "1. Leader–Member Relations",
    swGood: "Good",
    swPoor: "Developing",
    swStrTitle: "2. Task Structure",
    swHigh: "High",
    swLow: "Low",
    swPowTitle: "3. Position Power",
    swStrong: "Strong",
    swWeak: "Weak",
    fallbackTitle: "🔀 What if the real-world situation cannot be changed right now?",
    fallbackItems: [
      { strong: "Re-match the Leader (Fiedler's Original Logic): ", text: "When organizational structure or client constraints are fixed, empower a deputy or senior lead whose natural style fits the current octant." },
      { strong: "Switch to SLT to Build Readiness First: ", text: "Use 1-on-1 coaching to grow key contributors from R1/R2 to R3/R4, then re-evaluate team trust and structure." },
      { strong: "Accept 'Sub-Optimal but Sustainable': ", text: "Forcing abrupt structural or authority changes can backfire; steady, incremental adjustments often outperform disruptive overhauls." }
    ],

    fiedlerStyles: {
      taskTitle: "Core Orientation: Task-Oriented",
      taskDesc: "You prioritize execution clarity, efficiency, and goal delivery. Your decisive style shines most in Very Favorable (I–III) or high-stakes Unfavorable (VII–VIII) situations.",
      relTitle: "Core Orientation: Relationship-Oriented",
      relDesc: "You prioritize trust, psychological safety, and collaborative alignment. Your bridge-building strengths drive peak results in complex Moderate (IV–VI) situations.",
      scoreSuffix: (score) => ` (Mini LPC: ${score}/40)`,
      noScoreSuffix: ""
    },
    zones: { fav: "Very Favorable", mod: "Moderate", unfav: "Very Unfavorable" },
    fiedlerBanner: {
      optTitle: (num, zone) => `✨ Current Position: Octant ${num} (${zone}) — Peak Performance Zone!`,
      modTitle: (num, zone) => `💡 Current Position: Octant ${num} (${zone}) — High Upside Potential!`,
      optTask: "Your task focus and decisiveness align closely with this environment. Maintain clear cadence and protect execution momentum.",
      optRel: "Your interpersonal diplomacy is the exact catalyst needed in this moderate environment to align stakeholders and unlock high output.",
      modTask: "Try toggling 'Leader–Member Relations' above from Developing to Good (or raising Structure/Power)—watch the marker leap into the Very Favorable peak (I–III)!",
      modRel: "Try toggling the switches above: in Very Favorable zones (I–III), loosening rigid structure encourages autonomy; in Unfavorable zones (VII–VIII), building trust or clarity shifts you straight into your Moderate peak (IV–VI)!",
      srAnnounce: (num, zone, isOpt) => `Switched to Octant ${num}, ${zone}, ${isOpt ? "Peak Performance Zone" : "High Upside Potential"}`
    },
    octantExamples: {
      good_high_strong: "🏢 Real-World Scenario (Octant I): A respected department head leading a seasoned team through a standardized quarterly audit with full budget and sign-off authority.",
      good_high_weak: "🏢 Real-World Scenario (Octant II): A well-liked project manager coordinating cross-functional peers on a clear SOP rollout without direct line authority.",
      good_low_strong: "🏢 Real-World Scenario (Octant III): A trusted director guiding an exploratory AI pilot with no preset playbook, backed by full executive sponsorship.",
      good_low_weak: "🏢 Real-World Scenario (Octant IV): Chair of a voluntary cross-departmental committee—strong rapport, open-ended charter, and no formal hierarchy.",
      poor_high_strong: "🏢 Real-World Scenario (Octant V): Newly appointed manager stepping into a structured, well-oiled operation; you hold formal power, but team trust is still forming.",
      poor_high_weak: "🏢 Real-World Scenario (Octant VI): Assigned to chase compliance checklists from another division where workflows are clear, rapport is cool, and formal authority is limited.",
      poor_low_strong: "🏢 Real-World Scenario (Octant VII): Turnaround lead brought into an urgent incident with low morale and unclear protocols, granted emergency command authority to stabilize operations.",
      poor_low_weak: "🏢 Real-World Scenario (Octant VIII): Ad-hoc crisis task force of unfamiliar stakeholders facing an undefined problem with no single formal boss—requires rapid task structuring first."
    },
    fiedlerPlaybooks: {
      poorRel: {
        tag: "Action Playbook: Path-Goal Supportive + Herzberg Hygiene Repair",
        title: "How to shift Leader–Member Relations from Developing to Good",
        items: [
          { strong: "Resolve Hygiene Friction First: ", text: "Listen before rewriting rules; reduce unnecessary uncertainty and actively demonstrate psychological safety." },
          { strong: "Individualized Consideration: ", text: "Hold brief 15-minute 1-on-1s with key staff to understand their daily pain points and career aspirations." },
          { strong: "Idealized Influence: ", text: "Step up to resolve one long-standing cross-team bottleneck for them—tangible backing builds trust fastest." }
        ]
      },
      lowStrOrPow: {
        tag: "Action Playbook: Path-Goal Clarity + SMART Goal Boundaries",
        title: "How to elevate Task Structure and bridge limited formal authority",
        items: [
          { strong: "SMART Milestones (Boosting Expectancy): ", text: "Break ambiguous objectives into 3 measurable milestones with clear acceptance criteria so staff believe effort leads to success." },
          { strong: "Active Path Clearing: ", text: "Identify approval bottlenecks or resource gaps early and clear them at the management level." },
          { strong: "Participative Alignment: ", text: "When formal authority is low, co-create timelines with stakeholders so commitment comes from shared ownership." }
        ]
      },
      optimal: {
        tag: "Action Playbook: Transformational Leadership + Herzberg Motivators",
        title: "Your environment is aligned—how to inject intrinsic motivators for breakthrough impact",
        items: [
          { strong: "Inspirational Motivation: ", text: "Connect day-to-day deliverables to broader strategic purpose and measurable stakeholder impact." },
          { strong: "Intellectual Stimulation & Job Enrichment: ", text: "Invite senior contributors to challenge legacy workflows and pilot safe, high-leverage improvements." }
        ]
      }
    },

    sqBadge: "Track B | SLT / SLII Follower Readiness Assessment",
    sqTitle: "Assess this team member's readiness for ONE specific task",
    sqSub: "Readiness is task-specific—the same person may be R4 on routine duties yet R1 on a brand-new project:",
    sltBiasTitle: "🧠 Cognitive Bias Guardrail (System 2 Thinking)",
    sltBiasBody: "Assess readiness strictly for THIS specific task—avoid the Halo Effect (assuming excellence in one area means R4 everywhere) or the Horn Effect (labeling someone R1 over a single recent slip).",
    qAbilityLabel: "1. Task Ability: Do they already have the skills, knowledge, and experience required?",
    qAbilityNo: "Developing (Still learning the task)",
    qAbilityYes: "Able (Demonstrated task competence)",
    qWillingLabel: "2. Willingness & Confidence: How motivated and confident are they to own this task?",
    qWillingNo: "Cautious / Variable (Needs confidence or motivation)",
    qWillingYes: "Committed & Confident (Proactive and eager)",
    sqSubmit: "Generate 4-Quadrant Matrix & Coaching Playbook →",

    srBadge: "Track B Report | SLT / SLII Dynamic Coaching & Motivation",
    srChartTitle: "🎯 Situational Leadership 4-Quadrant Matrix (Drag the slider or click R1–R4 to see your style shift!)",
    mobileHintSLT: "👆 Swipe left or right to inspect the full 4-quadrant coaching curve",
    svgSLTAria: "Interactive Hersey-Blanchard Situational Leadership 4-quadrant matrix",
    svgYAxisSLT: "Relationship Behavior (Support & Dialogue)",
    svgXAxisSLT: "Task Behavior (Direction & Structure)",
    svgS3Title: "S3 Participating / Supporting",
    svgS3Axes: "Low Task × High Relationship",
    svgS3Match: "Matches R3: Able, Variable Confidence",
    svgS2Title: "S2 Selling / Coaching",
    svgS2Axes: "High Task × High Relationship",
    svgS2Match: "Matches R2: Developing Ability, Eager",
    svgS4Title: "S4 Delegating",
    svgS4Axes: "Low Task × Low Relationship",
    svgS4Match: "Matches R4: High Ability & Confidence",
    svgS1Title: "S1 Telling / Directing",
    svgS1Axes: "High Task × Low Relationship",
    svgS1Match: "Matches R1: Early Learning Stage",
    sliderTitle: "🚀 Follower Growth Progress Slider (Drag to simulate development)",
    sliderAria: "Drag to simulate follower readiness growth from R1 to R4",
    sliderLabel: (stage, code) => `Current: ${stage} → ${code}`,
    tickR1: "R1 Starter",
    tickR2: "R2 Explorer",
    tickR3: "R3 Capable",
    tickR4: "R4 Autonomous",
    stageBtnR1Top: "R1 Starter",
    stageBtnR1Sub: "→ S1 Telling/Directing",
    stageBtnR2Top: "R2 Explorer",
    stageBtnR2Sub: "→ S2 Selling/Coaching",
    stageBtnR3Top: "R3 Capable",
    stageBtnR3Sub: "→ S3 Participating/Supporting",
    stageBtnR4Top: "R4 Autonomous",
    stageBtnR4Sub: "→ S4 Delegating",

    sltStages: {
      R1: {
        styleCode: "S1",
        headline: "Recommended Style: S1 Telling / Directing — Matches R1 Starter",
        subdesc: "High Task × Low Relationship: The employee is new to this specific task and benefits most from clear steps and structured guidance.",
        actionTitle: "Core Coaching Focus: Clarify Roles, Sequence Steps, Build Early Wins",
        actionDesc: "Define exact expectations (what, how, when), avoid vague instructions, and use frequent, encouraging check-ins to build baseline competence.",
        example: "🏢 Real-World Scenario (R1): A newly hired coordinator using an approval workflow for the first time—unsure where to click and worried about mistakes, needing clear walkthroughs and checklists.",
        pbTag: "Action Playbook: Path-Goal Navigation + Vroom Expectancy (E) Boost",
        pbTitle: "How to accelerate onboarding and build early confidence",
        pbItems: [
          { strong: "Provide Templates & Checklists (SOP): ", text: "Share one strong reference example and a step-by-step checklist to strengthen their Expectancy ('I can do this')." },
          { strong: "Clear Operational Obstacles: ", text: "Ensure system access, tools, and point-of-contact names are ready on Day 1." },
          { strong: "Short Feedback Loops: ", text: "Break deliverables into 2–3 day checkpoints and celebrate accurate execution immediately." }
        ],
        srAnnounce: "Switched to R1 Starter, recommended style S1 Telling Directing"
      },
      R2: {
        styleCode: "S2",
        headline: "Recommended Style: S2 Selling / Coaching — Matches R2 Explorer",
        subdesc: "High Task × High Relationship: Enthusiastic and eager to contribute, while still building technical mastery—combine clear teaching with strong encouragement.",
        actionTitle: "Core Coaching Focus: Two-Way Dialogue, Explain the 'Why', Sustain Energy",
        actionDesc: "Explain not just how to execute, but why decisions matter. Invite questions and reinforce initiative as skills solidify.",
        example: "🏢 Real-World Scenario (R2): An energetic junior analyst eager to take on client decks but still missing technical edge cases—needs structured review paired with active encouragement.",
        pbTag: "Action Playbook: Path-Goal Supportive Coaching + VIE Value Link",
        pbTitle: "How to convert enthusiasm into reliable competence",
        pbItems: [
          { strong: "Supportive Coaching: ", text: "When errors happen, affirm their effort first, then walk through the root cause together." },
          { strong: "Safe Stretch Practice: ", text: "Assign bounded, low-risk tasks they can lead while you observe and offer timely micro-feedback." },
          { strong: "Link Effort to Growth (Instrumentality & Valence): ", text: "Highlight how mastering this capability directly supports their career progression and team impact." }
        ],
        srAnnounce: "Switched to R2 Explorer, recommended style S2 Selling Coaching"
      },
      R3: {
        styleCode: "S3",
        headline: "Recommended Style: S3 Participating / Supporting — Matches R3 Capable Contributor",
        subdesc: "Low Task × High Relationship: Fully capable of doing the work, yet experiencing temporary self-doubt, fatigue from routine tasks, or unclear purpose.",
        actionTitle: "Core Coaching Focus: Step Back from Micromanaging, Co-Decide, Reignite Drive",
        actionDesc: "Stop instructing how to do the job. Ask instead: 'What options do you recommend?' Share decision ownership to restore confidence.",
        example: "🏢 Real-World Scenario (R3): A seasoned specialist with solid technical skills who hesitates before leading their first executive presentation or feels disengaged by repetitive reporting.",
        pbTag: "Action Playbook: Transformational Vision + Herzberg Motivators",
        pbTitle: "How to re-energize capable team members",
        pbItems: [
          { strong: "Inspirational Motivation: ", text: "Connect their deliverables to meaningful team outcomes so the work feels purposeful again." },
          { strong: "Shared Decision-Making: ", text: "Ask them to propose two options and lead the choice, reinforcing psychological ownership." },
          { strong: "Individualized Recognition: ", text: "Point to specific past wins to counter self-doubt and signal your steady backing." }
        ],
        srAnnounce: "Switched to R3 Capable, recommended style S3 Participating Supporting"
      },
      R4: {
        styleCode: "S4",
        headline: "Recommended Style: S4 Delegating — Matches R4 Autonomous Performer",
        subdesc: "Low Task × Low Relationship Intervention: High competence paired with strong self-motivation and reliability—a core pillar of your team.",
        actionTitle: "Core Coaching Focus: Full Delegation, Governance Guardrails, Innovation Autonomy",
        actionDesc: "Hand over end-to-end ownership of execution and decisions. Align on outcomes and guardrails periodically without over-directing.",
        example: "🏢 Real-World Scenario (R4): An experienced senior lead who knows the business inside-out and self-corrects proactively—needs clear KPIs and delegation boundaries to deliver.",
        pbTag: "Action Playbook: Transformational Stimulation + Delegation Guardrails",
        pbTitle: "Delegation ≠ Neglect — How to stretch top performers safely",
        pbItems: [
          { strong: "Intellectual Stimulation: ", text: "Empower them to rethink legacy workflows or spearhead cross-functional innovation pilots." },
          { strong: "Set Clear Delegation Guardrails: ", text: "Define outcome KPIs, budget limits, and escalation triggers upfront so autonomy stays aligned." },
          { strong: "Multiply Impact via Mentoring: ", text: "Invite them to mentor R1/R2 colleagues and showcase their wins to senior leadership." }
        ],
        srAnnounce: "Switched to R4 Autonomous, recommended style S4 Delegating"
      }
    },

    btnBackHome: "← Back to Home",
    btnTrySLT: "Try Track B (SLT / SLII Coaching) →",
    btnTryFiedler: "Try Track A (Fiedler Simulator) →",
    btnCopySummary: "📋 Copy Diagnostic Summary",
    btnCopyLink: "🔗 Copy Shareable Link",

    toastDemoLoaded: "⚡ Loaded classroom demo data (LPC 18 × Octant V)—click Generate below",
    toastSummaryCopied: "✅ Summary copied—ready to paste into Teams / Slack / WhatsApp",
    toastLinkCopied: "🔗 Shareable link copied—recipients open the exact same language & state",
    toastCopyFail: "Copy failed—please select and copy manually",
    summaryHeaderFiedler: "🧭 [LeadWell | Fiedler Diagnostic Summary]",
    summaryHeaderSLT: "🧭 [LeadWell | SLT / SLII Diagnostic Summary]",
    summaryFooter: "— Generated by LeadWell v3.1 (CC BY-NC 4.0)",

    scopeSummary: "📘 Tool Scope, Theoretical Boundaries, Security & 4-Framework Matrix (Expand)",
    scopePosLabel: "Tool Scope: ",
    scopePosText: "A standalone interactive decision aid for task- and team-level leadership, bridging classic academic coursework with executive competency terminology (CMI / ICPM dual-track labels), licensed under CC BY-NC 4.0.",
    scopeLimitsLabel: "Theoretical Simplifications, Boundaries & Security Design:",
    scopeLimits: [
      { strong: "Fiedler Contingency Model (1960s): ", text: "Originally assumed fixed leadership traits. This tool frames Fiedler as a rapid diagnostic lens rather than a permanent label; modern leadership development recognizes style adaptability." },
      { strong: "Mini LPC Reliability Limit: ", text: "The full LPC instrument contains 16–18 items (reliability ~0.7–0.8). This 5-item version optimizes interactive flow and should be treated as directional guidance only." },
      { strong: "Motivation & Cognitive Bridges (Heuristic Synthesis): ", text: "Back-end playbooks synthesize Path-Goal, Transformational Leadership, Herzberg's Dual-Factor Theory, and Vroom's VIE Expectancy Theory alongside Kahneman's System 2 bias guardrails for practical decision support." },
      { strong: "Security & Privacy-by-Design (Strict CSP & Zero-Data-Retention): ", text: "Separated static assets with strict Content Security Policy (no inline scripts/styles, no innerHTML). Runs locally in your browser with no data collection or external network calls." }
    ],
    thFramework: "Framework",
    thRole: "Role in Tool",
    thLogic: "Core Management Logic",
    scopeTable: [
      ["Fiedler Contingency Model", "Front-end Diagnostic (Track A)", "Maps core orientation via LPC and optimizes performance by engineering Relations, Structure, and Power—or re-matching roles."],
      ["Hersey-Blanchard SLT / SLII", "Front-end Diagnostic (Track B)", "Dynamically adapts S1–S4 styles to a follower's task-specific Ability and Willingness (R1–R4)."],
      ["Path-Goal + VIE Expectancy", "Back-end Execution Playbook", "Clears operational obstacles and provides SOP navigation to raise followers' Expectancy (E) and path clarity."],
      ["Transformational + Herzberg", "Back-end Trust & Elevation", "Resolves Hygiene friction first, then activates Inspirational Vision, Intellectual Stimulation, and Delegation Guardrails."]
    ]
  }
};
