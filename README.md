# 夢夢Online (GitHub Pages)

朋友連結: https://ssdev-dot.github.io/srepo/
對外名: 全新升級 · 香城進場 (v30 係內部代號, 唔好對外叫 v30)

## 檔案結構 (v29.5.9 分檔 + v29.6 副本遷移 + v29.7 音樂 SFX + v29.8 QA雙機/宣傳片預設開聲 + v29.9 RC + v29.9.1 RC自測13項修復 + v29.9.2 RC全界面尺寸檢查 + v29.9.3 RC面板下拉 + v29.9.4 RC全game responsive layout + v29.9.5 RC lag修復 + v29.9.6 RC全面板真下拉 + v29.9.7 RC自測8項修復 + v29.9.8 RC再測9項+功能面板左切修復)

| 檔案 | 內容 | 分工 |
|---|---|---|
| `index.html` (~22KB) | HTML 骨架: 首頁/創角/HUD DOM | 結構改動先掂 |
| `css/main.css` | 主樣式 (原 index.html 第一個 style) | 美工 UI |
| `css/ui.css` | UI 修復層樣式 v29.5.1–v29.5.7, 依原次序 | 美工 UI |
| `js/music.js` | 背景音樂核心: MUSIC_TRACKS + WebAudio 播放器 (必須喺 game.js 之前載入) | 音效 |
| `js/game.js` (~2MB) | 主遊戲邏輯 + 之後版本層 (會 Object.assign(MUSIC_TRACKS) 加曲) | 程式 |
| `js/ui-fixes.js` | UI 修復層 JS v29.5.1–v29.5.6, 依原次序 | 美工 UI / 程式 |
| `js/dungeons-v296.js` | v29.6 副本遷移: 日常冇怪/13探險副本/C三合一入口/討伐場/舊任務遷移 | 程式/策劃 |
| `js/audio-v297.js` | v29.7 三首定案(清晨出發/陽光石板路/海傍晚風+四室內變奏)+SFX+環境聲+三 bus 分開開關真靜音 | 音效 |
| `js/trailer.js` | 首頁宣傳片預設開聲自動播放 (瀏覽器擋有聲自動播時靜音 fallback, 首頁任何一下㩒即開聲) | 宣傳 |
| `assets/trailer-data.js` (~2.4MB) | 宣傳片 mp4 + poster 的 base64 | 宣傳 |

載入次序 (index.html 尾, 唔好亂改): music.js → game.js → ui.css → ui-fixes.js → dungeons-v296.js → audio-v297.js → trailer-data.js → trailer.js。
呢個次序係跟返拆檔前 inline 版本嘅 cascade/執行次序, 改次序會出閃爍/遮擋回歸。

## 點解宣傳片唔係 .mp4 檔

GitHub connector `push-files` 只收 UTF-8 文字檔, 推唔到二進制 mp4, 所以 base64 獨立成
`assets/trailer-data.js`: 瀏覽器分開 cache, 之後改 game 唔使再下載條片。
日後有二進制上載途徑, 換 `assets/trailer.mp4` 直連只需改 `js/trailer.js` 注入處。

## 改版規矩

- 改任何 css/js/assets 後, 將 index.html 入面對應 `?v=2996` query bump 做新版號, 避 Pages CDN 快取。
- 存檔 key/結構唔好改, 舊存檔必須保留遷移。
- 驗收基準: Ng 手機尺寸 915×425 橫屏真玩 (唔好用 1080p 代替), 城市 HUD ≤12%、戰鬥 ≤16%。
- 推送: GitHub connector push-files 只推改咗嘅檔上 main, 推送前核對遠端 head 同同步記錄一致,
  推送後核實線上 title (CDN 快取可能滯後, 用 `?v=` 繞快取, 唔好假稱已核實)。
- 三首定案已入 game (v29.7): 主題《清晨出發》首頁(宣傳片播完/跳過先播)、皇城《陽光石板路》、香城《海傍晚風》+四室內變奏;音樂/音效/環境三開關分開,結婚鐘經 sfx bus。

- v29.9 RC (凍結新功能,只修P0): Boss副本出口NPC移位唔再彈出、副本波次防雙觸發+timer runId守衛、通關派獎冪等、日常圖網絡怪過濾+spawnDyn豁免收窄、宣傳片遲載入唔蓋遊戲、車咹經sfx bus、神殿結晶獎勵欄位修正。

