/* 《暮色偵探社》教學案資料包
   真相先行：Case Truth 鎖定，AI／對白只可喺知識邊界內演出，唔可改真相。
   垂直切片用預寫對白模擬證人（標示於 README），唔係即時 AI 生成。 */
const TUTORIAL_CASE = {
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

/* 《茶餐廳凍檸茶之謎》正式案 1（計劃 5.4 難度曲線：只加一個新機制——時間線／時間區間）
   4 證人、10 證據（7 關鍵＋2 輔助＋1 紅鯡魚）、4 句可拆矛盾、7 個時間區間事件。
   真相鎖定：CCTV 慢 12 分鐘；阿玲 18:05 已拍卡上巴士，18:14 拎茶嘅唔係佢。
   昌哥怕新一批檸檬唔夠酸被退貨，借後備圍裙入廚房拎走陳伯杯走甜凍檸茶試味，
   空杯藏入檸檬箱底。阿傑外賣袋茶漬係佢自己杯茶，紅鯡魚可解釋。 */
const CASE1 = {
  id: "case1-lemon-tea",
  title: "茶餐廳凍檸茶之謎",
  chapter: "第一章・黃昏開張（正式案 1）",
  minutes: "12–15 分鐘",
  difficulty: "難度 ★★☆・新機制：時間區間",
  brief: "珍姐預留畀熟客陳伯嘅走甜凍檸茶，喺雪櫃唔見咗。CCTV 18:02 影到兼職阿玲拎走杯茶，但阿玲話嗰陣佢一早放咗工。邊個講大話，定係時間出錯？",
  client: "珍姐（茶餐廳老闆娘）",
  place: "珍記茶餐廳廚房＋後門",
  opening: [["cat","暮探，今次要睇時間。CCTV 寫 18:02，但阿玲話佢嗰陣唔喺度。"],["hero","時間可以講大話。逐個區間對清楚。"]],
  truth: {
    culpritId: "cheung",
    methodId: "taste-hide",
    motiveId: "fear-return",
    summary: "CCTV 個鐘慢咗 12 分鐘：畫面 18:02 其實係真實 18:14。阿玲 18:05 已拍卡上巴士，拎茶嘅唔係佢。檸檬供應商昌哥怕新一批檸檬唔夠酸、珍姐退貨，借後門後備圍裙入廚房，拎走陳伯杯走甜凍檸茶試味，飲完將空杯藏入檸檬箱底。阿傑外賣袋茶漬係佢自己嗰杯，唔關事。"
  },
  characters: [
    { id:"jan", name:"珍姐", role:"委託人・茶餐廳老闆娘", color:"#e8843c",
      desc:"杯茶係熟客陳伯預訂，走甜，貼咗名牌。",
      knowledge:"知沖茶同發現唔見嘅時間；一直以為 CCTV 時間準；唔知後備圍裙畀人借過。",
      topics:[
        { id:"jan1-what", label:"案發經過", lines:[["jan","五點九個字我沖好陳伯杯走甜凍檸茶，貼名入雪櫃。"],["jan","六點二十六分陳伯到，我開雪櫃，杯茶唔見咗。CCTV 18:02 影到阿玲拎走！"],["cat","記低兩個時間：17:48 入雪櫃，18:26 發現唔見。CCTV 時間要核對。"]], statement:"jan1-cctv" },
        { id:"jan1-apron", label:"後門掛住咩", lines:[["jan","後門掛住件後備圍裙，邊個入廚房幫手就著。"],["jan","咦，圍裙上面有檸檬汁漬……我今朝洗過㗎。"]], gives:"apron" },
        { id:"jan1-lemon", label:"檸檬供應點", lines:[["jan","昌哥送檸檬十年㗎啦。上星期嗰批唔夠酸，我話過佢兩句。"],["jan","佢嗰日好緊張，問咗我三次新嗰批得唔得。"]] }
      ]},
    { id:"ling", name:"阿玲", role:"兼職・侍應", color:"#3aa58c",
      desc:"放學嚟珍記做兼職，著綠色圍裙。",
      knowledge:"18:05 已拍卡上巴士去補習；早走咗十分鐘，怕珍姐鬧，初時唔敢講真放工時間。",
      topics:[
        { id:"ling-what", label:"案發經過", lines:[["ling","我六點十五分先離開茶餐廳，之後冇返過嚟。"],["ling","CCTV 影到嗰個唔係我！我冇拎過陳伯杯茶。"],["cat","佢講放工時間嗰陣，避開你目光。"]], statement:"ling-left" },
        { id:"ling-bus", label:"放工點走", lines:[["ling","……我搭巴士去補習。拍卡記錄喺手機，你睇啦。"],["cat","拍卡時間 18:05。如果 CCTV 18:02 係真，佢仲喺附近；要對清楚邊個鐘準。"]], gives:"bus" },
        { id:"ling-jan", label:"同珍姐關係", lines:[["ling","珍姐對我好好，成日留菠蘿油畀我。"],["ling","我點會偷陳伯杯茶……我驚佢唔信我。"]] }
      ]},
    { id:"kit", name:"阿傑", role:"外賣員", color:"#e85a7a",
      desc:"下午茶時段嚟珍記取外賣，袋上有茶漬。",
      knowledge:"18:10 先取餐離店；等餐嗰陣見過著圍裙嘅男人近雪櫃；袋上茶漬係自己杯茶倒瀉。",
      topics:[
        { id:"kit-what", label:"案發經過", lines:[["kit","我五點九個字拎外賣就走，冇掂過雪櫃杯茶。"],["cat","佢講時間講得好快，好似背出嚟。"]], statement:"kit-left" },
        { id:"kit-app", label:"取餐記錄", lines:[["kit","App 記錄？……顯示 18:10 先取餐。我記錯啫，唔係偷嘢。"],["kit","等餐嗰陣，我見過個著圍裙嘅男人喺雪櫃邊，唔係阿玲，係男人嚟。"]], gives:"app" },
        { id:"kit-stain", label:"袋上茶漬", lines:[["kit","袋上面啲茶漬？我自己杯凍檸茶倒瀉㗎，單都喺度。"],["cat","單據時間同金額對得上，茶漬有解釋。"]], gives:"stain" }
      ]},
    { id:"cheung", name:"昌哥", role:"檸檬供應商", color:"#c9a227",
      desc:"送檸檬畀珍記十年，怕珍姐退貨。",
      knowledge:"知自己借圍裙入廚房拎茶試味、空杯藏檸檬箱；怕講出嚟冇咗珍記生意。",
      topics:[
        { id:"cheung-what", label:"案發經過", lines:[["cheung","我送完檸檬五點五十分就走，冇入過廚房嗰邊。"],["cat","佢隻手有檸檬汁味，袖口濕咗一忽。"]], statement:"cheung-left" },
        { id:"cheung-lemon", label:"新一批檸檬", lines:[["cheung","新嗰批我親自揀，酸度一定夠。"],["cheung","珍姐上星期話唔夠酸……做供應商最怕退貨，十年街坊㗎。"]] },
        { id:"cheung-delivery", label:"送貨流程", lines:[["cheung","檸檬放後門，珍姐簽收，我就走。好簡單。"],["cheung","後門嗰邊我熟路，閉起眼都行到。"]] }
      ]}
  ],
  evidence: [
    { id:"fridge-label", icon:"🏷️", name:"雪櫃名牌貼紙", type:"痕跡", source:"搜證・雪櫃", desc:"「陳伯・走甜」名牌貼紙撕剩一半喺雪櫃格，杯連貼紙一齊唔見。", key:false },
    { id:"cctv-clock", icon:"🕐", name:"CCTV時鐘偏差", type:"時間", source:"搜證・CCTV螢幕", desc:"同一截圖：CCTV 顯示 18:02，牆上電子鐘顯示 18:14。CCTV 慢咗 12 分鐘。", key:true },
    { id:"lemon-box", icon:"🍋", name:"檸檬箱底空杯", type:"證物", source:"搜證・檸檬箱", desc:"檸檬箱底藏住空杯同飲管，杯身貼住「陳伯・走甜」半張貼紙。", key:true },
    { id:"backdoor-print", icon:"👣", name:"後門濕鞋印", type:"痕跡", source:"搜證・後門", desc:"後門濕鞋印係供應商安全鞋紋，由檸檬箱伸向廚房雪櫃。", key:false },
    { id:"delivery-note", icon:"🧾", name:"送貨單18:09簽收", type:"時間", source:"搜證・櫃檯", desc:"檸檬送貨單珍姐 18:09 簽收，昌哥簽名喺隔籬——佢嗰陣仲喺度。", key:true },
    { id:"parking", icon:"🚚", name:"貨車停車收據18:19", type:"時間", source:"搜證・後巷", desc:"昌哥貨車停車收據：18:19 先離開後巷停車位。", key:true },
    { id:"apron", icon:"🧥", name:"後備圍裙檸檬漬", type:"證物", source:"盤問・珍姐", desc:"後門後備圍裙今朝洗過，而家有新鮮檸檬汁漬，尺碼偏大。", key:true },
    { id:"bus", icon:"🚌", name:"阿玲巴士拍卡18:05", type:"時間", source:"盤問・阿玲", desc:"阿玲 18:05 喺巴士站拍卡上車，之後一直離開茶餐廳一帶。", key:true },
    { id:"app", icon:"📱", name:"阿傑取餐記錄18:10", type:"時間", source:"盤問・阿傑", desc:"外賣 App 顯示阿傑 18:10 先取餐；佢見過著圍裙嘅男人近雪櫃。", key:true },
    { id:"stain", icon:"🧋", name:"外賣袋茶漬（紅鯡魚）", type:"證物", source:"盤問・阿傑", desc:"阿傑袋上茶漬有自己杯凍檸茶單據對應，時間金額吻合，唔係陳伯嗰杯。", key:false }
  ],
  hotspots: [
    { id:"hs1-fridge", x:150, y:205, label:"雪櫃", gives:"fridge-label", text:"雪櫃格剩半張「陳伯・走甜」貼紙，杯茶唔見咗。" },
    { id:"hs1-cctv", x:330, y:105, label:"CCTV螢幕", gives:"cctv-clock", text:"等陣——CCTV 寫 18:02，牆上電子鐘寫 18:14。兩個鐘差 12 分鐘！" },
    { id:"hs1-lemon", x:520, y:268, label:"檸檬箱", gives:"lemon-box", text:"檸檬箱底有空杯同飲管，杯身仲貼住半張名牌！" },
    { id:"hs1-door", x:660, y:230, label:"後門", gives:"backdoor-print", text:"後門有濕鞋印，安全鞋紋，由檸檬箱行去雪櫃。" },
    { id:"hs1-counter", x:430, y:225, label:"櫃檯送貨單", gives:"delivery-note", text:"送貨單 18:09 簽收。邊個話自己 17:50 就走咗？" },
    { id:"hs1-alley", x:790, y:262, label:"後巷停車位", gives:"parking", text:"停車收據跌咗喺度：貨車 18:19 先走。" }
  ],
  statements: [
    { id:"jan1-cctv", speaker:"jan", text:"「CCTV時間一向準，18:02拎茶嗰個一定係阿玲。」",
      breaks:{ "cctv-clock":"時間區間", bus:"時間區間" },
      reveal:[["jan","CCTV 慢咗 12 分鐘？！咁畫面 18:02 其實係 18:14……"],["jan","阿玲 18:05 已經上咗巴士，拎茶嗰個唔係佢。我錯怪佢啦。"]] },
    { id:"ling-left", speaker:"ling", text:"「我18:15先離開茶餐廳，之後冇返過嚟。」",
      breaks:{ bus:"時間區間" },
      reveal:[["ling","對唔住……我其實早走咗去補習，18:05 就上咗巴士。"],["ling","我驚珍姐鬧我早走，先講大話。但杯茶真係唔係我拎。"]] },
    { id:"kit-left", speaker:"kit", text:"「我17:55拎外賣就走，冇掂過雪櫃杯茶。」",
      breaks:{ app:"時間區間" },
      reveal:[["kit","好啦，我 18:10 先取到餐，記錯時間啫。"],["kit","等餐嗰陣見到個著圍裙嘅男人喺雪櫃邊，背影好大隻，唔係阿玲。"]] },
    { id:"cheung-left", speaker:"cheung", text:"「我送完檸檬17:50就走，冇入過廚房嗰邊。」",
      breaks:{ "delivery-note":"時間區間", parking:"時間區間", "lemon-box":"物件", apron:"物件" },
      reveal:[["cheung","……送貨單 18:09，貨車 18:19 先走，瞞唔到啦。"],["cheung","我怕新檸檬唔夠酸珍姐退貨，借圍裙入廚房拎杯茶試味。飲完驚，空杯塞入檸檬箱。對唔住。"]] }
  ],
  timeline: [
    { id:"u1", time:"17:45–17:52", text:"珍姐沖好走甜凍檸茶入雪櫃" },
    { id:"u2", time:"17:53–18:00", text:"昌哥送檸檬到後門等簽收" },
    { id:"u3", time:"18:01–18:07", text:"阿玲巴士拍卡離開" },
    { id:"u4", time:"18:08–18:11", text:"阿傑取外賣離店" },
    { id:"u5", time:"18:12–18:16", text:"有人拎走雪櫃凍檸茶（CCTV顯示18:02）" },
    { id:"u6", time:"18:17–18:22", text:"昌哥貨車離開後巷" },
    { id:"u7", time:"18:23–18:30", text:"珍姐發現杯茶唔見、委託偵探社" }
  ],
  timelineShuffle: [4,1,6,0,3,5,2],
  graphNodes: [
    { id:"ling", label:"阿玲", x:95, y:55, kind:"人" },
    { id:"bus", label:"巴士拍卡", x:315, y:55, kind:"時間" },
    { id:"cctv", label:"CCTV偏差", x:535, y:55, kind:"時間" },
    { id:"jan", label:"珍姐", x:755, y:55, kind:"人" },
    { id:"kit", label:"阿傑", x:95, y:235, kind:"人" },
    { id:"delivery", label:"送貨單", x:315, y:235, kind:"時間" },
    { id:"cheung", label:"昌哥", x:535, y:235, kind:"人" },
    { id:"lemonbox", label:"檸檬箱空杯", x:755, y:235, kind:"證物" },
    { id:"apron", label:"後備圍裙", x:425, y:145, kind:"證物" }
  ],
  graphKeyEdges: [
    ["ling","bus","拍卡離開"], ["cctv","bus","區間對照"], ["cheung","lemonbox","藏空杯"],
    ["cheung","delivery","簽收未走"], ["jan","apron","後備圍裙"], ["apron","cheung","借著入廚房"],
    ["kit","cheung","目擊近雪櫃"]
  ],
  conclusion: {
    who: [ ["cheung","昌哥拎茶試味"], ["ling","阿玲偷飲"], ["kit","阿傑調包"], ["jan","珍姐收起"] ],
    method: [ ["taste-hide","拎走試味、藏空杯"], ["steal-drink","偷飲解渴"], ["swap","同外賣調包"], ["spill","打瀉隱瞞"] ],
    motive: [ ["fear-return","怕檸檬唔酸被退貨"], ["thirst","口渴貪飲"], ["revenge","報復珍姐"], ["prank","貪玩"] ],
    human: [ ["private","私下講明，昌哥道歉賠償"], ["public","當眾大聲揭穿"], ["silent","唔講真相，淨賠杯茶"] ]
  },
  conclusionEvidence: { min:3, max:3 },
  hints: {
    search: ["廚房同後門發光位置都可以搜證，留意兩個鐘。", "CCTV 螢幕、檸檬箱、櫃檯送貨單最關鍵。", "CCTV 慢 12 分鐘；空杯喺檸檬箱底；送貨單 18:09 簽收。"],
    ask: ["四位證人都問「案發經過」，時間逐個對。", "阿玲有巴士拍卡，阿傑有取餐記錄，珍姐知後備圍裙。", "阿玲 18:05 上巴士；阿傑 18:10 先走，見過著圍裙嘅男人。"],
    confront: ["今案矛盾多數係「時間區間」類型。", "CCTV 偏差拆珍姐，拍卡拆阿玲，App 拆阿傑，送貨單拆昌哥。", "畫面 18:02＝真實 18:14，阿玲一早走咗；昌哥 18:09 仲簽收、18:19 先走。"],
    timeline: ["由珍姐沖茶入雪櫃開始排，唔使估準分鐘，睇區間。", "阿玲拍卡同阿傑取餐，都喺拎茶之前。", "次序：沖茶→送檸檬→阿玲拍卡→阿傑取餐→拎茶（真18:14）→貨車走→發現唔見。"],
    graph: ["將人物同時間證據連起嚟。", "阿玲—拍卡、CCTV—拍卡、昌哥—送貨單／空杯係關鍵鏈。", "關鍵邊：阿玲拍卡、CCTV區間對照、昌哥藏空杯、昌哥簽收未走、珍姐後備圍裙、圍裙借畀昌哥、阿傑目擊昌哥。"],
    conclude: ["邊個 18:14 仲喺度，又最怕杯茶唔夠酸？", "關鍵證據揀 3 張：CCTV偏差、巴士拍卡、檸檬箱空杯最有力。", "昌哥怕退貨拎茶試味藏空杯；CCTV 慢 12 分鐘，阿玲無辜。"]
  },
  epilogue: "昌哥親自向珍姐同陳伯道歉，賠返十杯走甜凍檸茶，仲免費換晒新一批檸檬。珍姐校返 CCTV 個鐘，喺雪櫃貼咗張新告示：「試味請出聲，唔使偷飲。」阿玲早走嘅事，珍姐笑住話下次講聲就得。"
};
window.CASES = [TUTORIAL_CASE, CASE1];
window.CASE_DATA = TUTORIAL_CASE;
