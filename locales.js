"use strict";

window.APP_LOCALES = {
  zh: {
    htmlLang: "zh-Hant",
    pageTitle: "做好領導｜LeadWell — 情境領導力互動羅盤",
    appTitle: "🧭 做好領導｜LeadWell",
    appSubtitle: "協助主管因應團隊現況與成員狀態，制定務實帶人策略的互動決策工具",

    entryBadge: "第一步：選擇切入角度",
    entryTitle: "你今天希望從哪個方向提升團隊表現？",
    entrySubtitle: "兩種切入角度各有側重，完成後可隨時切換體驗另一套模擬器：",
    routeFAria: "進入路線 A：調整團隊環境與分工模擬器",
    routeFTag: "路線 A｜調整團隊環境與分工",
    routeFTitle: "善用自身管理風格，透過優化團隊環境提升效能",
    routeFDesc: "適合接手新團隊、梳理分工與權責，或評估改善互信與工作清晰度後對績效的帶動效果。",
    routeSAria: "進入路線 B：因材施教與動態授權模擬器",
    routeSTag: "路線 B｜因材施教與動態授權",
    routeSTitle: "因應成員的能力與信心程度，靈活調整指導與授權方式",
    routeSDesc: "適合一對一帶教或指派新任務，根據成員當下的準備程度配對具體的支援或授權建議。",

    fqBadge: "路線 A｜管理風格與團隊環境評估",
    fqTitle1: "1. 了解你的核心管理取向",
    fqSub1: "請回想一位過去共事時最需要磨合的同事，憑直覺就以下 5 項特質評分（1 至 8 分）：",
    lpcExplainTitle: "💡 評分參考與客觀作答提示",
    lpcExplainBody: "這組評分旨在了解你在工作壓力下的管理取向：對磨合對象的評價較寬容（總分較高），代表你較重視團隊和諧與人際協作，偏向「關係導向」；評價較嚴格（總分較低），代表你優先關注工作標準與成果交付，偏向「任務導向」。作答時請回顧整體合作表現，避免只受單一近期事件影響。",
    demoBtn: "⚡ 填入示範數據（任務導向 × 磨合期團隊）",
    lpcError: "請先完成全部 5 項評估（紅框為未填項目），系統才能準確為你分析。",
    fqTitle2: "2. 評估目前的團隊環境",
    fqSub2: "系統預設為常見的「磨合期團隊（互信待建立／流程清晰／職權明確）」，你可按實際情況調整，稍後亦可在圖表上自由切換模擬：",
    qRelLabel: "指標一：主管與團隊關係（成員對你的信任與配合程度）",
    qRelGood: "良好（互信度高、溝通順暢）",
    qRelPoor: "待改善（仍在磨合、信任度一般）",
    qStrLabel: "指標二：工作清晰度（目標、步驟與驗收標準是否明確）",
    qStrHigh: "高（目標明確、流程清晰）",
    qStrLow: "低（探索階段、變數較多）",
    qPowLabel: "指標三：管理職權（你在資源調配、考核與決策上的授權程度）",
    qPowStrong: "強（具備充分授權與決策權）",
    qPowWeak: "弱（跨部門協作或正式職權有限）",
    fqSubmit: "查看效能曲線與環境優化建議 →",

    lpcItems: [
      { left: "較難溝通 (1)", right: "容易溝通 (8)", aria: "第 1 題：溝通程度" },
      { left: "較為冷漠 (1)", right: "友善溫暖 (8)", aria: "第 2 題：友善程度" },
      { left: "缺乏耐性 (1)", right: "樂於傾聽 (8)", aria: "第 3 題：傾聽耐性" },
      { left: "較難信任 (1)", right: "值得信賴 (8)", aria: "第 4 題：信任程度" },
      { left: "容易緊張 (1)", right: "沉著冷靜 (8)", aria: "第 5 題：情緒穩定度" }
    ],

    sharedNotice: "🔗 你正在檢視透過分享連結開啟的分析結果（僅由網址參數還原，不會儲存任何資料）。",
    frBadge: "路線 A 分析報告｜團隊環境優化模擬器",
    frChartTitle: "📈 團隊效能曲線模擬（撥動下方開關，觀察環境改善後的表現變化）",
    legendTask: "━━ 任務導向",
    legendRel: "┄┄ 關係導向",
    mobileHintFiedler: "👆 手機畫面可左右滑動，檢視全部 I–VIII 情境區間",
    svgFiedlerAria: "團隊環境與預期績效曲線互動圖",
    svgZoneFav: "高度有利環境 (I – III)",
    svgZoneMod: "一般／磨合環境 (IV – VI)",
    svgZoneUnfav: "高挑戰環境 (VII – VIII)",
    svgYAxisFiedler: "團隊預期表現",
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
    svgOctLegend: "指標順序：團隊關係（好/差） / 工作清晰度（高/低） / 管理職權（強/弱）",
    swRelTitle: "1. 主管與團隊關係",
    swGood: "良好",
    swPoor: "待改善",
    swStrTitle: "2. 工作清晰度",
    swHigh: "高",
    swLow: "低",
    swPowTitle: "3. 管理職權",
    swStrong: "強",
    swWeak: "弱",
    fallbackTitle: "🔀 如果現實中「團隊環境暫時無法改變」，主管可以怎麼做？",
    fallbackItems: [
      { strong: "重新配置任務主導人：", text: "若組織架構或客戶限制無法改動，可考慮授權一位風格更契合當前環境的副手或資深同事主導日常執行。" },
      { strong: "先從一對一帶教著手：", text: "切換至路線 B，透過針對性指導提升關鍵成員的能力與信心，待團隊成熟後再重新評估環境。" },
      { strong: "採取漸進式微調：", text: "強行改動職權或推翻現有流程容易引發反彈；先維持團隊穩定運作，再分階段優化往往更務實。" }
    ],

    fiedlerStyles: {
      taskTitle: "你的核心管理取向：任務導向型",
      taskDesc: "你重視執行效率、清晰目標與成果交付。在「高度有利（I–III）」或需要果斷應變的「高挑戰（VII–VIII）」環境中，你的風格能發揮最大效能。",
      relTitle: "你的核心管理取向：關係導向型",
      relDesc: "你重視團隊信任、溝通協調與成員感受。在情況較複雜、需要凝聚共識的「一般／磨合環境（IV–VI）」下，你的協調力能帶出最佳表現。",
      scoreSuffix: (score) => `（評估得分：${score}/40）`,
      noScoreSuffix: ""
    },
    zones: { fav: "高度有利", mod: "一般／磨合", unfav: "高挑戰" },
    fiedlerBanner: {
      optTitle: (num, zone) => `✨ 目前定位：第 ${num} 類情境（${zone}）—— 處於你的高績效區間`,
      modTitle: (num, zone) => `💡 目前定位：第 ${num} 類情境（${zone}）—— 具備明顯提升空間`,
      optTask: "你的果斷決策與執行力非常契合當前環境，團隊運作效率處於高位，建議保持節奏並持續推進目標。",
      optRel: "你的溝通與協調能力正是這類情境的關鍵潤滑劑，能有效凝聚共識、帶動穩定產出。",
      modTask: "試著將上方「主管與團隊關係」由「待改善」切換為「良好」（或提升工作清晰度／爭取授權），光點會立即跳升至高度有利區（I–III），帶動整體表現大幅提升。",
      modRel: "試著撥動上方開關：若處於高度有利區（I–III），可適度下放流程細節鼓勵自主；若處於高挑戰區（VII–VIII），只要改善團隊互信或釐清工作目標，即可進入你的高績效區間（IV–VI）。",
      srAnnounce: (num, zone, isOpt) => `已切換至第 ${num} 類情境，${zone}，${isOpt ? "高績效區間" : "具備提升空間"}`
    },
    octantExamples: {
      good_high_strong: "🏢 職場實景（第 I 類）：深受團隊信任的部門主管，帶領熟手團隊執行標準化的季度審計或合規項目，且擁有充分資源審批權。",
      good_high_weak: "🏢 職場實景（第 II 類）：口碑良好的項目經理，帶領跨部門同事按清晰流程籌備大型活動，雖無直接人事考核權但大家樂於配合。",
      good_low_strong: "🏢 職場實景（第 III 類）：團隊高度信任的總監，帶隊探索全新數碼轉型試點（尚無固定做法），並掌握預算與決策權。",
      good_low_weak: "🏢 職場實景（第 IV 類）：跨部門專案小組或委員會召集人，人緣良好，但工作方向較開放且無正式上下級職權，極需關係協調。",
      poor_high_strong: "🏢 職場實景（第 V 類）：新上任主管接手一支運作成熟、流程清晰的團隊；你具備正式職權，但成員仍在觀望、互信尚在建立中。",
      poor_high_weak: "🏢 職場實景（第 VI 類）：臨時受命協調其他部門跟進既定合規申報，流程清楚但對方配合度較被動，且你缺乏直接賞罰權。",
      poor_low_strong: "🏢 職場實景（第 VII 類）：危機處理負責人，面對士氣低落且流程混亂的突發狀況，獲管理層賦予緊急指揮權，必須果斷下令穩住局面。",
      poor_low_weak: "🏢 職場實景（第 VIII 類）：緊急跨部門應變小組，成員彼此陌生且目標未明，協調者亦無實權，需先快速鎖定核心任務與分工才能破局。"
    },
    fiedlerPlaybooks: {
      poorRel: {
        tag: "行動建議｜建立團隊互信與心理安全感",
        title: "如何將「主管與團隊關係」由磨合推向高度互信？",
        items: [
          { strong: "先聆聽、再定規矩：", text: "在接手新團隊或高壓初期主動體諒成員困難，減少不確定性帶來的防備心理。" },
          { strong: "安排一對一深度溝通：", text: "撥出 15 分鐘與核心骨幹交流，了解他們日常的工作痛點與個人發展期望。" },
          { strong: "以行動建立信任口碑：", text: "優先協助團隊解決一個困擾已久的跨部門難題，用實際擔當贏得支持。" }
        ]
      },
      lowStrOrPow: {
        tag: "行動建議｜釐清目標路徑與排除執行障礙",
        title: "如何提升「工作清晰度」並彌補職權限制？",
        items: [
          { strong: "拆解可衡量的階段目標：", text: "將抽象任務細分為 3 個具體里程碑與驗收標準，讓成員清楚知道只要按部就班就能達標。" },
          { strong: "主動掃清外部阻滯：", text: "識別跨部門審批或資源瓶頸，由主管出面協調打通，讓成員專注核心產出。" },
          { strong: "以共識取代單向命令：", text: "當正式職權有限時，邀請跨部門協作夥伴共同擬定時間表，提升各方投入度。" }
        ]
      },
      optimal: {
        tag: "行動建議｜激發內在動力與持續突破",
        title: "團隊環境已經理想，如何進一步釋放成員潛能？",
        items: [
          { strong: "連結工作的長遠價值：", text: "向團隊說明項目背後的業務意義與影響力，讓日常執行更有方向感與使命感。" },
          { strong: "賦予自主與優化空間：", text: "鼓勵資深成員主動改善現有流程或嘗試新工具，容許安全試錯，提升成就感。" }
        ]
      }
    },

    sqBadge: "路線 B｜成員任務準備度評估",
    sqTitle: "評估該名成員在「這項具體任務」上的狀態",
    sqSub: "同一位成員面對不同任務時的準備程度都可能不同，請針對眼前一項具體工作選擇：",
    sltBiasTitle: "💡 客觀評估提醒",
    sltBiasBody: "請就「眼前這項具體任務」作獨立判斷——避免因為對方平時表現優秀就假設他樣樣精通，也避免因單一近期失誤而低估他的整體能力。",
    qAbilityLabel: "1. 任務能力：他是否已經掌握完成這項工作所需的知識、技巧與經驗？",
    qAbilityNo: "學習起步中（尚未完全掌握）",
    qAbilityYes: "具備能力（已掌握相關技能）",
    qWillingLabel: "2. 意願與信心：他對獨立承擔這項任務的積極度與自信心如何？",
    qWillingNo: "信心或動力待建立（較猶豫或被動）",
    qWillingYes: "積極有信心（主動投入、樂於承擔）",
    sqSubmit: "查看帶教風格配對與行動建議 →",

    srBadge: "路線 B 分析報告｜動態帶教與授權策略",
    srChartTitle: "🎯 帶教風格四象限互動圖（拖動滑塊或點擊階段，觀察管理重心演變）",
    mobileHintSLT: "👆 手機畫面可左右滑動檢視完整四象限軌跡圖",
    svgSLTAria: "情境帶教四象限互動圖",
    svgYAxisSLT: "關係行為（支持與雙向溝通）",
    svgXAxisSLT: "任務行為（具體指導與流程規範）",
    svgS3Title: "S3 參與／支持型",
    svgS3Axes: "低任務指導 × 高關係支持",
    svgS3Match: "對應 R3：有能力、信心／動力波動",
    svgS2Title: "S2 推銷／教練型",
    svgS2Axes: "高任務指導 × 高關係支持",
    svgS2Match: "對應 R2：能力建立中、積極有熱誠",
    svgS4Title: "S4 授權型",
    svgS4Axes: "低任務指導 × 低關係干預",
    svgS4Match: "對應 R4：高能力、高意願與信心",
    svgS1Title: "S1 指示／指導型",
    svgS1Axes: "高任務指導 × 低關係支持",
    svgS1Match: "對應 R1：學習起步期、需清晰指引",
    sliderTitle: "🚀 成員成熟度成長進度條（左右拖動模擬成長軌跡）",
    sliderAria: "拖動模擬成員準備度由 R1 至 R4 的變化",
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
        headline: "建議風格：S1 指示／指導型 —— 對應 R1 學習起步期",
        subdesc: "高任務指導 × 低關係支持：成員正處於新任務學習起步階段，最需要清晰的路線圖與具體操作步驟。",
        actionTitle: "核心帶教重心：界定角色、拆解步驟、建立早期成功感",
        actionDesc: "明確告知「做什麼、如何做、何時交付」，減少抽象指令，透過密集而友善的進度檢視幫他穩步上手。",
        example: "🏢 職場實景（R1 起步期）：剛入職的行政助理第一次接觸全新審批系統，不知從何入手亦擔心出錯，最需要你一步步示範並提供清單跟進。",
        pbTag: "行動建議｜建立清晰路徑與早期成功感",
        pbTitle: "如何協助起步期成員最快上手並建立信心？",
        pbItems: [
          { strong: "提供標準範本與清單：", text: "給予一份過往優秀案例或檢查清單，讓他確信只要按步驟操作就能順利完成。" },
          { strong: "掃除執行環境障礙：", text: "確保他開工首日已齊備系統權限、工具與對接窗口。" },
          { strong: "小步快跑即時回饋：", text: "將任務拆分為 2–3 天的小目標，每完成一步即給予具體正面肯定。" }
        ],
        srAnnounce: "已切換至 R1 起步期，建議風格 S1 指示與指導型"
      },
      R2: {
        styleCode: "S2",
        headline: "建議風格：S2 推銷／教練型 —— 對應 R2 熱情探索期",
        subdesc: "高任務指導 × 高關係支持：成員充滿熱誠與幹勁，但實戰經驗仍在累積中，需要你一邊教路、一邊鼓舞。",
        actionTitle: "核心帶教重心：雙向溝通、解釋背後原因、保護工作熱誠",
        actionDesc: "不只講解做法，更要解釋「為何這樣做」，邀請他提問並肯定他的主動性，加速技能內化。",
        example: "🏢 職場實景（R2 探索期）：初入行的客服或工程主任很有衝勁想表現，但尚未熟悉實戰細節，執行時容易碰壁，需要你一邊拆解技巧一邊鼓勵他。",
        pbTag: "行動建議｜教練式指導與成長回饋",
        pbTitle: "如何將他的「熱誠」轉化為「穩定專業能力」？",
        pbItems: [
          { strong: "先肯定投入、再拆解難點：", text: "遇到挫折時先肯定他的積極度，再一起分析技術細節，避免打擊自信。" },
          { strong: "提供可控的實戰演練：", text: "安排低風險項目由他主導，你在旁觀察並適時提供微調建議。" },
          { strong: "連結技能與職涯成長：", text: "說明掌握這項專業後對他個人發展與團隊貢獻的正面價值。" }
        ],
        srAnnounce: "已切換至 R2 探索期，建議風格 S2 推銷與教練型"
      },
      R3: {
        styleCode: "S3",
        headline: "建議風格：S3 參與／支持型 —— 對應 R3 成熟蓄力期",
        subdesc: "低任務指導 × 高關係支持：成員完全勝任工作，但可能因缺乏自信、工作重複或方向感不足而動力波動。",
        actionTitle: "核心帶教重心：減少微觀管理、共同決策、重燃內在動力",
        actionDesc: "不需再教他「如何做」，改為詢問：「你怎麼看？你建議我們如何推進？」將決策參與權交回給他。",
        example: "🏢 職場實景（R3 蓄力期）：工作三年的資深同事技術完全過關，但最近首次獨立面對大客戶顯得猶豫，或對重複報表感到倦怠，需要你多加傾聽並共同拍板。",
        pbTag: "行動建議｜共同決策與重燃內在動力",
        pbTitle: "如何喚醒資深成員的自信心與投入感？",
        pbItems: [
          { strong: "連結工作的長遠意義：", text: "將手頭任務與團隊整體目標掛鉤，讓他感受到自身專業的獨特價值。" },
          { strong: "共同制定執行方案：", text: "請他提出兩個可行方案並由他主導選擇，強化心理擁有感與責任心。" },
          { strong: "肯定過往實績並給予支持：", text: "點出他過去的成功經驗以消除自我懷疑，讓他知道背後有你支撐。" }
        ],
        srAnnounce: "已切換至 R3 蓄力期，建議風格 S3 參與與支持型"
      },
      R4: {
        styleCode: "S4",
        headline: "建議風格：S4 授權型 —— 對應 R4 獨當一面期",
        subdesc: "低任務指導 × 低關係干預：成員既有高超能力，又具備高度自律與信心，是團隊核心骨幹。",
        actionTitle: "核心帶教重心：充分信任授權、訂明治理護欄、賦能創新突破",
        actionDesc: "放心將整項任務的決策與執行權交給他，只需定期對齊最終目標與關鍵底線，避免過度干預造成束縛。",
        example: "🏢 職場實景（R4 成熟期）：經驗老到的資深經理或核心主管，熟知業務全局且自我驅動力強，只需對齊績效指標與授權邊界即可放心交託。",
        pbTag: "行動建議｜充分授權與治理護欄",
        pbTitle: "授權不等於「放手不管」—— 如何帶動高潛力骨幹再突破？",
        pbItems: [
          { strong: "鼓勵流程創新與突破：", text: "支持他挑戰既有工作模式，授權他帶領跨團隊優化或自動化試點項目。" },
          { strong: "事前設定清晰授權護欄：", text: "議定成功指標（KPI）、預算權限與異常升級機制，做到放手而不失控。" },
          { strong: "賦予導師角色與更高舞台：", text: "邀請他指導新進成員並向高層展示成果，將個人能力複製為團隊實力。" }
        ],
        srAnnounce: "已切換至 R4 成熟期，建議風格 S4 授權型"
      }
    },

    btnBackHome: "← 返回主頁",
    btnTrySLT: "體驗路線 B（因材施教與授權）→",
    btnTryFiedler: "體驗路線 A（調整團隊環境）→",
    btnCopySummary: "📋 複製分析摘要",
    btnCopyLink: "🔗 複製分享連結",

    toastDemoLoaded: "⚡ 已填入示範數據（任務導向 × 磨合期團隊），請按下方查看結果",
    toastSummaryCopied: "✅ 已複製分析摘要，可直接貼上 WhatsApp / Teams 討論",
    toastLinkCopied: "🔗 已複製分享連結，對方打開即見相同語言與模擬狀態",
    toastCopyFail: "複製失敗，請手動選取複製",
    summaryHeaderFiedler: "🧭 【做好領導 LeadWell｜團隊環境優化摘要】",
    summaryHeaderSLT: "🧭 【做好領導 LeadWell｜動態帶教策略摘要】",
    summaryFooter: "— 由「做好領導｜LeadWell」(MIT License) 生成",

    scopeSummary: "📘 工具定位、理論背景與合規邊界說明（點擊展開）",
    scopePosLabel: "工具定位：",
    scopePosText: "本工具為任務與團隊層級的互動管理決策輔助器，兼容經典管理學課程與現代管理能力框架（CMI / ICPM 術語雙軌對照），依據 MIT License 開源授權，僅供教育與自我反思用途，不得作為正式人事決策依據。",
    scopeLimitsLabel: "理論邊界、非 AI 聲明與安全設計：",
    scopeLimits: [
      { strong: "純規則運算（非 AI 聲明）：", text: "本工具僅執行預先編寫的固定規則與查表邏輯，不包含、不呼叫亦不依賴任何人工智能（AI）或機器學習模型。" },
      { strong: "Fiedler 權變模型與簡化量表邊界：", text: "Fiedler 原理論（1960s）假設風格相對固定，本工具僅將其作為快速診斷透鏡而非性格定論；5 題精簡版評估旨在兼顧互動流暢度，結果僅供方向性參考。" },
      { strong: "動機與決策理論橋樑（啟發式整合）：", text: "後端處方結合 Path-Goal、變革型領導、Herzberg 雙因素理論及 Vroom VIE 期望理論概念，並融入 Kahneman System 2 認知偏誤防呆，屬於實務導向的行動建議整合。" },
      { strong: "保安與私隱設計（Strict CSP & Zero-Data-Retention）：", text: "所有檔案分離部署並啟用嚴格內容安全政策（禁止內聯腳本與外部載入），於瀏覽器本地運算，不收集、不儲存亦不外傳任何個人資料。" }
    ],
    thFramework: "理論框架",
    thRole: "本工具角色",
    thLogic: "核心管理邏輯",
    scopeTable: [
      ["Fiedler 權變模型", "前端診斷（路線 A）", "以 LPC 辨識核心取向，透過微調「關係、結構、職權」三大情境因素或重新配對角色提升績效。"],
      ["Hersey-Blanchard SLT / SLII", "前端診斷（路線 B）", "按個別下屬在特定任務的能力與意願（R1–R4），動態切換 S1–S4 領導風格。"],
      ["Path-Goal ＋ VIE 期望理論", "後端執行與排障處方", "透過 SOP 導航與排除工作障礙，提升下屬完成任務的期望值（Expectancy）與目標清晰度。"],
      ["變革型領導 ＋ Herzberg 雙因素", "後端信任與激勵處方", "先修復關係與環境保健因素消除不滿，再以願景激勵、智力激發與授權護欄點燃高階動力。"]
    ]
  },

  en: {
    htmlLang: "en",
    pageTitle: "LeadWell | Situational Leadership Interactive Compass",
    appTitle: "🧭 LeadWell",
    appSubtitle: "An interactive decision aid to help managers adapt their approach to team dynamics and member readiness",

    entryBadge: "Step 1: Choose Your Starting Point",
    entryTitle: "How would you like to elevate team performance today?",
    entrySubtitle: "Both approaches complement each other—you can switch and explore either simulator anytime:",
    routeFAria: "Enter Track A: Team Environment and Role Alignment Simulator",
    routeFTag: "Track A | Team Environment & Role Alignment",
    routeFTitle: "Leverage my core management style and optimize the team environment for better results",
    routeFDesc: "Ideal when taking over a team, clarifying roles and authority, or testing how stronger trust and clearer goals lift performance.",
    routeSAria: "Enter Track B: Adaptive Coaching and Delegation Simulator",
    routeSTag: "Track B | Adaptive Coaching & Delegation",
    routeSTitle: "Flex my coaching and delegation approach to match a team member's readiness",
    routeSDesc: "Ideal for 1-on-1 coaching or assigning new tasks, matching tailored support or delegation steps to the person's current readiness.",

    fqBadge: "Track A | Management Style & Team Environment",
    fqTitle1: "1. Identify Your Core Management Orientation",
    fqSub1: "Think of a past or current colleague you found most challenging to work with, and rate them intuitively on these 5 scales (1 to 8):",
    lpcExplainTitle: "💡 Scoring Guide & Objective Reflection",
    lpcExplainBody: "These items reflect your natural priority under pressure: a more generous rating of a challenging colleague (higher total score) points to a Relationship-Oriented style focused on team harmony, while a stricter rating (lower total score) points to a Task-Oriented style focused on execution standards. Reflect on overall collaboration rather than a single recent friction point.",
    demoBtn: "⚡ Load Sample Data (Task-Oriented × Developing Team)",
    lpcError: "Please complete all 5 rating items (highlighted in red) so the tool can map your orientation accurately.",
    fqTitle2: "2. Assess Your Current Team Environment",
    fqSub2: "Defaults to a typical transitional team (Developing Trust / High Clarity / Strong Authority). Adjust to match your reality, or toggle live on the chart next:",
    qRelLabel: "Factor 1: Manager–Team Relations (Level of mutual trust and cooperation)",
    qRelGood: "Good (High trust & smooth collaboration)",
    qRelPoor: "Developing (Trust still being built)",
    qStrLabel: "Factor 2: Task Clarity (How well-defined the goals, steps, and standards are)",
    qStrHigh: "High (Clear goals & defined workflows)",
    qStrLow: "Low (Exploratory & ambiguous)",
    qPowLabel: "Factor 3: Management Authority (Your formal influence over resources, reviews, and decisions)",
    qPowStrong: "Strong (Full formal authority)",
    qPowWeak: "Weak (Cross-functional / limited formal authority)",
    fqSubmit: "View Performance Curve & Action Plan →",

    lpcItems: [
      { left: "Guarded (1)", right: "Open (8)", aria: "Item 1: Communication openness" },
      { left: "Unfriendly (1)", right: "Friendly (8)", aria: "Item 2: Friendliness" },
      { left: "Impatient (1)", right: "Patient (8)", aria: "Item 3: Patience" },
      { left: "Untrustworthy (1)", right: "Trustworthy (8)", aria: "Item 4: Trustworthiness" },
      { left: "Tense (1)", right: "Relaxed (8)", aria: "Item 5: Composure" }
    ],

    sharedNotice: "🔗 You are viewing a shared diagnostic snapshot (restored from URL parameters only—no data is stored).",
    frBadge: "Track A Report | Team Environment Simulator",
    frChartTitle: "📈 Team Performance Curve (Toggle switches below to see how environmental shifts affect output)",
    legendTask: "━━ Task-Oriented",
    legendRel: "┄┄ Relationship-Oriented",
    mobileHintFiedler: "👆 Swipe left or right to view all Octants I–VIII clearly",
    svgFiedlerAria: "Interactive team environment and expected performance curve",
    svgZoneFav: "Favorable (I–III)",
    svgZoneMod: "Moderate (IV–VI)",
    svgZoneUnfav: "Challenging (VII–VIII)",
    svgYAxisFiedler: "Expected Team Output",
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
    svgOctLegend: "Order: Relations (Good/Poor) / Task Clarity (High/Low) / Authority (Strong/Weak)",
    swRelTitle: "1. Manager–Team Relations",
    swGood: "Good",
    swPoor: "Developing",
    swStrTitle: "2. Task Clarity",
    swHigh: "High",
    swLow: "Low",
    swPowTitle: "3. Management Authority",
    swStrong: "Strong",
    swWeak: "Weak",
    fallbackTitle: "🔀 What if the real-world team environment cannot be changed right now?",
    fallbackItems: [
      { strong: "Re-align Task Ownership: ", text: "When organizational structure or client constraints are fixed, empower a deputy or senior lead whose natural style fits the current environment." },
      { strong: "Build Individual Readiness First: ", text: "Switch to Track B to coach key contributors from R1/R2 to R3/R4, then revisit team trust and structure." },
      { strong: "Favor Incremental Adjustments: ", text: "Forcing abrupt authority or workflow overhauls often triggers resistance; steady, phased improvements are usually more sustainable." }
    ],

    fiedlerStyles: {
      taskTitle: "Core Management Orientation: Task-Oriented",
      taskDesc: "You prioritize execution clarity, efficiency, and goal delivery. Your decisive style shines in Favorable (I–III) or urgent Challenging (VII–VIII) situations.",
      relTitle: "Core Management Orientation: Relationship-Oriented",
      relDesc: "You prioritize trust, psychological safety, and collaborative alignment. Your bridge-building strengths drive peak results in Moderate (IV–VI) situations.",
      scoreSuffix: (score) => ` (Score: ${score}/40)`,
      noScoreSuffix: ""
    },
    zones: { fav: "Favorable", mod: "Moderate", unfav: "Challenging" },
    fiedlerBanner: {
      optTitle: (num, zone) => `✨ Current Position: Octant ${num} (${zone}) — Peak Performance Zone`,
      modTitle: (num, zone) => `💡 Current Position: Octant ${num} (${zone}) — High Upside Potential`,
      optTask: "Your task focus and decisiveness align closely with this environment. Maintain clear cadence and protect execution momentum.",
      optRel: "Your interpersonal diplomacy is the exact catalyst needed in this moderate environment to align stakeholders and unlock steady output.",
      modTask: "Try toggling 'Manager–Team Relations' above from Developing to Good (or raising Clarity/Authority)—watch the marker leap into the Favorable peak (I–III).",
      modRel: "Try toggling the switches above: in Favorable zones (I–III), loosening rigid structure encourages autonomy; in Challenging zones (VII–VIII), building trust or clarity shifts you straight into your Moderate peak (IV–VI).",
      srAnnounce: (num, zone, isOpt) => `Switched to Octant ${num}, ${zone}, ${isOpt ? "Peak Performance Zone" : "High Upside Potential"}`
    },
    octantExamples: {
      good_high_strong: "🏢 Real-World Scenario (Octant I): A respected department head leading a seasoned team through a standardized quarterly audit with full budget and sign-off authority.",
      good_high_weak: "🏢 Real-World Scenario (Octant II): A well-liked project manager coordinating cross-functional peers on a clear SOP rollout without direct line authority.",
      good_low_strong: "🏢 Real-World Scenario (Octant III): A trusted director guiding an exploratory digital pilot with no preset playbook, backed by full executive sponsorship.",
      good_low_weak: "🏢 Real-World Scenario (Octant IV): Chair of a voluntary cross-departmental committee—strong rapport, open-ended charter, and no formal hierarchy.",
      poor_high_strong: "🏢 Real-World Scenario (Octant V): Newly appointed manager stepping into a structured, well-oiled operation; you hold formal power, but team trust is still forming.",
      poor_high_weak: "🏢 Real-World Scenario (Octant VI): Assigned to chase compliance checklists from another division where workflows are clear, rapport is cool, and formal authority is limited.",
      poor_low_strong: "🏢 Real-World Scenario (Octant VII): Incident lead brought into an urgent disruption with low morale and unclear protocols, granted emergency command authority to stabilize operations.",
      poor_low_weak: "🏢 Real-World Scenario (Octant VIII): Ad-hoc crisis task force of unfamiliar stakeholders facing an undefined problem with no single formal boss—requires rapid task structuring first."
    },
    fiedlerPlaybooks: {
      poorRel: {
        tag: "Action Plan | Building Mutual Trust & Psychological Safety",
        title: "How to shift Manager–Team Relations from Developing to Good",
        items: [
          { strong: "Listen Before Rewriting Rules: ", text: "In early or high-pressure stages, acknowledge team friction first to reduce defensiveness and uncertainty." },
          { strong: "Hold Brief 1-on-1 Check-Ins: ", text: "Spend 15 minutes with key team members to understand their daily bottlenecks and career goals." },
          { strong: "Build Credibility Through Action: ", text: "Step up to resolve one long-standing cross-team roadblock for them—tangible backing earns trust fastest." }
        ]
      },
      lowStrOrPow: {
        tag: "Action Plan | Clarifying Goals & Removing Execution Bottlenecks",
        title: "How to raise Task Clarity and bridge limited formal authority",
        items: [
          { strong: "Break Down Measurable Milestones: ", text: "Divide ambiguous objectives into 3 concrete checkpoints with clear acceptance criteria so staff know effort leads to success." },
          { strong: "Clear External Roadblocks Early: ", text: "Identify cross-departmental approvals or resource gaps and resolve them at the management level." },
          { strong: "Build Alignment Through Co-Creation: ", text: "When formal authority is limited, co-design timelines with stakeholders so commitment comes from shared ownership." }
        ]
      },
      optimal: {
        tag: "Action Plan | Sustaining Intrinsic Drive & Growth",
        title: "Your environment is aligned—how to unlock next-level team potential",
        items: [
          { strong: "Connect Deliverables to Purpose: ", text: "Highlight the broader business impact behind daily tasks to strengthen team ownership and pride." },
          { strong: "Create Room for Process Innovation: ", text: "Invite experienced members to streamline legacy workflows and pilot safe improvements." }
        ]
      }
    },

    sqBadge: "Track B | Member Task Readiness",
    sqTitle: "Assess this team member's readiness for ONE specific task",
    sqSub: "Readiness varies by task—the same person may be highly autonomous on routine work yet need close guidance on a new project:",
    sltBiasTitle: "💡 Objective Assessment Tip",
    sltBiasBody: "Evaluate readiness strictly for this specific task—avoid assuming strong performance in one area automatically applies everywhere, or letting a single recent slip overshadow proven capability.",
    qAbilityLabel: "1. Task Capability: Do they already have the skills, knowledge, and experience required?",
    qAbilityNo: "Developing (Still learning the task)",
    qAbilityYes: "Capable (Demonstrated task competence)",
    qWillingLabel: "2. Confidence & Motivation: How willing and confident are they to take ownership of this task?",
    qWillingNo: "Cautious / Variable (Needs confidence or motivation)",
    qWillingYes: "Committed & Confident (Proactive and eager)",
    sqSubmit: "View Coaching Style Match & Action Plan →",

    srBadge: "Track B Report | Adaptive Coaching & Delegation",
    srChartTitle: "🎯 Coaching Style 4-Quadrant Matrix (Drag the slider or click R1–R4 to see your focus shift)",
    mobileHintSLT: "👆 Swipe left or right to inspect the full 4-quadrant trajectory",
    svgSLTAria: "Interactive adaptive coaching 4-quadrant matrix",
    svgYAxisSLT: "Relationship Behavior (Support & Dialogue)",
    svgXAxisSLT: "Task Behavior (Direction & Structure)",
    svgS3Title: "S3 Participating / Supporting",
    svgS3Axes: "Low Task × High Relationship",
    svgS3Match: "Matches R3: Capable, Variable Confidence",
    svgS2Title: "S2 Selling / Coaching",
    svgS2Axes: "High Task × High Relationship",
    svgS2Match: "Matches R2: Developing Skill, Eager",
    svgS4Title: "S4 Delegating",
    svgS4Axes: "Low Task × Low Relationship",
    svgS4Match: "Matches R4: High Capability & Confidence",
    svgS1Title: "S1 Telling / Directing",
    svgS1Axes: "High Task × Low Relationship",
    svgS1Match: "Matches R1: Early Learning Stage",
    sliderTitle: "🚀 Readiness Growth Slider (Drag to simulate development)",
    sliderAria: "Drag to simulate member readiness growth from R1 to R4",
    sliderLabel: (stage, code) => `Current: ${stage} → ${code}`,
    tickR1: "R1 Starter",
    tickR2: "R2 Explorer",
    tickR3: "R3 Capable",
    tickR4: "R4 Autonomous",
    stageBtnR1Top: "R1 Starter",
    stageBtnR1Sub: "→ S1 Directing",
    stageBtnR2Top: "R2 Explorer",
    stageBtnR2Sub: "→ S2 Coaching",
    stageBtnR3Top: "R3 Capable",
    stageBtnR3Sub: "→ S3 Supporting",
    stageBtnR4Top: "R4 Autonomous",
    stageBtnR4Sub: "→ S4 Delegating",

    sltStages: {
      R1: {
        styleCode: "S1",
        headline: "Recommended Style: S1 Telling / Directing — Matches R1 Starter",
        subdesc: "High Task × Low Relationship: The team member is new to this specific task and benefits most from clear steps and structured guidance.",
        actionTitle: "Core Focus: Clarify Roles, Sequence Steps, Build Early Wins",
        actionDesc: "Define exact expectations (what, how, when), avoid vague instructions, and use frequent, encouraging check-ins to build baseline competence.",
        example: "🏢 Real-World Scenario (R1): A newly hired coordinator using an approval workflow for the first time—unsure where to click and worried about mistakes, needing clear walkthroughs and checklists.",
        pbTag: "Action Plan | Clear Navigation & Early Confidence",
        pbTitle: "How to accelerate onboarding and build early confidence",
        pbItems: [
          { strong: "Provide Templates & Checklists: ", text: "Share one strong reference example and a step-by-step checklist so they know they can execute accurately." },
          { strong: "Remove Operational Roadblocks: ", text: "Ensure system access, tools, and point-of-contact names are ready on Day 1." },
          { strong: "Use Short Feedback Loops: ", text: "Break deliverables into 2–3 day checkpoints and recognize accurate completion right away." }
        ],
        srAnnounce: "Switched to R1 Starter, recommended style S1 Telling Directing"
      },
      R2: {
        styleCode: "S2",
        headline: "Recommended Style: S2 Selling / Coaching — Matches R2 Explorer",
        subdesc: "High Task × High Relationship: Enthusiastic and eager to contribute, while still building technical mastery—combine clear teaching with strong encouragement.",
        actionTitle: "Core Focus: Two-Way Dialogue, Explain the 'Why', Sustain Energy",
        actionDesc: "Explain not just how to execute, but why decisions matter. Invite questions and reinforce initiative as skills solidify.",
        example: "🏢 Real-World Scenario (R2): An energetic junior analyst eager to take on client decks but still missing technical edge cases—needs structured review paired with active encouragement.",
        pbTag: "Action Plan | Supportive Coaching & Skill Reinforcement",
        pbTitle: "How to convert enthusiasm into reliable competence",
        pbItems: [
          { strong: "Affirm Effort Before Correcting: ", text: "When errors happen, recognize their initiative first, then walk through the root cause together." },
          { strong: "Offer Safe Stretch Practice: ", text: "Assign bounded, low-risk tasks they can lead while you observe and provide timely micro-feedback." },
          { strong: "Link Mastery to Growth: ", text: "Highlight how building this capability directly supports their career progression and team impact." }
        ],
        srAnnounce: "Switched to R2 Explorer, recommended style S2 Selling Coaching"
      },
      R3: {
        styleCode: "S3",
        headline: "Recommended Style: S3 Participating / Supporting — Matches R3 Capable Contributor",
        subdesc: "Low Task × High Relationship: Fully capable of doing the work, yet experiencing temporary self-doubt, fatigue from routine tasks, or unclear purpose.",
        actionTitle: "Core Focus: Step Back from Micromanaging, Co-Decide, Reignite Drive",
        actionDesc: "Stop instructing how to do the job. Ask instead: 'What options do you recommend?' Share decision ownership to restore confidence.",
        example: "🏢 Real-World Scenario (R3): A seasoned specialist with solid technical skills who hesitates before leading their first executive presentation or feels disengaged by repetitive reporting.",
        pbTag: "Action Plan | Shared Decision-Making & Re-Engagement",
        pbTitle: "How to re-energize capable team members",
        pbItems: [
          { strong: "Connect Work to Meaningful Outcomes: ", text: "Link their deliverables to broader team goals so the work feels purposeful again." },
          { strong: "Co-Design the Approach: ", text: "Ask them to propose two options and lead the choice, reinforcing psychological ownership." },
          { strong: "Reinforce Confidence Through Track Record: ", text: "Point to specific past wins to counter self-doubt and signal your steady backing." }
        ],
        srAnnounce: "Switched to R3 Capable, recommended style S3 Participating Supporting"
      },
      R4: {
        styleCode: "S4",
        headline: "Recommended Style: S4 Delegating — Matches R4 Autonomous Performer",
        subdesc: "Low Task × Low Relationship Intervention: High competence paired with strong self-motivation and reliability—a core pillar of your team.",
        actionTitle: "Core Focus: Full Delegation, Clear Guardrails, Innovation Autonomy",
        actionDesc: "Hand over end-to-end ownership of execution and decisions. Align on outcomes and guardrails periodically without over-directing.",
        example: "🏢 Real-World Scenario (R4): An experienced senior lead who knows the business inside-out and self-corrects proactively—needs clear KPIs and delegation boundaries to deliver.",
        pbTag: "Action Plan | Full Delegation & Governance Guardrails",
        pbTitle: "Delegation ≠ Neglect — How to stretch top performers safely",
        pbItems: [
          { strong: "Empower Workflow Innovation: ", text: "Encourage them to rethink legacy processes or spearhead cross-functional improvement pilots." },
          { strong: "Set Clear Delegation Guardrails: ", text: "Define outcome KPIs, budget limits, and escalation triggers upfront so autonomy stays aligned." },
          { strong: "Multiply Impact via Mentoring: ", text: "Invite them to mentor R1/R2 colleagues and showcase their wins to senior leadership." }
        ],
        srAnnounce: "Switched to R4 Autonomous, recommended style S4 Delegating"
      }
    },

    btnBackHome: "← Back to Home",
    btnTrySLT: "Try Track B (Adaptive Coaching) →",
    btnTryFiedler: "Try Track A (Team Environment) →",
    btnCopySummary: "📋 Copy Summary",
    btnCopyLink: "🔗 Copy Shareable Link",

    toastDemoLoaded: "⚡ Loaded sample data (Task-Oriented × Developing Team)—click below to view results",
    toastSummaryCopied: "✅ Summary copied—ready to paste into Teams / Slack / WhatsApp",
    toastLinkCopied: "🔗 Shareable link copied—recipients open the exact same language & state",
    toastCopyFail: "Copy failed—please select and copy manually",
    summaryHeaderFiedler: "🧭 [LeadWell | Team Environment Summary]",
    summaryHeaderSLT: "🧭 [LeadWell | Adaptive Coaching Summary]",
    summaryFooter: "— Generated by LeadWell (MIT License)",

    scopeSummary: "📘 Tool Scope, Theoretical Background & Governance Boundaries (Expand)",
    scopePosLabel: "Tool Scope: ",
    scopePosText: "A standalone interactive decision aid for task- and team-level leadership, bridging classic academic coursework with executive competency terminology (CMI / ICPM dual-track labels). Open-sourced under the MIT License for educational and self-reflection use only—not for formal HR decision-making.",
    scopeLimitsLabel: "Theoretical Boundaries, Non-AI Declaration & Security Design:",
    scopeLimits: [
      { strong: "Deterministic Non-AI Tool: ", text: "Executes solely predefined static rules and lookup tables; does not incorporate, invoke, or rely on any Artificial Intelligence (AI) or machine learning models." },
      { strong: "Fiedler Model & Streamlined Scale Scope: ", text: "Fiedler's original model (1960s) assumed relatively fixed styles; this tool uses it as a rapid diagnostic lens rather than a permanent label. The 5-item scale optimizes interactive flow for directional guidance only." },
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

Object.freeze(window.APP_LOCALES);