- v29.9.1 RC (915x425自測13項): 宣傳片唔遮職業卡、開場1.5秒快跳、任務/名牌唔疊、快捷語表情圖標唔遮搖桿、小地圖標籤入邊、冰室招牌避功能掣、副本出口移位、技能字清、地圖邊柔化、ticker完整、聊天縮細、功能面板唔切。修復層 `js/rc-fixes-v2991.js` 最後載入。

- v29.9.2 RC (915x425全界面尺寸): 對話改820px寬底部sheet、商店改780px雙欄面板、一般面板780px用盡橫屏、功能選單720px、聊天記錄78px快捷語248px、副本卡唔切字、戰棋右欄372px卡字完整。修復層 `js/all-ui-fixes-v2992.js` 最後載入。

- v29.9.3 RC (915x425截圖18項+所有面板可下拉): 對話820底部sheet唔依賴mode屬性、紅點只剩點唔顯示數字原因pill、任務條空時隱藏、狀態/小地圖/金幣時間入鏡、搖桿112、互動掣收細、canvas地點標籤同幀去重疊、所有面板(panel/menu/chat/quick/tactics)overflow-y auto觸控下拉防唔夠位。修復層 `js/fixes-v2993.js` 最後載入。

- v29.9.4 RC (全game responsive layout): 915x425/932x430/844x390/800x360/740x360/667x375橫屏 + 425x915/390x844直屏逐界面截圖量度;創角卡可捲+入game掣sticky、細橫屏縮放、直屏選單全屏/聊天貼邊/戰棋上下排、面板內層唔固定高、安全區env。修復層 `js/responsive-v2994.js` 最後載入。

- v29.9.5 RC (lag修復): 915x425量度 render每幀8-17ms(香城1842fill)係主因,定時器/mutation唔係。DPR上限1.5+自動降級、香城/霓虹街視口裁剪、離屏實體唔畫、同值style寫入no-op。修復層 `js/perf-v2995.js` 最後載入。

- v29.9.6 RC (全面板真下拉): 915x425逐個34功能面板真觸控拖曳審計,修前30個長面板拖唔郁(排行榜最明顯)。根源 #panelBody overflow-x:hidden 令overflow-y計做auto,變假捲動層食手勢+overscroll contain截斷鏈。修復層 `js/scroll-v2996.js` 最後載入:#panel單一真捲動層、panelInner/panelBody overflow visible、所有子元素pan-y(拖行/掣都捲)、compact面板(rank等)max-height封頂、關閉掣sticky、menu/chat/quick/tactics/title同步、假捲動層自動降級。驗收34/34+menu/chat真拖、排行榜50行拖到、舊存檔保留。

- v29.9.9 RC (915x425打磨8項): 版本牌一行唔換行+宣傳片PiP移右欄中段填空位、名牌放大18%+任務條不透明+技能字加大、功能選單少掣時3欄高掣填滿右邊、ticker浮喺聊天掣行上方唔同快捷語/表情爭位、聊天記錄跟內容縮高+收埋重複系統摺疊行、傷害彈字夾制唔再飛去畫面頂、排行榜離線加房間/每日/邀請快捷掣填底、導航加搜尋+地圖/NPC分類+20項/頁雙欄緊湊行(14頁減至約9頁)。修復層 `js/fixes-v2999.js` 最後載入。

- v29.9.10 RC (release P0/P1 + 平衡審計, 915x425真玩): 面板溢出根源 mmNav99 class 殘留清除+grid minmax(0,1fr)+全面板橫向封頂/縱向下拉; 死亡統一流程 HP0+面板互斥+安全區唔死+副本入口復活+reload死亡旗; Boss/特殊副本傳送門直入自動開run有怪+攻擊掣常駐(討伐場空場都顯示); 損壞存檔提示+原檔備份+完好備份一㩒還原+建立角色唔靜靜覆寫; 持久世界 relay 補 to 欄(定向訊息送到); 雲存檔衝突持久橫幅+自動上傳前查雲端版本; 經驗 clamp 倍率後封頂(唔跳級)+段上限唔卡級(Lv1 64/80 可升級); 道具使被動藥水+50%實裝(銃戰士+8%/噬魂吸血原有); 困難 atkMul 真正入傷害計算; HUD 城市11.1%/戰鬥13.9%(目標≤12/≤16); ticker 貼左邊單行; 舞台 pill 跨圖清除; 任務追蹤一㩒導航(殺怪去副本入口); 玩家可見開發者版本字清除, 對外只叫全新升級·香城進場(測試版), 未過正式門檻唔叫正式版。修復層 `js/fixes-v29910.js` 最後載入。未驗: 真雙機、真手機觸控/鍵盤/瀏海/FPS/喇叭、三種玩家Lv1-40、70項原清單、舊存檔多代遷移樣本。
