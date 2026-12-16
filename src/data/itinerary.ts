import type { ChecklistGroup, DayPlan } from '../types';
const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const dotonboriHotelLocation = { latitude: 34.670605, longitude: 135.506325 };
export const days: DayPlan[] = [
 { day:1,date:'12.23',weekday:'週三',theme:'大阪經典地標',location:'大阪市區',image:'大阪城與天守閣',note:'抵達後先寄放行李，上午至下午安排難波／道頓堀。16:00 後入住；抵達日行程偏滿，入住後的大阪城、新世界、Harukas 300 請依體力擇一區域，夜間以道頓堀為主。',stops:[
  {time:'09:00',title:'抵達關西國際機場',category:'機場',description:'去程航班預計 06:05 起飛、約 09:00 抵達 KIX；入境、領行李後預留至 10:00–10:15 再前往南海電鐵。',transit:'依你提供的航班時間；實際以航空公司通知為準。',map:maps('Kansai International Airport')},
  {time:'10:00–10:15',title:'搭南海電鐵空港線',category:'機場交通',latitude:34.4357,longitude:135.2439,description:'從關西機場搭乘南海電鐵前往難波，車程約 45 分鐘；班次與車種依當日時間確認。',transit:'預計 10:45–11:00 抵達南海難波站。',map:maps('Kansai Airport Station')},
  {time:'約 10:45–11:00',title:'抵達難波・前往飯店寄放行李',category:'住宿交通',...dotonboriHotelLocation,description:'從南海難波前往 Apartment Hotel 11 Dotonbori 8 寄放行李；入住時間為 16:00 後。',map:maps('Apartment Hotel 11 Dotonbori 8')},
  {time:'上午',title:'難波八阪神社',category:'神社・地標',latitude:34.66152,longitude:135.496693,description:'參觀約 12 公尺高的獅子殿。境內通常 6:00–17:00 開放，建議午前安排；授與所時間另行確認。',map:maps('難波八阪神社')},
  {time:'中午',title:'大阪高島屋',category:'百貨・伴手禮',latitude:34.6658,longitude:135.5012,description:'難波站上方百貨，B1 可選購伴手禮與食品。符合條件的旅客可持護照申請 Shopper’s Card，通常享 5% 折扣；部分品牌與商品不適用。',map:maps('大阪高島屋')},
  {time:'中午',title:'難波丸井（0101）',category:'百貨・購物',optional:true,latitude:34.6623,longitude:135.5017,description:'年輕潮流品牌購物點，依逛街時間彈性取捨。',map:maps('難波丸井 0101')},
  {time:'午餐擇一',title:'とんかつ KYK（難波 CITY）',category:'午餐選項',optional:true,latitude:34.6635,longitude:135.5020,description:'炸豬排套餐；米飯、沙拉與味噌湯續用規則以店內公告為準。',map:maps('とんかつ KYK なんばCITY')},
  {time:'午餐擇一',title:'Kusaka Curry（難波高島屋 8F）',category:'午餐選項',optional:true,latitude:34.6658,longitude:135.5012,description:'招牌炸豬排咖哩；營業時間與樓層資訊出發前再確認。',map:maps('Kusaka Curry 難波高島屋')},
  {time:'中午至午後',title:'戎橋筋商店街',category:'商店街・小吃',latitude:34.6669,longitude:135.5013,description:'往北逛商店街，可沿途選購老爺爺起司蛋糕、551 蓬萊肉包等；依店家排隊與營業狀況安排午餐或點心。',map:maps('戎橋筋商店街')},
  {time:'午後',title:'Bic Camera 難波店',category:'電器・購物',optional:true,latitude:34.6657,longitude:135.5015,description:'電器與生活用品採買；行李空間有限時可留到旅程後段再購物。',map:maps('Bic Camera 難波店')},
  {time:'午後',title:'千日前商店街・道具屋筋',category:'商店街・廚具',optional:true,latitude:34.6651,longitude:135.5061,description:'大阪廚房道具屋筋與周邊美食小吃，可依興趣散步。',map:maps('千日前道具屋筋商店街')},
  {time:'16:00 後',title:'飯店入住',category:'住宿',...dotonboriHotelLocation,description:'Apartment Hotel 11 Dotonbori 8；辦理入住並放置行李。',map:maps('Apartment Hotel 11 Dotonbori 8')},
  {time:'下午・彈性',title:'大阪城公園',nameEn:'Osaka Castle Park',category:'公園・地標',optional:true,latitude:34.6873,longitude:135.5262,description:'可免費逛公園、看天守閣外觀與護城河；進入天守閣另需購票，抵達日若時間緊可略過。',transit:'由難波搭大阪 Metro 前往谷町四丁目或森之宮。',map:maps('大阪城公園')},
  {time:'傍晚・彈性',title:'新世界本通商店街',category:'昭和街區・小吃',optional:true,latitude:34.6525,longitude:135.5061,description:'昭和風情街區，可逛串炸店與小吃。',map:maps('新世界本通商店街')},
  {time:'傍晚・彈性',title:'通天閣',nameEn:'Tsutenkaku Tower',category:'展望台・地標',optional:true,latitude:34.6525,longitude:135.5063,description:'可先看塔身外觀與新世界街景；若要入場，請預約時段並確認末班入場時間。',map:maps('通天閣')},
  {time:'夜間・彈性',title:'Harukas 300',nameEn:'Abeno Harukas 300',category:'展望台',optional:true,latitude:34.6461,longitude:135.5132,description:'付費展望台，可從高處看大阪夜景。成人當日票參考 ¥2,200；票價、營業時間與入場方式以官方最新資訊為準。',map:maps('Harukas 300')},
  {time:'晚上',title:'道頓堀夜景',category:'街區散步',latitude:34.6687,longitude:135.5013,description:'回到道頓堀看固力果招牌、河岸霓虹與商店街夜景。',map:maps('道頓堀固力果招牌')},
  {time:'晚餐選項',title:'福太郎本店',category:'晚餐・大阪燒',optional:true,latitude:34.6663,longitude:135.5023,description:'大阪燒名店；尖峰時段可能需排隊，建議依候位狀況安排。',map:maps('福太郎本店 大阪燒')},
  {time:'夜間・彈性',title:'道頓堀水上觀光船',category:'遊船',optional:true,latitude:34.6687,longitude:135.5030,description:'若持大阪周遊卡，可依當日適用規則與船班安排搭船；請先確認末班時間及是否需要預約。',map:maps('道頓堀水上觀光船')}
 ]},
 {day:2,date:'12.24',weekday:'週四',theme:'京都古都一日遊',location:'京都東山・市區',image:'清水寺與東山街景',note:'12/24 是星期四。主線建議放在瑠璃和服店、清水寺、三年坂／二年坂與 SEIVI；和服需於 17:00 前歸還。伏見稻荷可安排在還衣後；金閣寺位於另一區，若要去需取代部分東山行程。錦市場沒有整體公休日，但各店營業與休息日不同；市場商店組合提醒週三較多店休，這天請逐店確認。',stops:[
  {time:'08:00 左右',title:'大阪出發前往京都',category:'住宿出發',...dotonboriHotelLocation,description:'從 Apartment Hotel 11 Dotonbori 8 出發，前往清水五条站附近的瑠璃和服店。預留轉乘與步行時間。',transit:'可依當日交通選擇京阪電車或其他路線，前一晚確認班次。',map:maps('Apartment Hotel 11 Dotonbori 8 to RURI KIMONO Kyoto')},
  {time:'09:00',title:'瑠璃和服店',nameEn:'RURI KIMONO',category:'和服租借',latitude:34.9950,longitude:135.7714,description:'租借和服並含簡易髮型設計；官方營業時間 09:00–17:00，租借後需於 17:00 前歸還。著裝與髮型預留約 45–60 分鐘，依預約方案確認。',map:maps('瑠璃着物レンタル 京都 東橋詰町30-3')},
  {time:'約 10:00',title:'清水寺',nameEn:'Kiyomizu-dera Temple',category:'世界遺產・寺院',latitude:34.9949,longitude:135.7850,description:'穿和服參觀清水寺，並沿三年坂、二年坂散步拍照；停留時間依人潮與拍攝安排調整。',map:maps('清水寺 京都')},
  {time:'中午',title:'三年坂・二年坂',category:'東山街區',latitude:34.9973,longitude:135.7814,description:'清水寺周邊石板坡道與傳統街景，可沿路逛店、拍照；請預留回和服店歸還服裝的時間。',map:maps('三年坂 二年坂 京都')},
  {time:'午後',title:'SEIVI ARTISANAL MATCHA',category:'抹茶・咖啡',latitude:34.9980,longitude:135.7802,description:'手工抹茶與烘焙咖啡，適合在東山散步後小憩；營業時間與座位依店家公告。',map:maps('SEIVI ARTISANAL MATCHA and ROASTED Kyoto')},
  {time:'15:00 前・彈性',title:'御金神社',category:'神社・求財',optional:true,latitude:35.0116,longitude:135.7647,description:'求財金運名所。授與所參考時間 10:00–16:00；若前往，請安排在還和服前並留意移動時間。',map:maps('御金神社 京都')},
  {time:'午後・彈性',title:'錦市場',category:'市場・小吃',optional:true,latitude:35.0048,longitude:135.7648,description:'京都廚房，可逛市場與挑選小吃。12/24 為星期四，市場並非整體休市；各店營業時間及公休日不同，建議先確認想去的店。',map:maps('錦市場 京都')},
  {time:'17:00 前',title:'歸還和服',category:'和服歸還',latitude:34.9950,longitude:135.7714,description:'回瑠璃和服店完成歸還；店家官方標示 17:00 閉店，建議預留交通緩衝。',map:maps('瑠璃着物レンタル 京都')},
  {time:'還衣後・彈性',title:'伏見稻荷大社',nameEn:'Fushimi Inari Taisha',category:'神社・鳥居',optional:true,latitude:34.9671,longitude:135.7727,description:'千本鳥居與稻荷山參道可自由散步，境內全天開放、免門票；夜間步道較暗，請注意安全。',map:maps('伏見稻荷大社')},
  {time:'白天替代方案',title:'鹿苑寺（金閣寺）',nameEn:'Kinkaku-ji Temple',category:'世界遺產・寺院',optional:true,latitude:35.0394,longitude:135.7292,description:'金箔舍利殿倒映鏡湖池。與清水寺／東山相距較遠，需以金閣寺取代部分東山行程，並在 17:00 前入場。',map:maps('鹿苑寺 金閣寺 京都')},
  {time:'回大阪前・彈性',title:'京都塔',nameEn:'Nidec Kyoto Tower',category:'展望台',optional:true,latitude:34.9875,longitude:135.7593,description:'京都站前地標；展望室參考營業至 21:00（最終入場 20:30），成人票 ¥1,000。若時間充裕，可安排在京都站搭車回大阪前。',map:maps('京都塔')},
  {time:'晚間',title:'返回大阪',category:'住宿周邊',...dotonboriHotelLocation,description:'依當日最後停留點搭車返回大阪，回程班次以實際出發時間查詢。',map:maps('Apartment Hotel 11 Dotonbori 8')}
 ]},
 {day:3,date:'12.25',weekday:'週五',theme:'日本環球影城 USJ',location:'此花區',image:'日本環球影城園區',note:'已購買 4 張成人一日通行證，未購買快速通關。USJ 官方目前公布 12/25 營業時間為 09:00–22:00，仍可能調整；入園前查看官方 App 的設施等待時間與超級任天堂世界入場安排。',stops:[
  {time:'出發前',title:'入園準備清單',category:'已購票・無快速通關',latitude:34.6654,longitude:135.4323,description:'已購買日本環球影城成人一日通行證 4 張，未購買 Express Pass。出發前將電子票券與哈蜜熊爆米花桶兌換券存入手機；確認開園時間、官方 App 與超級任天堂世界入場方式。',map:maps('Universal Studios Japan')},
  {time:'09:00–22:00（官方暫定）',title:'Universal Studios Japan',nameEn:'Universal Studios Japan',category:'主題樂園',latitude:34.6654,longitude:135.4323,description:'持成人一日通行證入園，未購買快速通關；設施依一般排隊動線安排。哈利波特魔法世界、Super Nintendo World 與季節活動依當日營運及園區公告安排。另附哈蜜熊爆米花桶兌換券，可於園內販售車或店舖營業時間兌換。',transit:'由難波搭乘電車前往 Universal City；預留轉乘與入園安檢時間。',map:maps('Universal Studios Japan')},
  {time:'晚間',title:'Universal CityWalk',nameEn:'Universal CityWalk Osaka',category:'餐飲・購物',latitude:34.6677,longitude:135.4380,description:'園外餐飲與商店可作為離園後選擇，營業資訊待確認。',map:maps('Universal CityWalk Osaka')}
 ]},
 {day:4,date:'12.26',weekday:'週六',theme:'市場巡禮・勝尾寺・梅田夜景',location:'大阪市區・箕面・梅田',image:'勝尾寺的達摩祈願',note:'早上先逛黑門市場或木津市場，建議擇一，並提早前往勝尾寺。木津市場店家約 06:00 開始營業，多數約 11:00 前後結束；12/26 為星期六，出發前仍請查看市場年末日曆。勝尾寺週六通常開放至 18:00。下午梅田購物點很多，建議選 2–3 個；晚上可看中之島與御堂筋燈飾。中央公會堂投影映射已於 12/25 結束。',stops:[
  {time:'06:30–08:30・擇一',title:'木津市場',category:'市場・海鮮',optional:true,latitude:34.6585,longitude:135.4995,description:'大阪木津卸売市場。店家約 06:00 開始營業，多數約 11:00 前後結束，建議早上前往；各店時間不同，12/26 年末營業安排請查官方日曆。',map:maps('大阪木津卸売市場')},
  {time:'07:00–09:00・擇一',title:'黑門市場',category:'市場・海鮮小吃',optional:true,latitude:34.6655,longitude:135.5063,description:'大阪市區市場，可逛海鮮、壽司與小吃攤；與木津市場擇一即可，個別店家營業時間不同。',map:maps('黑門市場')},
  {time:'上午',title:'勝尾寺',nameEn:'Katsuo-ji Temple',category:'寺院・達摩祈福',latitude:34.8648,longitude:135.4906,description:'箕面山達摩祈福名寺。成人入山志納料 ¥500；週六參拜時間通常 08:00–18:00（最終受付 17:30），交通與年末安排出發前確認。',transit:'建議由箕面萱野站轉乘直行巴士或預約計程車；週末人潮與巴士班次請預留緩衝。',map:maps('勝尾寺')},
  {time:'下午',title:'阪急梅田本店',category:'百貨・甜點伴手禮',latitude:34.7022,longitude:135.4981,description:'梅田百貨購物與 B1 甜點伴手禮；退稅條件與櫃台流程以店舖公告為準。',map:maps('阪急梅田本店')},
  {time:'午後・彈性',title:'grenier 梅田店',category:'甜點・咖啡',optional:true,latitude:34.7022,longitude:135.4981,description:'阪急百貨 1F 的烘焙甜點店，招牌焦糖烤布蕾千層酥；營業與排隊狀況依店舖公告。',map:maps('grenier 梅田店')},
  {time:'午後・彈性',title:'HEP FIVE 摩天輪',category:'購物・地標',optional:true,latitude:34.7033,longitude:135.5008,description:'紅色摩天輪可從外面免費看；搭乘摩天輪另需購票並確認營運狀態。',map:maps('HEP FIVE 梅田')},
  {time:'午後・彈性',title:'Grand Front Osaka',category:'購物・餐飲',optional:true,latitude:34.7053,longitude:135.4905,description:'餐飲、時尚與設計商店，可依興趣選逛。',map:maps('Grand Front Osaka')},
  {time:'午後・彈性',title:'LUCUA 大阪',category:'購物・餐飲',optional:true,latitude:34.7029,longitude:135.4960,description:'日系品牌與美食商場；可和阪急、Grand Front 擇選。',map:maps('LUCUA Osaka')},
  {time:'下午茶・彈性',title:'bills LUCUA 1100',category:'餐廳・鬆餅',optional:true,latitude:34.7029,longitude:135.4960,description:'LUCUA 1100 7F，招牌 Ricotta 鬆餅；營業與候位依店舖公告。',map:maps('bills Osaka LUCUA 1100')},
  {time:'下午茶・彈性',title:'HARBS 大丸梅田店',category:'甜點・蛋糕',optional:true,latitude:34.7021,longitude:135.4961,description:'大丸梅田 6F，可選水果千層蛋糕；營業時間依百貨公告。',map:maps('HARBS 大丸梅田店')},
  {time:'傍晚・彈性',title:'梅田藍天大廈空中庭園',category:'地標・展望台',optional:true,latitude:34.7053,longitude:135.4900,description:'可在外觀欣賞雙塔建築；如要進入空中庭園觀景台則需購票。',map:maps('梅田藍天大廈')},
  {time:'午後・彈性',title:'天神橋筋商店街',category:'商店街',optional:true,latitude:34.7078,longitude:135.5120,description:'長距離商店街，可選一小段散步；若時間不足可略過，避免影響晚間燈飾安排。',map:maps('天神橋筋商店街')},
  {time:'傍晚',title:'中之島公園',category:'河岸散步',latitude:34.6937,longitude:135.5058,description:'沿河岸步道散步拍照，可銜接大阪市中央公會堂外觀與中之島イルミネーションストリート。',map:maps('中之島公園')},
  {time:'傍晚・夜間',title:'大阪市中央公會堂',category:'歷史建築・夜景',latitude:34.6937,longitude:135.5058,description:'欣賞大正時代紅磚建築外觀與夜景。中央公會堂投影映射於 12/25 結束，12/26 沒有場次。',map:maps('大阪市中央公會堂')},
  {time:'夜間',title:'御堂筋燈飾',category:'冬季燈飾',latitude:34.6927,longitude:135.5018,description:'御堂筋沿線約 4 公里燈飾，官方期間至 12/31，12/26 可免費觀賞；點燈時間參考 17:00–25:00。',map:maps('御堂筋イルミネーション')}
 ]},
 {day:5,date:'12.27',weekday:'週日',theme:'收拾行李・返程',location:'大阪 → 台北',image:'關西機場出境大廳',note:'返程日不安排觀光。建議依行李、交通與報到需求預留充足時間。',stops:[
  {time:'08:00–08:15',title:'飯店出發',category:'住宿',...dotonboriHotelLocation,description:'辦理退房，前往關西國際機場。以 09:00–09:30 抵達 KIX T1 為目標，預留交通與報到時間。',transit:'可搭千日前線一站至難波，再轉南海電鐵；四人行李較多也可評估預約接送。',map:maps('Apartment Hotel 11 Dotonbori 8')},
  {time:'09:00–09:30',title:'抵達關西機場',category:'機場',latitude:34.4273,longitude:135.2440,description:'預留報到、托運、安檢與出境時間。',map:maps('Kansai International Airport')},
  {time:'12:00',title:'VZ567 起飛',description:'關西 KIX → 台北 TPE，預計 14:15 抵達。'}
 ]}
];
export const checklist: ChecklistGroup[] = [
 {stage:'出發前一週',category:'護照與航班',items:['確認護照效期與入境所需文件','確認去程 VZ566 / 回程 VZ567 航班資訊','完成線上報到與行李規定確認','Visit Japan Web：登錄旅客資料與入境計畫，完成入境審查及海關申報']},
 {stage:'出發前一週',category:'住宿與交通',items:['抵達前三天查看飯店 Check-in Link 並完成登錄','確認 4 位住客的房間數與行李寄放方式','決定南海電鐵車種並下載地圖／乘車工具']},
 {stage:'出發前一週',category:'門票與景點',items:['將 USJ 電子票券及哈蜜熊爆米花桶兌換券存入手機，確認官方 App 與任天堂世界入場安排','查看勝尾寺及京都景點最新公告','確認和服拍攝會合資訊與道頓堀遊船安排']},
 {stage:'出發前一天',category:'餐廳與購物',items:['出發前核對餐廳營業時間與公休日','確認需要預約的餐廳及候位安排','整理市場、百貨與購物清單']},
 {stage:'出門前',category:'網路與電子用品',items:['準備 eSIM / Wi-Fi 與充電器','攜帶行動電源、轉接需求確認','下載離線地圖與重要文件']},
 {stage:'出發前一天',category:'衣物與天氣',items:['出發前查看大阪、京都天氣','準備保暖外套與舒適步行鞋','備妥雨具與常用藥品']}
];
