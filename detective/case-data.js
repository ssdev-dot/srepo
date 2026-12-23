/* 《暮色偵探社》第一章資料包
   真相先行：Case Truth 鎖定，AI／對白只可喺知識邊界內演出，唔可改真相。
   垂直切片用預寫對白模擬證人（標示於 README），唔係即時 AI 生成。 */
const TUTORIAL_CASE = {
  id: "tutorial-umbrella",
  title: "唔見咗嘅黃昏傘",
  tabLabel: "第一章",
  chapter: "第一章・黃昏開張",
  minutes: "5–8 分鐘",
  brief: "茶餐廳老闆娘珍姐把橙色黃昏傘，喺黃昏最忙嗰陣唔見咗。有人話見到修理師傅阿強拎住把傘去後巷。係偷，定係另有原因？",
  client: "珍姐（茶餐廳老闆娘）",
  place: "珍記茶餐廳門口＋後巷",
  confrontTypes: ["時間","地點","物件","動機"],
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
    { id:"hs-stand", loc:"front", x:205, y:262, label:"傘架", gives:"footprint", text:"傘架空咗，地下有濕腳印伸向後巷。" },
    { id:"hs-sign", loc:"front", x:345, y:92, label:"招牌下方", gives:"leak", text:"招牌水喉裂咗，水滴滴落下面。" },
    { id:"hs-pot", loc:"front", x:455, y:272, label:"花盆", gives:"note", text:"花盆泥面有半張濕字條，畀風吹入嚟嘅。" },
    { id:"hs-box", loc:"alley", x:185, y:238, label:"後巷牆邊", gives:"powerbox", text:"電箱頂有水漬，漏水就滴喺佢正上方。" },
    { id:"hs-tools", loc:"alley", x:345, y:262, label:"工具袋", gives:"boot", text:"工具袋旁對工地靴，靴紋好眼熟。" },
    { id:"hs-alley", loc:"alley", x:590, y:232, label:"後巷深處", gives:"umbrella", text:"把橙傘喺度！企喺招牌同電箱之間，傘面有藍油漬。" }
  ],
  statements: [
    { id:"keung-none", speaker:"keung", text:"「我成晚喺後巷整招牌，冇掂過把傘。」",
      breaks:{ note:["物件","動機"], umbrella:["物件","地點"], cctv:["時間","地點"] },
      reveal:[["keung","……係我借嘅。招牌漏水滴落電箱，我驚短路，先拎把傘遮住。"],["keung","我留咗字條，點知唔見咗。我唔敢講，驚珍姐以為我偷。"]] },
    { id:"mei-run", speaker:"mei", text:"「我見到佢拎住把橙傘，喺後巷跑走咗！」",
      breaks:{ photo:["地點","時間"], cctv:["地點","時間"] },
      reveal:[["mei","相入面佢企定喺度……把傘遮住啲乜咁。"],["mei","對唔住，我太驚，睇錯咗。"]] },
    { id:"jan-none", speaker:"jan", text:"「把傘一直喺傘架，冇人借過。」",
      breaks:{ note:["動機","物件"], cctv:["時間","地點"] },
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
    { id:"powerbox", label:"後巷牆邊", x:470, y:250, kind:"地點" },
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

/* 《茶餐廳凍檸茶之謎》案件一（計劃 5.4 難度曲線：只加一個新機制——時間線／時間區間）
   4 證人、10 證據（7 關鍵＋2 輔助＋1 紅鯡魚）、4 句可拆矛盾、7 個時間區間事件。
   真相鎖定：CCTV 慢 12 分鐘；阿玲 18:05 已拍卡上巴士，18:14 拎茶嘅唔係佢。
   昌哥怕新一批檸檬唔夠酸被退貨，借後備圍裙入廚房拎走陳伯杯走甜凍檸茶試味，
   空杯藏入檸檬箱底。阿傑外賣袋茶漬係佢自己杯茶，紅鯡魚可解釋。 */
const CASE1 = {
  id: "case1-lemon-tea",
  title: "茶餐廳凍檸茶之謎",
  tabLabel: "案件一",
  chapter: "第一章・黃昏開張（案件一）",
  minutes: "12–15 分鐘",
  difficulty: "難度 ★★☆・新機制：時間區間",
  brief: "珍姐預留畀熟客陳伯嘅走甜凍檸茶，喺雪櫃唔見咗。CCTV 18:02 影到兼職阿玲拎走杯茶，但阿玲話嗰陣佢一早放咗工。邊個講大話，定係時間出錯？",
  client: "珍姐（茶餐廳老闆娘）",
  place: "珍記茶餐廳廚房＋後門",
  confrontTypes: ["時間區間","時間","地點","物件","動機"],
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
    { id:"cctv-clock", icon:"🕐", name:"CCTV時鐘偏差", type:"時間", source:"搜證・牆鐘", desc:"同一截圖：CCTV 顯示 18:02，牆上電子鐘顯示 18:14。CCTV 慢咗 12 分鐘。", key:true },
    { id:"lemon-box", icon:"🍋", name:"檸檬箱底空杯", type:"證物", source:"搜證・櫃檯下層", desc:"檸檬箱底藏住空杯同飲管，杯身貼住「陳伯・走甜」半張貼紙。", key:true },
    { id:"backdoor-print", icon:"👣", name:"後門濕鞋印", type:"痕跡", source:"搜證・後門口", desc:"後門濕鞋印係供應商安全鞋紋，由檸檬箱伸向廚房雪櫃。", key:false },
    { id:"delivery-note", icon:"🧾", name:"送貨單18:09簽收", type:"時間", source:"搜證・櫃檯", desc:"檸檬送貨單珍姐 18:09 簽收，昌哥簽名喺隔籬——佢嗰陣仲喺度。", key:true },
    { id:"parking", icon:"🚚", name:"貨車停車收據18:19", type:"時間", source:"搜證・窗外街道", desc:"昌哥貨車停車收據：18:19 先離開後巷停車位。", key:true },
    { id:"apron", icon:"🧥", name:"後備圍裙檸檬漬", type:"證物", source:"盤問・珍姐", desc:"後門後備圍裙今朝洗過，而家有新鮮檸檬汁漬，尺碼偏大。", key:true },
    { id:"bus", icon:"🚌", name:"阿玲巴士拍卡18:05", type:"時間", source:"盤問・阿玲", desc:"阿玲 18:05 喺巴士站拍卡上車，之後一直離開茶餐廳一帶。", key:true },
    { id:"app", icon:"📱", name:"阿傑取餐記錄18:10", type:"時間", source:"盤問・阿傑", desc:"外賣 App 顯示阿傑 18:10 先取餐；佢見過著圍裙嘅男人近雪櫃。", key:true },
    { id:"stain", icon:"🧋", name:"外賣袋茶漬", type:"證物", source:"盤問・阿傑", desc:"阿傑袋上茶漬有自己杯凍檸茶單據對應，時間金額吻合，唔係陳伯嗰杯。", key:false }
  ],
  hotspots: [
    { id:"hs1-fridge", x:400, y:193, label:"雪櫃", gives:"fridge-label", text:"雪櫃格剩半張「陳伯・走甜」貼紙，杯茶唔見咗。" },
    { id:"hs1-cctv", x:345, y:131, label:"牆鐘", gives:"cctv-clock", text:"等陣——CCTV 寫 18:02，牆上電子鐘寫 18:14。兩個鐘差 12 分鐘！" },
    { id:"hs1-lemon", x:640, y:230, label:"櫃檯下層", gives:"lemon-box", text:"檸檬箱底有空杯同飲管，杯身仲貼住半張名牌！" },
    { id:"hs1-door", x:305, y:205, label:"後門口", gives:"backdoor-print", text:"後門有濕鞋印，安全鞋紋，由檸檬箱行去雪櫃。" },
    { id:"hs1-counter", x:520, y:173, label:"櫃檯", gives:"delivery-note", text:"送貨單 18:09 簽收。邊個話自己 17:50 就走咗？" },
    { id:"hs1-alley", x:795, y:95, label:"窗外街道", gives:"parking", text:"停車收據跌咗喺度：貨車 18:19 先走。" }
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
      breaks:{ "delivery-note":"時間區間", parking:"時間區間", "lemon-box":["物件","地點"], apron:"物件" },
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
    { id:"delivery", label:"櫃檯單據", x:315, y:235, kind:"時間" },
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
    search: ["雪櫃、櫃檯同窗邊發光位置都可以搜證，留意兩個鐘。", "牆鐘、櫃檯下層、櫃檯送貨單最關鍵。", "CCTV 慢 12 分鐘；空杯喺檸檬箱底；送貨單 18:09 簽收。"],
    ask: ["四位證人都問「案發經過」，時間逐個對。", "阿玲有巴士拍卡，阿傑有取餐記錄，珍姐知後備圍裙。", "阿玲 18:05 上巴士；阿傑 18:10 先走，見過著圍裙嘅男人。"],
    confront: ["今案矛盾多數係「時間區間」類型。", "CCTV 偏差拆珍姐，拍卡拆阿玲，App 拆阿傑，送貨單拆昌哥。", "畫面 18:02＝真實 18:14，阿玲一早走咗；昌哥 18:09 仲簽收、18:19 先走。"],
    timeline: ["由珍姐沖茶入雪櫃開始排，唔使估準分鐘，睇區間。", "阿玲拍卡同阿傑取餐，都喺拎茶之前。", "次序：沖茶→送檸檬→阿玲拍卡→阿傑取餐→拎茶（真18:14）→貨車走→發現唔見。"],
    graph: ["將人物同時間證據連起嚟。", "阿玲—拍卡、CCTV—拍卡、昌哥—送貨單／空杯係關鍵鏈。", "關鍵邊：阿玲拍卡、CCTV區間對照、昌哥藏空杯、昌哥簽收未走、珍姐後備圍裙、圍裙借畀昌哥、阿傑目擊昌哥。"],
    conclude: ["邊個 18:14 仲喺度，又最怕杯茶唔夠酸？", "關鍵證據揀 3 張：CCTV偏差、巴士拍卡、檸檬箱空杯最有力。", "昌哥怕退貨拎茶試味藏空杯；CCTV 慢 12 分鐘，阿玲無辜。"]
  },
  epilogue: "昌哥親自向珍姐同陳伯道歉，賠返十杯走甜凍檸茶，仲免費換晒新一批檸檬。珍姐校返 CCTV 個鐘，喺雪櫃貼咗張新告示：「試味請出聲，唔使偷飲。」阿玲早走嘅事，珍姐笑住話下次講聲就得。"
};
/* 《夜更保安嘅鑰匙》案件二（計劃 5.4：只加一個新機制——證據圖深化＋雙證人互證）
   4 證人、11 證據（8 關鍵＋1 輔助＋2 紅鯡魚）、5 句可拆矛盾、8 時間區間、證據圖 10 節點 10 關鍵邊。
   真相鎖定：輝哥同敏姐互相掩護講大話。敏姐聽到雜物房有貓叫，輝哥離開更亭拎後備匙開門救貓，
   匙跌入拖地水桶；兩人怕被管理處罰（離崗／擅入雜物房），互相證明對方成晚冇離開崗位。
   互證機制：輝哥／敏姐兩句互證大話，要先喺證據圖連起「輝哥—敏姐」互證邊，先拆得穿。 */
const CASE2 = {
  id: "case2-night-key",
  title: "夜更保安嘅鑰匙",
  tabLabel: "案件二",
  chapter: "第一章・黃昏開張（案件二）",
  minutes: "15–20 分鐘",
  difficulty: "難度 ★★★☆・新機制：雙證人互證",
  brief: "大廈後備匙喺更亭唔見咗，雜物房門又俾人開過。夜更保安輝哥同清潔工敏姐互相證明對方成晚冇離開崗位——兩個證人講法完全吻合，反而最可疑。",
  client: "陳太（業主立案法團主席）",
  place: "舊唐樓大堂更亭＋雜物房",
  opening: [["cat","暮探，今次兩位證人互相證明對方冇離開過。講法太齊，要小心。"],["hero","先搜證盤問，再去證據圖連起佢哋嘅互證邊，睇下邊度對唔上。"]],
  mutual: { pair:["fai","min"], label:"互相掩護",
    note:"輝哥同敏姐互相證明對方冇離開崗位。先喺證據圖連起「輝哥—敏姐」互證邊，先拆得穿佢哋嘅互證大話。" },
  confrontTypes: ["時間區間","地點","人物關係","物件","動機","時間"],
  truth: {
    culpritId: "fai-min",
    methodId: "rescue-cat",
    motiveId: "protect-each-other",
    summary: "敏姐拖地嗰陣聽到雜物房有小貓叫，輝哥離開更亭，拎後備匙開雜物房救貓；貓嚇親衝出，後備匙跌入敏姐拖地水桶底。兩人怕管理處罰輝哥離崗、罰敏姐擅入雜物房，於是互相證明對方成晚冇離開崗位。小宇嗰陣喺12樓送餐，陳太影到嘅係救完貓掩住嘅門，唔係有人潛入。"
  },
  characters: [
    { id:"fai", name:"輝哥", role:"夜更保安", color:"#3c7de8",
      desc:"守舊唐樓更亭十幾年，怕離崗被炒。",
      knowledge:"知自己拎後備匙開雜物房救貓、匙跌水桶；同敏姐約好互相證明冇離開崗位。",
      topics:[
        { id:"fai-what", label:"案發經過", lines:[["fai","我成晚喺更亭，敏姐喺大堂拖地，我哋互相睇住，邊個都冇離開過。"],["cat","佢講「互相睇住」嗰陣，望咗敏姐一眼。呢條互證邊，要喺證據圖連起嚟睇。"]], statement:"fai-alibi" },
        { id:"fai-key", label:"後備匙點保管", lines:[["fai","後備匙成晚掛喺更亭鈎，冇人掂過。"],["fai","交更嗰陣我親手點過，匙喺度㗎。"]], statement:"fai-key" },
        { id:"fai-cam", label:"大堂有冇鏡頭", lines:[["fai","大堂有個鏡頭影住更亭同電梯口。"],["fai","……你自己睇啦，我唔識撳。"]], gives:"lobby-cam" }
      ]},
    { id:"min", name:"敏姐", role:"清潔工", color:"#3aa58c",
      desc:"負責大堂同後樓梯清潔，同輝哥同事多年。",
      knowledge:"知自己聽到貓叫、叫輝哥開門救貓；怕輝哥因離崗被炒，同佢互相掩護。",
      topics:[
        { id:"min-what", label:"案發經過", lines:[["min","我成晚喺大堂拖地，輝哥喺更亭，佢冇離開過，我都冇。"],["cat","同輝哥講法一模一樣。太齊，唔似兩個人各自記得。"]], statement:"min-alibi" },
        { id:"min-cat", label:"大堂有冇異樣", lines:[["min","冇呀……大堂靜英英，邊有異樣。"],["min","係有少少貓毛啫，大廈成日有貓出入㗎啦。"]] },
        { id:"min-gloves", label:"你對手套", lines:[["min","手套？拖地用嘅，污糟咗啫。"],["cat","手套上面有貓毛，仲有金屬匙嘅壓痕。"]], gives:"min-gloves" }
      ]},
    { id:"chan", name:"陳太", role:"委託人・法團主席", color:"#e85a7a",
      desc:"發現後備匙唔見，擔心有人潛入雜物房。",
      knowledge:"知交更點匙記錄；19:10 見雜物房門掩住，影咗相；以為小宇入過去。",
      topics:[
        { id:"chan-what", label:"案發經過", lines:[["chan","七點十分我落嚟，雜物房門掩住，更亭後備匙唔見咗。"],["chan","嗰陣得外賣仔小宇嚟過，一定係佢入過去！"],["cat","「一定係」呢個講法，要用證據核對。"]], statement:"chan-id" },
        { id:"chan-roster", label:"交更點匙記錄", lines:[["chan","交更簿喺度：六點零五分，輝哥簽收後備匙，匙喺更亭。"],["chan","之後邊個拎過，簿上面冇寫。"]], gives:"roster" },
        { id:"chan-photo", label:"你影咗相？", lines:[["chan","影咗雜物房門口一張，你睇下。"],["cat","相入面門掩住，門邊有一條貓尾影。唔似有人潛入。"]], gives:"chan-photo" }
      ]},
    { id:"yu", name:"小宇", role:"外賣員", color:"#c9a227",
      desc:"黃昏嚟大廈送餐，俾陳太懷疑入過雜物房。",
      knowledge:"18:25 到大廈去12樓送餐，18:36 離開；怕遲到被投訴，初時講大咗到達時間。",
      topics:[
        { id:"yu-what", label:"案發經過", lines:[["yu","我六點四十分先到大廈，送完餐就走，冇去過雜物房。"],["cat","佢講到達時間嗰陣，手指一直撳住手機。"]], statement:"yu-where" },
        { id:"yu-receipt", label:"送餐記錄", lines:[["yu","App 記錄喺度……18:25 入大廈，12樓交餐，18:36 走。"],["yu","我驚遲到俾人投訴，先講大咗時間。雜物房我真係冇去過。"]], gives:"yu-receipt" },
        { id:"yu-cat", label:"有冇見到貓", lines:[["yu","等電梯嗰陣，好似聽到有貓叫，好細聲。"],["yu","我趕住送餐，冇理到。"]] }
      ]}
  ],
  evidence: [
    { id:"key-hook", icon:"🪝", name:"更亭空匙鈎", type:"痕跡", source:"搜證・管理櫃檯", desc:"後備匙掛鈎空咗，鈎上有新鮮刮痕，匙係俾人拎走唔係跌咗。", key:false },
    { id:"cat-fur", icon:"🐾", name:"雜物房貓毛", type:"痕跡", source:"搜證・雜物房門", desc:"雜物房門底有新鮮貓毛同抓痕，有貓喺入面掙扎過。", key:true },
    { id:"bucket-key", icon:"🪣", name:"水桶底後備匙", type:"證物", source:"搜證・盆栽旁", desc:"敏姐拖地水桶底沉住後備匙，匙牌寫住「雜物房」。", key:true },
    { id:"mop-print", icon:"🩴", name:"後樓梯拖鞋印", type:"痕跡", source:"搜證・玻璃門後", desc:"後樓梯濕拖鞋印係住客落街買餸留低，時間同鞋紋都對唔上雜物房。", key:false },
    { id:"lift-note", icon:"🛗", name:"電梯維修單", type:"證物", source:"搜證・電梯口", desc:"電梯下午維修停過十分鐘，維修員一早走咗，同後備匙唔見無關。", key:false },
    { id:"storeroom-scratch", icon:"🚪", name:"雜物房門抓痕", type:"地點", source:"搜證・房門上格", desc:"雜物房門內側有貓抓痕，門鎖冇撬痕——門係用匙開，唔係撬開。", key:true },
    { id:"roster", icon:"📒", name:"交更點匙簿18:05", type:"時間", source:"盤問・陳太", desc:"18:05 輝哥簽收後備匙，匙當時喺更亭，之後冇借出記錄。", key:true },
    { id:"lobby-cam", icon:"📹", name:"大堂鏡頭截圖", type:"時間", source:"盤問・輝哥", desc:"18:38–18:50 更亭同大堂都冇人，輝哥敏姐同時離開崗位去雜物房方向。", key:true },
    { id:"chan-photo", icon:"📷", name:"陳太手機相19:10", type:"地點", source:"盤問・陳太", desc:"19:10 雜物房門掩住，門邊有貓尾影，冇人喺入面。", key:true },
    { id:"yu-receipt", icon:"📱", name:"小宇送餐記錄", type:"時間", source:"盤問・小宇", desc:"小宇 18:25 入大廈去12樓，18:36 離開，之後冇再入嚟。", key:true },
    { id:"min-gloves", icon:"🧤", name:"敏姐手套貓毛匙痕", type:"證物", source:"盤問・敏姐", desc:"敏姐手套有貓毛同金屬匙壓痕，佢掂過貓同後備匙。", key:true }
  ],
  hotspots: [
    { id:"hs2-booth", x:720, y:235, label:"管理櫃檯", gives:"key-hook", text:"後備匙掛鈎空咗，鈎上有新鮮刮痕。" },
    { id:"hs2-door", x:485, y:219, label:"房門", gives:"cat-fur", text:"雜物房門底有貓毛同抓痕，有貓喺入面待過。" },
    { id:"hs2-bucket", x:300, y:275, label:"盆栽旁", gives:"bucket-key", text:"水桶底有嘢反光——係後備匙！匙牌寫住「雜物房」。" },
    { id:"hs2-stairs", x:245, y:173, label:"玻璃門後", gives:"mop-print", text:"後樓梯有濕拖鞋印，不過鞋紋同時間都唔對路。" },
    { id:"hs2-lift", x:580, y:178, label:"電梯口", gives:"lift-note", text:"電梯口貼住維修單，下午停過十分鐘。" },
    { id:"hs2-room", x:525, y:121, label:"房門上格", gives:"storeroom-scratch", text:"門內側有貓抓痕，門鎖冇撬痕。門係用匙開嘅。" }
  ],
  statements: [
    { id:"fai-alibi", speaker:"fai", text:"「我成晚喺更亭，敏姐喺大堂，互相睇住。」",
      breaks:{ "lobby-cam":["人物關係","時間區間"], "bucket-key":["物件","地點"] }, requiresGraphEdge:["fai","min"],
      reveal:[["fai","……鏡頭影到我哋兩個一齊離開，瞞唔到啦。"],["fai","敏姐聽到雜物房有貓叫，我拎後備匙開門救貓。怕管理處炒我離崗，先同敏姐互相掩護。"]] },
    { id:"min-alibi", speaker:"min", text:"「我成晚拖大堂，輝哥喺更亭，冇離開過。」",
      breaks:{ "lobby-cam":["人物關係","時間區間"], "min-gloves":"物件" }, requiresGraphEdge:["fai","min"],
      reveal:[["min","係我叫輝哥開門㗎。隻貓叫得好慘，我抱佢出嚟，手套先有貓毛。"],["min","輝哥驚離崗被炒，我驚擅入雜物房被罰，我哋先互相證明對方冇走開。對唔住。"]] },
    { id:"chan-id", speaker:"chan", text:"「雜物房門開咗，一定係小宇入過去。」",
      breaks:{ "yu-receipt":["地點","時間區間"], "chan-photo":["地點","時間"] },
      reveal:[["chan","小宇 18:36 就走咗，相入面得貓尾……係我太心急，錯怪佢。"],["chan","咁開門嘅，係邊個？"]] },
    { id:"yu-where", speaker:"yu", text:"「我18:40先到大廈，冇去過雜物房。」",
      breaks:{ "yu-receipt":"時間區間" },
      reveal:[["yu","好啦，我 18:25 就到，12樓交餐，18:36 走。"],["yu","我驚遲到俾人投訴先講大時間。雜物房我真係冇入過。"]] },
    { id:"fai-key", speaker:"fai", text:"「後備匙成晚掛喺鈎，冇人掂過。」",
      breaks:{ "bucket-key":["物件","地點"], "storeroom-scratch":["物件","地點"] },
      reveal:[["fai","把匙喺水桶底……救貓嗰陣貓衝出嚟，我手忙腳亂，匙跌咗入桶。"],["fai","我以為唔見咗，唔敢講。原來一直喺敏姐水桶入面。"]] }
  ],
  timeline: [
    { id:"v1", time:"18:00–18:07", text:"交更點算後備匙" },
    { id:"v2", time:"18:15–18:22", text:"敏姐大堂拖地聽到貓叫" },
    { id:"v3", time:"18:25–18:32", text:"小宇去12樓送餐" },
    { id:"v4", time:"18:35–18:42", text:"輝哥敏姐離開崗位" },
    { id:"v5", time:"18:43–18:50", text:"開雜物房救貓、匙跌水桶" },
    { id:"v6", time:"18:52–19:00", text:"兩人返崗位互相掩護" },
    { id:"v7", time:"19:05–19:15", text:"陳太見雜物房門掩住" },
    { id:"v8", time:"19:20–19:30", text:"發現後備匙唔見、委託" }
  ],
  timelineShuffle: [5,2,7,0,4,1,6,3],
  graphNodes: [
    { id:"fai", label:"輝哥", x:95, y:55, kind:"人" },
    { id:"min", label:"敏姐", x:290, y:55, kind:"人" },
    { id:"chan", label:"陳太", x:490, y:55, kind:"人" },
    { id:"yu", label:"小宇", x:690, y:55, kind:"人" },
    { id:"key", label:"後備匙", x:825, y:55, kind:"證物" },
    { id:"cam", label:"大堂鏡頭", x:95, y:235, kind:"時間" },
    { id:"cat", label:"雜物房聲響", x:290, y:235, kind:"動物" },
    { id:"storeroom", label:"雜物房", x:490, y:235, kind:"地點" },
    { id:"bucket", label:"清潔用品", x:690, y:235, kind:"證物" },
    { id:"receipt", label:"送餐記錄", x:825, y:235, kind:"時間" }
  ],
  graphKeyEdges: [
    ["fai","min","互相掩護"], ["fai","key","拎匙開門"], ["min","cat","聽到聲響"],
    ["key","storeroom","開雜物房"], ["cat","storeroom","聲響來源"], ["key","bucket","跌入水桶"],
    ["cam","fai","影到離亭"], ["cam","min","影到離大堂"], ["yu","receipt","記錄排除"],
    ["chan","storeroom","發現門掩"]
  ],
  graphNote: "互證邊：先連「輝哥—敏姐」，先拆得穿佢哋互相證明嘅大話。",
  conclusion: {
    who: [ ["fai-min","輝哥敏姐合力"], ["yu","小宇潛入"], ["chan","陳太收起"], ["fai","輝哥一人偷匙"] ],
    method: [ ["rescue-cat","用匙救貓、匙跌水桶"], ["steal-key","偷匙去複製"], ["prank","藏匙惡作劇"], ["sell-key","賣匙畀外人"] ],
    motive: [ ["protect-each-other","怕被罰，互相保護"], ["greedy","貪心佔有"], ["revenge","報復管理處"], ["fun","貪玩"] ],
    human: [ ["private","私下講明，兩人道歉"], ["public","當眾大聲揭穿"], ["silent","唔講真相，淨還匙"] ]
  },
  conclusionEvidence: { min:3, max:3 },
  hints: {
    search: ["管理櫃檯、房門、盆栽旁發光位置都可以搜證。", "房門底、盆栽旁、房門上格最關鍵。", "貓毛喺門底，後備匙喺水桶底，門鎖冇撬痕係用匙開。"],
    ask: ["四位證人都問「案發經過」，留意邊兩個講法太齊。", "輝哥有大堂鏡頭，陳太有點匙簿同相，小宇有送餐記錄，敏姐手套有嘢。", "輝哥同敏姐互相證明冇離開；鏡頭同手套會拆穿佢哋。"],
    confront: ["輝哥敏姐嘅互證大話，要先去證據圖連起「輝哥—敏姐」互證邊。", "連好互證邊，用大堂鏡頭截圖拆兩人，矛盾類型揀「人物關係」。", "鏡頭影到兩人同時離開崗位；水桶底後備匙拆輝哥「冇人掂過」。"],
    timeline: ["由交更點匙開始排，唔使估準分鐘，睇區間。", "小宇送餐喺兩人離開崗位之前；陳太發現門掩喺救貓之後。", "次序：點匙→聽貓叫→小宇送餐→離開崗位→救貓匙跌桶→返崗位掩護→陳太見門掩→發現唔見。"],
    graph: ["先連「輝哥—敏姐」互證邊，呢條邊係今案關鍵。", "輝哥—後備匙—雜物房—小貓—敏姐係一條鏈；鏡頭連兩人。", "關鍵邊：輝哥敏姐互相掩護、輝哥拎匙、敏姐聽貓叫、匙開雜物房、貓被困、匙跌水桶、鏡頭影到兩人、小宇記錄排除、陳太發現門掩。"],
    conclude: ["邊兩個互相保護，又同時離開崗位？", "關鍵證據揀 3 張：大堂鏡頭、水桶底後備匙、雜物房貓毛最有力。", "輝哥敏姐用匙救貓，匙跌水桶，怕被罰互相掩護。"]
  },
  epilogue: "輝哥同敏姐向陳太道歉，陳太聽完救貓經過，冇追究，仲喺更亭貼咗新告示：「救貓離崗，講聲就得。」小貓俾住客領養，改名「後備」。後備匙抹乾掛返更亭，匙牌多咗一個貓爪印。"
};

/* 《假收據與真心意》案件三（計劃 5.4：只加一個新機制——假證據／證物鑑定）
   5 證人、12 證據（8 關鍵＋2 輔助＋假收據＋1 紅鯡魚）、5 句可拆矛盾、8 時間區間、證據圖 10 節點 10 關鍵邊。
   真相鎖定：黃伯俾咗訂金訂花，芬姐訂單簿日期寫錯下星期，又未補發收據；黃伯驚結婚五十週年驚喜落空，
   影印舊收據改日期、金額同阿May簽名，拎假收據返花店追花。假收據支持「阿May收錢唔入帳」錯誤結論，
   但鑑證（影印痕、印章缺口、店休日、更表、影印店單據）可拆穿。心意係真：心意卡同五十年前結婚相。 */
const CASE3 = {
  id: "case3-fake-receipt",
  title: "假收據與真心意",
  tabLabel: "案件三",
  chapter: "第一章・黃昏開張（案件三）",
  minutes: "15–20 分鐘",
  difficulty: "難度 ★★★★☆・新機制：假證據鑑證",
  brief: "黃伯拎住一張花店收據，話店員阿May收咗全數但冇訂花。芬姐查唔到訂單，阿May又話冇收過錢。張收據寫得清清楚楚——但證據本身，會唔會先係大話？",
  client: "黃伯（委託人）",
  place: "芬芳花店＋影印店",
  opening: [[ "cat","暮探，今次小心啲：證據卡唔一定係真。見到可疑證物，去「證據卡」撳🔬鑑證。"],
            [ "hero","收據寫得再清楚，都要驗。先搜證盤問，再鑑證。"]],
  fakeEvidenceId: "fake-receipt",
  confrontTypes: ["證物可信度","時間","地點","物件","動機","時間區間"],
  truth: {
    culpritId: "wong",
    methodId: "forge-receipt",
    motiveId: "surprise-wife",
    summary: "黃伯真係俾咗訂金訂花，但芬姐將訂單日期寫錯下星期，又忙到未補發收據。黃伯驚結婚五十週年驚喜落空、蘭婆婆失望，拎舊收據去影印店改日期、金額，仲模仿阿May簽名，整咗張假收據返花店追花。鑑證發現影印痕、印章缺口對唔上、收據日期係花店店休日、阿May嗰日放假，影印店單據亦證明黃伯改過收據。阿May冇偷錢，芬姐只係寫錯日期；收據係假，心意係真。"
  },
  characters: [
    { id:"wong", name:"黃伯", role:"委託人・訂花嘅丈夫", color:"#c9a227",
      desc:"同蘭婆婆結婚五十年，想送一束黃玫瑰做驚喜。",
      knowledge:"知自己俾咗訂金、冇拎到真收據、影印舊收據改過；怕驚喜落空同蘭婆婆失望。",
      topics:[
        { id:"wong-what", label:"案發經過", lines:[["wong","我俾咗全數，阿May寫收據畀我，點知今日嚟拎花，芬姐話冇訂單！"],["cat","佢講「全數」嗰陣，手指一直捽住張收據邊。收據要鑑證。"]], statement:"wong-receipt" },
        { id:"wong-card", label:"點解訂黃玫瑰", lines:[["wong","五十年前我求婚，送嘅就係黃玫瑰。蘭婆婆話，黃色好似黃昏，暖。"],["wong","心意卡我寫好咗……你睇下，唔好話畀佢知。"]], gives:"heart-card" },
        { id:"wong-copy", label:"你去過影印店？", lines:[["wong","影印店？我……我去印過啲文件啫。"],["cat","佢外套袋跌出一張影印店單據，時間係今日下晝。"]], gives:"copy-receipt" }
      ]},
    { id:"may", name:"阿May", role:"花店店員・被懷疑", color:"#e85a7a",
      desc:"俾假收據指住收錢唔入帳，喊到眼紅。",
      knowledge:"嗰日其實放假，冇返工冇收錢；初時驚俾芬姐炒，唔敢講自己調更去咗睇醫生。",
      topics:[
        { id:"may-what", label:"案發經過", lines:[["may","我嗰日有返工㗎……但我真係冇收過黃伯錢，簽名唔係我寫嘅！"],["cat","佢講「有返工」嗰陣，望住芬姐。更表可以核對。"]], statement:"may-where" },
        { id:"may-roster", label:"你嘅更表", lines:[["may","更表喺度……我嗰日調咗更放假，去咗睇醫生，驚芬姐鬧先唔敢講。"],["may","我冇返工，點收錢呀？"]], gives:"may-roster" },
        { id:"may-sign", label:"收據簽名係你？", lines:[["may","我簽名個 M 有個圈，呢張冇。仲有，我寫銀碼大寫唔會寫錯「佰」字。"],["cat","簽名同字跡，要同真收據樣本對照鑑證。"]] }
      ]},
    { id:"fan", name:"芬姐", role:"花店老闆娘", color:"#3aa58c",
      desc:"查唔到今日訂單，一度懷疑阿May收錢冇入帳。",
      knowledge:"知訂單簿同印章真品；唔記得自己將黃伯訂單日期寫錯下星期、未補發收據。",
      topics:[
        { id:"fan-what", label:"案發經過", lines:[["fan","今日訂單簿冇黃伯個名，收據又寫阿May收咗全數。唔係阿May收錢冇入帳，仲有邊個？"],["cat","「仲有邊個」——先驗證據真偽，先好指人。"]], statement:"fan-may" },
        { id:"fan-cctv", label:"店入面有冇鏡頭", lines:[["fan","櫃檯有鏡頭，影住門口同收銀。你自己睇啦。"],["cat","鏡頭影到邊個俾訂金、邊個冇拎收據，好關鍵。"]], gives:"shop-cctv" },
        { id:"fan-book", label:"訂單簿點寫", lines:[["fan","訂單簿我親手寫，日期、訂金、邊個收，一格都唔漏。"],["fan","……等陣，下星期嗰頁，點解有黃伯個名？"]] }
      ]},
    { id:"ho", name:"阿豪", role:"送貨員", color:"#3c7de8",
      desc:"下晝送過一束花去隔離士多，俾人懷疑送錯黃伯束花。",
      knowledge:"送嘅係士多老闆訂嘅花，地址簽收齊全；怕被扣人工，初時講大咗送貨時間。",
      topics:[
        { id:"ho-what", label:"案發經過", lines:[["ho","束花我送咗去黃伯屋企㗎，佢唔認收啫！"],["cat","送貨單寫邊個地址，要核對清楚。"]], statement:"ho-delivery" },
        { id:"ho-slip", label:"送貨單喺邊", lines:[["ho","送貨單喺櫃檯……咦，地址寫隔離士多，簽收係士多強叔。"],["ho","對唔住，我記錯咗。嗰束唔係黃伯嘅。"]] },
        { id:"ho-wong", label:"見過黃伯未", lines:[["ho","下晝見黃伯喺影印店門口，好緊張，拎住張紙左睇右睇。"],["ho","我趕送貨，冇問佢做乜。"]] }
      ]},
    { id:"lan", name:"蘭婆婆", role:"黃伯太太", color:"#9b59d0",
      desc:"嚟花店搵黃伯，唔知有五十週年驚喜。",
      knowledge:"以為黃伯唔記得結婚紀念日；知五十年前黃玫瑰嘅故事。",
      topics:[
        { id:"lan-what", label:"案發經過", lines:[["lan","老黃成日唔見人，我嚟搵佢啫。佢乜都唔記得，點會記得結婚紀念日呀。"],["cat","蘭婆婆講得輕鬆，但一直望住黃玫瑰。"]], statement:"lan-know" },
        { id:"lan-photo", label:"五十年前嘅事", lines:[["lan","五十年前佢送黃玫瑰求婚，話黃色好似黃昏，暖。相我一直帶住。"],["lan","佢記唔記得，我都唔怪佢啦。"]], gives:"old-photo" },
        { id:"lan-wong", label:"黃伯近排點", lines:[["lan","佢近排成日去花店嗰邊，又唔畀我跟。神神秘秘。"],["lan","我仲以為佢唔舒服，唔敢話我知。"]] }
      ]}
  ],
  evidence: [
    { id:"fake-receipt", icon:"🧾", name:"花店收據（表面）", type:"證物", source:"搜證・花店櫃檯", desc:"收據寫明阿May收全數$680，日期係星期一，有花店印章。表面好完整——但未鑑證，可信度未明。", key:false, fake:true,
      appraisal:{ gives:"appraisal-report", verdict:"⚠ 假證據", text:"鑑證結果：紙面有影印網點，印章缺口同真印章對唔上，簽名冇阿May招牌圓圈，銀碼大寫寫錯。呢張係影印改圖嘅假收據，唔可以證明阿May收錢。" } },
    { id:"receipt-sample", icon:"🧾", name:"真收據樣本", type:"鑑證", source:"搜證・左邊貨架", desc:"芬芳花店真收據：紙質厚、印章右下角有小缺口、阿May簽名 M 有圓圈。", key:true,
      appraisal:{ verdict:"✓ 已鑑證・真", text:"鑑證結果：樣本同店內存根紙質、印章缺口、字跡一致，係真收據格式，可作對照基準。" } },
    { id:"appraisal-report", icon:"🔬", name:"鑑證報告：影印假收據", type:"鑑證", source:"鑑證・花店收據", desc:"影印網點、印章缺口對唔上、簽名冇圓圈、銀碼大寫寫錯——收據係影印改圖，唔係阿May開出。", key:true },
    { id:"order-book", icon:"📒", name:"訂單簿：訂金記錄", type:"證物", source:"搜證・訂單簿", desc:"下星期嗰頁寫住：黃伯、黃玫瑰、訂金$200、芬姐收。日期寫錯一星期，訂金有入帳。", key:true },
    { id:"shop-stamp", icon:"🔴", name:"花店真印章", type:"鑑證", source:"搜證・櫃檯右邊", desc:"真印章右下角有小缺口，蓋出嚟嘅印邊唔完整；假收據個印反而完整無缺。", key:false,
      appraisal:{ verdict:"✓ 已鑑證・真", text:"鑑證結果：真印章缺口位置固定；假收據印章完整，唔係用呢個真印章蓋出。" } },
    { id:"closed-calendar", icon:"📅", name:"店休日曆", type:"時間", source:"搜證・店外招牌", desc:"芬芳花店逢星期一休息。假收據日期正係星期一，嗰日花店根本冇開門。", key:true },
    { id:"shop-cctv", icon:"📹", name:"花店CCTV截圖", type:"時間", source:"盤問・芬姐", desc:"17:05 黃伯俾訂金畀芬姐，芬姐寫訂單簿；黃伯離開時手上冇收據，阿May全程唔喺店內。", key:true },
    { id:"may-roster", icon:"🗓️", name:"阿May更表", type:"時間", source:"盤問・阿May", desc:"阿May嗰日調更放假睇醫生，冇返工，冇可能喺店內收錢簽收據。", key:true },
    { id:"heart-card", icon:"💌", name:"黃伯心意卡", type:"動機", source:"盤問・黃伯", desc:"「蘭，五十年，黃玫瑰如黃昏，暖。——黃」字跡同假收據改圖筆跡一致，心意係真。", key:true },
    { id:"old-photo", icon:"📷", name:"五十年前結婚相", type:"動機", source:"盤問・蘭婆婆", desc:"年輕黃伯拎住黃玫瑰求婚，蘭婆婆笑到見牙唔見眼。黃玫瑰係兩人約定。", key:false },
    { id:"delivery-slip", icon:"🚚", name:"送貨單", type:"證物", source:"搜證・花架旁", desc:"阿豪送嘅花地址係隔離士多，強叔簽收，唔係黃伯束花。送錯講法有解釋。", key:false },
    { id:"copy-receipt", icon:"🖨️", name:"影印店單據", type:"證物", source:"盤問・黃伯", desc:"今日17:35影印店單據：彩色影印1張、改圖服務。時間喺黃伯離開花店之後、拎收據返嚟之前。", key:true }
  ],
  hotspots: [
    { id:"hs3-counter", x:270, y:282, label:"花店櫃檯", gives:"fake-receipt", text:"櫃檯上面張收據寫明阿May收全數。表面好完整，但紙面摸落好薄……要鑑證先知真假。" },
    { id:"hs3-sample", x:185, y:173, label:"左邊貨架", gives:"receipt-sample", text:"真收據樣本：印章右下角有小缺口，阿May簽名 M 有圓圈。" },
    { id:"hs3-book", x:415, y:287, label:"簿冊", gives:"order-book", text:"翻到下星期嗰頁：黃伯、黃玫瑰、訂金$200、芬姐收。日期寫錯一星期！" },
    { id:"hs3-stamp", x:525, y:282, label:"櫃檯右邊", gives:"shop-stamp", text:"花店真印章右下角有小缺口。假收據個印反而完整無缺，好可疑。" },
    { id:"hs3-calendar", x:775, y:55, label:"店外招牌", gives:"closed-calendar", text:"日曆寫明逢星期一休息。收據日期正係星期一！" },
    { id:"hs3-delivery", x:680, y:261, label:"花架旁", gives:"delivery-slip", text:"送貨單地址係隔離士多，強叔簽收。阿豪送嘅唔係黃伯束花。" }
  ],
  statements: [
    { id:"wong-receipt", speaker:"wong", text:"「張收據係花店俾我，阿May收咗全數。」",
      breaks:{ "appraisal-report":"證物可信度", "copy-receipt":["證物可信度","時間"], "closed-calendar":["時間","證物可信度"] },
      reveal:[["wong","……張收據係我影印舊嗰張改嘅。芬姐冇補發收據，我驚束花冇訂到，驚喜落空。"],["wong","我改咗日期金額，仲模仿阿May簽名。我唔係想害佢，我係驚蘭婆婆失望。對唔住。"]] },
    { id:"fan-may", speaker:"fan", text:"「阿May收錢冇入帳，束花先冇訂到。」",
      breaks:{ "order-book":["物件","時間"], "may-roster":"時間", "appraisal-report":"證物可信度" },
      reveal:[["fan","訂單簿下星期嗰頁有黃伯訂金，係我寫錯日期！阿May嗰日仲放假。"],["fan","我查唔到今日訂單就懷疑佢，仲未補發收據畀黃伯。阿May，對唔住。"]] },
    { id:"may-where", speaker:"may", text:"「我嗰日有返工，但冇收過黃伯錢。」",
      breaks:{ "may-roster":"時間" },
      reveal:[["may","好啦，我嗰日調更放假睇醫生，驚芬姐鬧先話有返工。"],["may","我冇返工冇收錢，簽名唔係我。唔該你信我。"]] },
    { id:"ho-delivery", speaker:"ho", text:"「束花我送咗去黃伯屋企，佢唔認收。」",
      breaks:{ "delivery-slip":"地點" },
      reveal:[["ho","送貨單寫隔離士多，強叔簽收……我記錯咗，嗰束唔係黃伯嘅。"],["ho","對唔住，差啲冤枉黃伯唔認收。"]] },
    { id:"lan-know", speaker:"lan", text:"「老黃乜都唔記得，點會記得紀念日。」",
      breaks:{ "heart-card":["動機","物件"], "old-photo":["動機","物件"] },
      reveal:[["lan","心意卡寫住五十年黃玫瑰……佢記得㗎，仲寫得咁肉麻。"],["lan","老黃呢個人，唔出聲，但乜都記喺心。"]] }
  ],
  timeline: [
    { id:"w1", time:"17:00–17:07", text:"黃伯到花店俾訂金訂花" },
    { id:"w2", time:"17:08–17:15", text:"芬姐訂單簿日期寫錯下週" },
    { id:"w3", time:"17:16–17:23", text:"黃伯等唔到收據離開花店" },
    { id:"w4", time:"17:30–17:38", text:"黃伯影印店改舊收據" },
    { id:"w5", time:"17:45–17:52", text:"阿豪送另一束花去隔離士多" },
    { id:"w6", time:"18:00–18:08", text:"黃伯拎假收據返花店追花" },
    { id:"w7", time:"18:10–18:18", text:"芬姐查唔到訂單懷疑阿May" },
    { id:"w8", time:"18:25–18:35", text:"蘭婆婆到花店、委託偵探社" }
  ],
  timelineShuffle: [4,1,6,0,7,3,5,2],
  graphNodes: [
    { id:"wong", label:"黃伯", x:95, y:55, kind:"人" },
    { id:"lan", label:"蘭婆婆", x:290, y:55, kind:"人" },
    { id:"fan", label:"芬姐", x:490, y:55, kind:"人" },
    { id:"may", label:"阿May", x:690, y:55, kind:"人" },
    { id:"fake", label:"花店收據", x:825, y:55, kind:"證物" },
    { id:"order", label:"簿冊", x:95, y:235, kind:"證物" },
    { id:"appraisal", label:"鑑證結果", x:290, y:235, kind:"鑑證" },
    { id:"heart", label:"心意卡", x:490, y:235, kind:"動機" },
    { id:"cctv3", label:"花店CCTV", x:690, y:235, kind:"時間" },
    { id:"copy", label:"影印單據", x:825, y:235, kind:"證物" }
  ],
  graphKeyEdges: [
    ["wong","fake","拎嚟追花"], ["appraisal","fake","鑑證對照"], ["wong","copy","影印改圖"],
    ["wong","order","俾訂金"], ["fan","order","寫錯日期"], ["cctv3","wong","影到俾訂金"],
    ["heart","lan","心意俾蘭婆婆"], ["wong","heart","寫心意卡"], ["wong","lan","五十年夫妻"],
    ["fan","may","懷疑阿May"]
  ],
  graphNote: "鑑證邊：鑑證結果連花店收據，先證明邊張證據可唔可信。",
  conclusion: {
    who: [ ["wong","黃伯偽造收據"], ["may","阿May偷錢"], ["fan","芬姐吞訂金"], ["ho","阿豪送錯花"] ],
    method: [ ["forge-receipt","影印舊收據改日期簽名"], ["steal-deposit","收錢唔入帳"], ["lose-order","訂單遺失冇訂花"], ["wrong-delivery","送錯地址"] ],
    motive: [ ["surprise-wife","驚驚喜落空、蘭婆婆失望"], ["greedy","貪心偷錢"], ["revenge","報復花店"], ["save-money","慳錢唔訂花"] ],
    human: [ ["private","私下講明，黃伯道歉"], ["public","當眾大聲揭穿"], ["silent","唔講真相，淨退訂金"] ]
  },
  conclusionEvidence: { min:3, max:4 },
  hints: {
    search: ["花店櫃檯、簿冊、店外招牌發光位置都可以搜證。", "收據要同真樣本、真印章、店休日曆對照。", "訂單簿下星期嗰頁有黃伯訂金；收據日期係店休星期一。"],
    ask: ["五位證人都問「案發經過」，留意邊個俾收據指住。", "芬姐有CCTV，阿May有更表，黃伯有心意卡同影印單據。", "阿May嗰日放假；黃伯下晝去過影印店；蘭婆婆唔知驚喜。"],
    confront: ["今案新矛盾類型係「證物可信度」：先鑑證假收據，先拆得穿。", "鑑證報告拆黃伯同芬姐，更表拆阿May，送貨單拆阿豪，心意卡拆蘭婆婆。", "假收據影印改圖，唔證明阿May收錢；訂單簿證明訂金有入帳、日期寫錯。"],
    timeline: ["由黃伯俾訂金開始排，唔使估準分鐘，睇區間。", "影印改收據喺離開花店之後、返花店追花之前。", "次序：俾訂金→寫錯日期→等唔到收據→影印改圖→送花去士多→拎假收據追花→懷疑阿May→委託。"],
    graph: ["先連「鑑證報告—假收據」，證明邊張證據唔可信。", "黃伯—假收據—鑑證、黃伯—訂單簿—芬姐、黃伯—心意卡—蘭婆婆係三條鏈。", "關鍵邊：黃伯偽造、鑑證識破、影印改圖、俾訂金、寫錯日期、CCTV影到、心意卡俾蘭婆婆、黃伯寫卡、五十年夫妻、芬姐懷疑阿May。"],
    evidence: ["點一張證據卡睇詳情；可疑證物有🔬鑑證掣。", "花店收據、真收據樣本、真印章都可以鑑證對照。", "鑑證花店收據：影印網點、印章缺口、簽名圓圈會證明佢係假。"],
    conclude: ["邊個最驚驚喜落空，又去過影印店？假收據唔好揀入關鍵證據，會扣證據鏈分。", "關鍵證據揀3–4張：鑑證報告、訂單簿、CCTV、心意卡最有力。", "黃伯影印改收據，驚蘭婆婆失望；阿May無辜，芬姐寫錯日期。"]
  },
  epilogue: "黃伯向阿May同芬姐道歉，芬姐改返訂單日期，親手紮一束黃玫瑰。蘭婆婆收到花同心意卡，笑住話：「收據係假，你記得五十年，係真。」假收據俾小燈用貓爪印蓋住，貼喺偵探社檔案室，提醒暮探：證據都要驗，心意先最真。"
};

window.CASES = [TUTORIAL_CASE, CASE1, CASE2, CASE3];
window.CASE_DATA = TUTORIAL_CASE;
