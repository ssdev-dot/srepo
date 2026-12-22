/* 《暮色偵探社》教學案資料包
   真相先行：Case Truth 鎖定，AI／對白只可喺知識邊界內演出，唔可改真相。
   垂直切片用預寫對白模擬證人（標示於 README），唔係即時 AI 生成。 */
window.CASE_DATA = {
  id: "tutorial-umbrella",
  title: "唔見咗嘅黃昏傘",
  chapter: "第一章・黃昏開張（教學案）",
  minutes: "5–8 分鐘",
  brief: "茶餐廳老闆娘珍姐把橙色黃昏傘，喺黃昏最忙嗰陣唔見咗。有人話見到修理師傅阿強拎住把傘去後巷。係偷，定係另有原因？",
  client: "珍姐（茶餐廳老闆娘）",
  place: "珍記茶餐廳門口＋後巷",
  truth: {
    culpritId: "keung",
    methodId: "borrow-cover",
    motiveId: "prevent-short",
    summary: "阿強見招牌漏水滴落電箱，怕短路出事，借咗珍姐把黃昏傘遮住電箱，留低字條；字條被風吹入花盆濕爛。小美喺後巷影到佢，以為佢偷傘。"
  },
  characters: [
    { id:"jan", name:"珍姐", role:"委託人・茶餐廳老闆娘", color:"#e8843c",
      desc:"把傘係亡夫送嘅生日禮物，唔見咗好心急。",
      knowledge:"知傘放傘架時間、店內CCTV；唔知招牌漏水幾嚴重。",
      topics:[
        { id:"jan-what", label:"案發經過", lines:[["jan","六點十分我把傘放入傘架，仲抹乾先。"],["jan","六點九個字忙完出嚟，把傘唔見咗，傘架得返一灘水。"],["cat","珍姐講嘅係事實，記低時間：18:10 放傘，18:45 發現唔見。"]], statement:"jan-none" },
        { id:"jan-umbrella", label:"把傘有咩特別", lines:[["jan","橙色傘面，傘骨刻住『珍』字。"],["jan","係我老公送嘅，唔值錢，但我好珍惜。"]] },
        { id:"jan-cctv", label:"店入面有冇鏡頭", lines:[["jan","櫃檯上面有個舊鏡頭，影住門口同傘架。"],["jan","我唔識撳，你自己睇啦。"]], gives:"cctv" }
      ]},
    { id:"keung", name:"阿強", role:"修理師傅", color:"#3c7de8",
      desc:"成日幫珍記整水電，唔多出聲。",
      knowledge:"知自己借傘遮電箱同留字條；怕珍姐誤會，一直唔敢講。",
      topics:[
        { id:"keung-what", label:"案發經過", lines:[["keung","我成晚喺後巷整招牌，冇掂過把傘。"],["cat","佢講呢句嗰陣，望住地下。可能有嘢隱瞞。"]], statement:"keung-none" },
        { id:"keung-sign", label:"招牌整成點", lines:[["keung","招牌條水喉裂咗，滴到正一正。"],["keung","下面就係電箱……入水會短路，唔係講笑。"]] },
        { id:"keung-jan", label:"同珍姐熟唔熟", lines:[["keung","珍姐成日請我飲凍檸茶。"],["keung","佢把傘……佢好寶貝，我知㗎。"]] }
      ]},
    { id:"mei", name:"小美", role:"學生・目擊者", color:"#9b59d0",
      desc:"放學經過後巷，話見到有人拎傘。",
      knowledge:"18:35 喺後巷見阿強撐住橙傘，影咗相；冇睇清佢做緊乜。",
      topics:[
        { id:"mei-what", label:"案發經過", lines:[["mei","我見到佢拎住把橙傘，喺後巷跑走咗！"],["cat","「跑走」呢個講法，要核對清楚。"]], statement:"mei-run" },
        { id:"mei-photo", label:"你影咗相？", lines:[["mei","影咗一張，唔係好清……你睇下。"],["cat","相入面把傘嘅位置，好重要。"]], gives:"photo" },
        { id:"mei-why", label:"點解行後巷", lines:[["mei","補習班喺後面，貪快囉。"],["mei","嗰陣天開始黑，我有啲驚，先亂諗。"]] }
      ]}
  ],
  evidence: [
    { id:"footprint", icon:"👣", name:"傘架濕腳印", type:"痕跡", source:"搜證・傘架", desc:"濕腳印由傘架伸向後巷，靴紋深，係工地靴。", key:false },
    { id:"leak", icon:"💧", name:"漏水招牌", type:"地點", source:"搜證・招牌", desc:"招牌水喉裂開，水一滴一滴落正下方。", key:false },
    { id:"note", icon:"📝", name:"濕爛字條", type:"證物", source:"搜證・花盆", desc:"花盆入面半張濕字條：「借傘遮電箱，一陣還——強」。", key:true },
    { id:"powerbox", icon:"⚡", name:"電箱水漬", type:"地點", source:"搜證・電箱", desc:"電箱頂有新鮮水漬同膠布痕，旁邊仲滴緊水。", key:false },
    { id:"boot", icon:"🥾", name:"靴底泥紋", type:"痕跡", source:"搜證・工具袋", desc:"阿強工具袋旁工地靴，靴紋同傘架濕腳印吻合。", key:false },
    { id:"umbrella", icon:"☂️", name:"黃昏傘・藍油漬", type:"證物", source:"搜證・後巷招牌下", desc:"橙傘企喺招牌同電箱之間，傘面沾咗招牌藍油漆。", key:true },
    { id:"cctv", icon:"📹", name:"CCTV截圖 18:22", type:"時間", source:"盤問・珍姐", desc:"18:22 阿強拎傘行向後巷，冇離開過大廈範圍。", key:true },
    { id:"photo", icon:"📷", name:"小美手機相", type:"地點", source:"盤問・小美", desc:"18:35 後巷：阿強企定，橙傘遮住招牌下方，冇跑。", key:true }
  ],
  hotspots: [
    { id:"hs-stand", x:119, y:262, label:"傘架", gives:"footprint", text:"傘架空咗，地下有濕腳印伸向後巷。" },
    { id:"hs-sign", x:345, y:128, label:"招牌漏水", gives:"leak", text:"招牌水喉裂咗，水滴滴落下面。" },
    { id:"hs-pot", x:205, y:262, label:"花盆", gives:"note", text:"花盆泥面有半張濕字條，畀風吹入嚟嘅。" },
    { id:"hs-box", x:430, y:215, label:"電箱", gives:"powerbox", text:"電箱頂有水漬，漏水就滴喺佢正上方。" },
    { id:"hs-tools", x:520, y:262, label:"工具袋", gives:"boot", text:"工具袋旁對工地靴，靴紋好眼熟。" },
    { id:"hs-alley", x:652, y:196, label:"後巷招牌下", gives:"umbrella", text:"把橙傘喺度！企喺招牌同電箱之間，傘面有藍油漬。" }
  ],
  statements: [
    { id:"keung-none", speaker:"keung", text:"「我成晚喺後巷整招牌，冇掂過把傘。」",
      breaks:{ note:"物件", umbrella:"物件", cctv:"時間" },
      reveal:[["keung","……係我借嘅。招牌漏水滴落電箱，我驚短路，先拎把傘遮住。"],["keung","我留咗字條，點知唔見咗。我唔敢講，驚珍姐以為我偷。"]] },
    { id:"mei-run", speaker:"mei", text:"「我見到佢拎住把橙傘，喺後巷跑走咗！」",
      breaks:{ photo:"地點", cctv:"地點" },
      reveal:[["mei","相入面佢企定喺度……把傘遮住啲乜咁。"],["mei","對唔住，我太驚，睇錯咗。"]] },
    { id:"jan-none", speaker:"jan", text:"「把傘一直喺傘架，冇人借過。」",
      breaks:{ note:"動機", cctv:"時間" },
      reveal:[["jan","原來佢留咗字條……畀風吹走咗。"],["jan","阿強呢個人，幫人又唔出聲。"]] }
  ],
  timeline: [
    { id:"t1", time:"18:10", text:"珍姐把傘放入傘架" },
    { id:"t2", time:"18:18", text:"招牌漏水滴落電箱" },
    { id:"t3", time:"18:22", text:"阿強借傘遮電箱、留字條" },
    { id:"t4", time:"18:35", text:"小美喺後巷影到阿強" },
    { id:"t5", time:"18:45", text:"珍姐發現傘唔見、委託偵探社" }
  ],
  graphNodes: [
    { id:"keung", label:"阿強", x:110, y:70, kind:"人" },
    { id:"jan", label:"珍姐", x:110, y:210, kind:"人" },
    { id:"mei", label:"小美", x:760, y:70, kind:"人" },
    { id:"note", label:"濕字條", x:330, y:60, kind:"證物" },
    { id:"umbrella", label:"黃昏傘", x:470, y:150, kind:"證物" },
    { id:"leak", label:"漏水招牌", x:650, y:210, kind:"地點" },
    { id:"powerbox", label:"電箱", x:470, y:250, kind:"地點" },
    { id:"photo", label:"手機相", x:760, y:210, kind:"證物" }
  ],
  graphKeyEdges: [
    ["keung","note","寫低"], ["note","umbrella","借用說明"], ["leak","powerbox","滴水落"],
    ["umbrella","powerbox","遮住"], ["photo","keung","影到"], ["jan","umbrella","擁有"]
  ],
  conclusion: {
    who: [ ["keung","阿強借傘"], ["mei","小美拎傘"], ["jan","珍姐收起"], ["passerby","路人偷傘"] ],
    method: [ ["borrow-cover","借傘遮電箱"], ["steal-sell","偷傘去賣"], ["mistake","拎錯傘"], ["prank","藏傘惡作劇"] ],
    motive: [ ["prevent-short","怕短路，唔想嚇珍姐"], ["greedy","貪心佔有"], ["revenge","報復珍姐"], ["fun","貪玩"] ],
    human: [ ["private","私下講明，阿強道歉"], ["public","當眾大聲揭穿"], ["silent","唔講真相，淨還傘"] ]
  },
  hints: {
    search: ["去門口同後巷睇下，發光嘅位置可以搜證。", "花盆、傘架、招牌下面，都有嘢睇。", "花盆入面有字條；招牌漏水正滴落電箱；把傘喺後巷招牌下。"],
    ask: ["三位證人都問下「案發經過」。", "珍姐有CCTV，小美影咗相，記得問。", "阿強話冇掂過傘，但佢知招牌漏水有幾危險。"],
    confront: ["揀一句證詞，再揀證據卡指出矛盾。", "字條、CCTV、手機相、傘面藍油漬最關鍵。", "用字條拆阿強同珍姐，用手機相拆小美「跑走」講法。"],
    timeline: ["由珍姐放傘開始排。", "漏水喺借傘之前；影相喺借傘之後。", "次序：放傘→漏水→借傘留字條→影相→發現唔見。"],
    graph: ["將人物同證物連起嚟。", "阿強—字條—黃昏傘係一條鏈；漏水招牌—電箱—黃昏傘係另一條。", "關鍵邊：阿強寫字條、字條講借傘、招牌滴水落電箱、傘遮電箱、手機相影到阿強、珍姐擁有把傘。"],
    conclude: ["邊個借傘、點解借，證據已經講晒。", "關鍵證據揀字條、CCTV、手機相、傘面藍油漬。", "阿強借傘遮漏水電箱，怕短路又唔想嚇親珍姐。"]
  },
  epilogue: "阿強親手還傘兼道歉，珍姐請佢飲凍檸茶，仲叫佢幫手整好條水喉。小美刪咗帖文，改咗一句：「後巷有個好人。」黃昏傘返到傘架，傘面多咗一點藍，像暮色入面嘅星。"
};
