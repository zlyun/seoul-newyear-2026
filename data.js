window.SEOUL_DATA = (() => {
  const CATEGORIES = {
    home: { label: "民宿·交通", color: "#161b26", short: "宿/交" },
    menswear: { label: "休闲男装", color: "#2563eb", short: "男装" },
    womens: { label: "女装·包袋·Alo·Goyard", color: "#c84b31", short: "女装" },
    beauty: { label: "美妆·Olive Young", color: "#10b981", short: "美妆" },
    eyewear: { label: "眼镜·鸭舌帽", color: "#d97706", short: "帽镜" },
    perfume: { label: "香氛·免税店", color: "#8b5cf6", short: "香免" },
    food: { label: "美食·咖啡", color: "#e11d48", short: "美食" },
    clinic: { label: "皮肤科·景点·美发", color: "#0f766e", short: "体验" }
  };

  const VERIFIED_NOTICES = [
    {
      tag: "跨年烤肉替换",
      level: "danger",
      title: "已剔除乙支路闭店烤肉，改选世光羊大肠/莲陀钵",
      text: "原 양미옥 을지로본점（火灾闭店）与 오발탄 乙支路店已闭店，우일집 缺纯牛排部位；已更换为明洞/乙支路交界的 세광양대창 을지로3가점（명동9길 45 2F，营业至 22:30，支持 CatchTable）及莲陀钵/忠武路 Obaltan。"
    },
    {
      tag: "12/31 省时 45 分钟",
      level: "info",
      title: "12/31 雨夹雪：砍纛岛汉江，圣水瘦身",
      text: "12/31 雨夹雪约60%、夜间-12°C结冰，砍纛岛汉江户外段；圣水只留核心店，LONGTAKE/CHANEL快闪12/31最后一天可选。免税线上单12/31中午前下完。交通全程Mobile T-money即可，乐天免费卡明洞顺路再领。"
    },
    {
      tag: "1/1 跳过新罗免税店",
      level: "info",
      title: "免税线上单 12/31 中午前下完，1/1 直奔汉南洞",
      text: "线上免税一般须返程前48小时、实际按12/31中午前下完；乐天Same Day Pickup带标商品可起飞前3小时。1/1跳过新罗，做完皮肤科直接去汉南洞。"
    },
    {
      tag: "1/1 皮肤科与替尔泊肽",
      level: "danger",
      title: "延世路 1/1 营业未确认 · 必须吃早餐",
      text: "节假日医院有休诊/缩时风险，微信 Yonseiro_Clinic 无公开佐证、询价未发，须先核对联系方式再确认 1/1 营业与 2+2 并行（备选 강남 오션의원 节假日 10:00–19:00）。用替尔泊肽 1/1 早切忌空腹，须吃高蛋白早餐！"
    },
    {
      tag: "深夜与元旦餐厅避雷",
      level: "warn",
      title: "剔除非 24h 夜宵与 1/1 休店/午休踩坑餐厅",
      text: "12/30 弘大 이대조뼈다귀 22:30 截单已降级移除，主推 24h 保承会馆/豚寿百；1/1 장수삼계탕 休店已移除、한남북엇국 午休 15:00–17:00，新增无休稳开的光化门美进、黄生家刀削面、Downtowner 与 Solsot。"
    },
    {
      tag: "跨年交通 & 独行室内线",
      level: "warn",
      title: "跨年夜 18:00 起钟路封路 · 改乘 02:00 延长地铁",
      text: "12/31 钟阁站 23:00–01:00 不停车且管制区打不到车，请 23:30–00:15 走至乙支路3街/市厅坐延长地铁回麻浦保睡眠。1/1 西村各大美术馆多闭馆，独行 1 人已改走全开放的室内暖气线（Ground Seesaw→GRANHAND→茶屋→教保文库）。"
    },
    {
      tag: "1/2 返程与地址修正",
      level: "danger",
      title: "6011 到 T2 需 70–80 分 + 寄存柜缺口 + San San Gear 新址",
      text: "麻浦区厅仅 ~1 个大箱柜，第 2 批请放民宿到 11:15 再去望远市场（09:45–10:45 美食齐）；第 3 批可用弘大 T-Luggage。San San Gear 已更正为 잔다리로 36 (2~3층)，Adidas 明洞为 명동8길 27。"
    },
    {
      tag: "图钉与风险说明",
      level: "muted",
      title: "红标 = 1/1 闭店风险 (4) · 灰钉 = 门牌待核对",
      text: "汉南 4 家高闭店风险（Mardi/OPEN YY/Nonfiction/BORNTOSTANDOUT）已标红；Stand Oil/PESADE/CAYL/Wooyoungmi 已移至「待核对」。灰色虚线图钉仅街区大致位置，到附近请点 Naver Map 核对门牌。"
    }
  ];

  const UNVERIFIED_CLOSED_HANNAM = [
    {
      name: "Stand Oil（汉南点已移除）",
      kr: "스탠드오일",
      status: "汉南洞无此店（2026-12-06 核实）",
      note: "实体旗舰店位于圣水洞 연무장11길 19（已保留在 Day 2 圣水路线中），汉南洞不钉点。"
    },
    {
      name: "PESADE 汉南",
      kr: "페사드 한남",
      status: "闭店/待核对（2026-12-06 核实）",
      note: "官网原址为 이태원로49길 16，按 12/6 核实存在闭店/位置变动情况，已从汉南洞地图移除。"
    },
    {
      name: "CAYL 汉南",
      kr: "케일",
      status: "汉南无独立直营店（2026-12-06 核实）",
      note: "汉南无独立直营门店（仅在买手店 BEAKER 汉南 이태원로 241 等寄售），已从汉南单独钉点移出。"
    },
    {
      name: "Wooyoungmi 汉南",
      kr: "우영미 한남",
      status: "汉南洞无此店（2026-12-06 核实）",
      note: "汉南洞无店（韩国首家独栋旗舰位于相邻梨泰院 이태원로27길 34-1），已从汉南洞地图移除。"
    }
  ];

  const DAY_META = [
    { id: "all", label: "全部 4 天路线", color: "#1b2845" },
    { id: "1", label: "Day 1 · 12/30 落地", color: "#8b5cf6" },
    { id: "2", label: "Day 2 · 12/31 岛山+圣水+明洞（雨夹雪版）", color: "#c84b31" },
    { id: "3", label: "Day 3 · 1/1 皮肤科+汉南", color: "#1d7874" },
    { id: "4", label: "Day 4 · 1/2 分批补逛+返程", color: "#2563eb" }
  ];

  const DISTRICTS = [
    { id: "seoul", label: "首尔全景", center: [37.548, 126.978], zoom: 12 },
    { id: "gangnam", label: "江南 Goyard + 岛山 (10店)", center: [37.5235, 127.0365], zoom: 15 },
    { id: "seongsu", label: "圣水 (18店)", center: [37.5390, 127.0585], zoom: 14 },
    { id: "myeongdong", label: "明洞 + 乙支路", center: [37.5646, 126.9885], zoom: 15 },
    { id: "jongno", label: "钟路 + 西村 + 景福宫", center: [37.5758, 126.9788], zoom: 15 },
    { id: "hannam", label: "汉南洞 (19店)", center: [37.5362, 127.0022], zoom: 16 },
    { id: "hongdae", label: "麻浦 + 弘大 + 望远 + 合井", center: [37.5578, 126.9165], zoom: 14 }
  ];

  const PLACES = [
    // === BASE & TRANSIT ===
    {
      id: "verdi-stay",
      name: "Verdi Stay 威尔第民宿",
      en: "Verdi Stay",
      kr: "베르디 스테이 마포구청",
      searchKr: "서울특별시 마포구 월드컵로32길 29",
      lat: 37.56276,
      lng: 126.90621,
      days: ["1", "2", "3", "4"],
      seq: "宿",
      major: true,
      category: "home",
      district: "hongdae",
      time: "全程住宿大本营",
      desc: "麻浦区成山洞 278-36（2026 新建带电梯白色 5 层建筑，401 室）。距 6 号线麻浦区厅站 4 号口步行 4–6 分钟，街角即有 CU 便利店；1/2 第 2 批可询问房东暂存行李至 11:15。"
    },

    // === DAY 1: HONGDAE LATE NIGHT (VERIFIED 24H) ===
    {
      id: "boseung-hoegwan",
      name: "保承会馆 弘大直营店（24h首选）",
      en: "Boseung Hoegwan Hongdae",
      kr: "보승회관 홍대직영점",
      searchKr: "서울 마포구 어울마당로 131",
      lat: 37.55617,
      lng: 126.92441,
      days: ["1"],
      seq: "1A",
      major: true,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30–24:00（24h 연중무휴）",
      desc: "어울마당로 131。已核实 24 小时营业、支持桌边中文平板自助点餐直接刷卡（0 语言障碍，人均约 90 RMB）！群友强推一人份脊骨汤（뼈해장국），猪肉汤饭/血肠汤饭/白切肉一次配齐，20:30 落地进城不用赶截单。"
    },
    {
      id: "donsubaek-hongdae",
      name: "豚寿百 弘大直营店（24h首选）",
      en: "Donsubaek Hongdae",
      kr: "돈수백 홍대직영점",
      searchKr: "서울 마포구 홍익로6길 74",
      lat: 37.55695,
      lng: 126.92527,
      days: ["1"],
      seq: "1B",
      major: true,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30–24:00（周二至六 24h）",
      desc: "홍익로6길 74（弘大 8 号口）。老牌清汤猪肉汤饭，周二至周六 24 小时营业，冬夜暖胃零油烟。"
    },
    {
      id: "myth-jokbal",
      name: "Myth 猪脚小姐 弘大总店（需赶 23:00 截单）",
      en: "Myth Jokbal Hongdae",
      kr: "미쓰족발 홍대본점",
      lat: 37.55573,
      lng: 126.92384,
      days: ["1"],
      seq: "1C",
      major: false,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30 前到店（LO 23:00）",
      desc: "弘大 8 号口。蒜蓉+原味半半猪蹄配热辣刀削面，但 23:00 截单较紧，仅适合航班准点且 22:30 前能赶到；若延误直接去保承会馆/豚寿百（原备选 이대조뼈다귀 已改 22:30 截单已剔除）。"
    },

    // === DAY 2 MORNING: HONGDAE HAIRCUT + YEONNAM + OLIVE YOUNG ===
    {
      id: "juno-hair-hongdae",
      name: "JUNO HAIR 弘大入口店",
      en: "JUNO HAIR Hongdae Station",
      kr: "준오헤어 홍대입구역점",
      lat: 37.55698,
      lng: 126.92465,
      days: ["2"],
      seq: "1",
      major: true,
      category: "clinic",
      district: "hongdae",
      time: "12/31 · 09:30–10:45（1人剪发）",
      desc: "大型连锁极稳，部分设计师支持中文（女生约 4 万₩起 / 男生约 3.5 万₩起）。建议提前在 Klook/KKday 约 09:30 开门第一批；同区备选 NaNalog（나나로그）。"
    },
    {
      id: "nanalog-hongdae",
      name: "NaNalog 弘大店（备选）",
      en: "NaNalog Hair Hongdae",
      kr: "나나로그",
      lat: 37.55885,
      lng: 126.92312,
      days: ["2"],
      approx: true,
      category: "clinic",
      district: "hongdae",
      time: "12/31 · 09:30 备选",
      desc: "小脸剪裁与个人发型咨询口碑极佳，可通过 Instagram DM 预约；同类型简约潮牌风格备选 AARKIN Hair Salon。"
    },
    {
      id: "travel-maker",
      name: "Travel Maker 延南早午餐",
      en: "Travel Maker",
      kr: "트래블메이커",
      lat: 37.56085,
      lng: 126.92462,
      days: ["2"],
      seq: "1+",
      major: false,
      approx: true,
      category: "food",
      district: "hongdae",
      time: "12/31 · 09:30–10:15（其余4人）",
      desc: "弘大服装店 11:00 才开，另外 4 人步行 5 分钟逛延南洞吃美式早午餐热食暖身。"
    },
    {
      id: "randys-donuts",
      name: "Randy's Donuts 延南店",
      en: "Randy's Donuts Yeonnam",
      kr: "랜디스도넛 연남점",
      lat: 37.56217,
      lng: 126.92265,
      days: ["2"],
      category: "food",
      district: "hongdae",
      time: "12/31 · 09:30–10:15（其余4人）",
      desc: "延南洞延特勒公园旁热门早开甜甜圈与热美式咖啡点。"
    },
    {
      id: "tailor-coffee",
      name: "Tailor Coffee 延南店",
      en: "Tailor Coffee Yeonnam",
      kr: "테일러커피 연남",
      lat: 37.56124,
      lng: 126.92554,
      days: ["2"],
      approx: true,
      category: "food",
      district: "hongdae",
      time: "12/31 · 09:30–10:15（其余4人）",
      desc: "老牌人气精品咖啡店，招牌奶油摩卡 Cream Mocha 冬季极治愈。"
    },
    {
      id: "oliveyoung-hongdae-town",
      name: "Olive Young 弘大 Town 店",
      en: "Olive Young Hongdae Town",
      kr: "올리브영 홍대 타운",
      lat: 37.55656,
      lng: 126.92425,
      days: ["2", "3"],
      category: "beauty",
      district: "hongdae",
      time: "12/31 10:15–10:45 / 1/1 晚补货",
      desc: "紧邻 JUNO HAIR 与弘大 8 号口，10:00–23:00 营业且元旦正常开！4 人等待剪发时可先扫基础日用品。"
    },

    // === DAY 2 LATE MORNING: GANGNAM GOYARD + DOSAN PARK LOOP ===
    {
      id: "galleria-east",
      name: "Galleria 名品馆 EAST 1F · Goyard",
      en: "Galleria Luxury Hall EAST",
      kr: "갤러리아백화점 명품관 EAST",
      searchKr: "서울 강남구 압구정로 407",
      lat: 37.52845,
      lng: 127.04145,
      days: ["2"],
      seq: "2",
      major: true,
      category: "womens",
      district: "gangnam",
      time: "12/31 · 11:15–12:00（首选）",
      desc: "압구정로 407（狎鸥亭罗德奥站 7 号口），首尔 Goyard 狗牙包货源最全、可拿色卡挑选。12/31 营业至 20:00（1/1 元旦闭店）。务必带实体护照退税约 6%–7%。"
    },
    {
      id: "alo-dosan",
      name: "Alo Yoga 岛山旗舰大店（B2–4F · 强推）",
      en: "Alo Dosan Flagship",
      kr: "알로 도산",
      searchKr: "서울 강남구 도산대로45길 11",
      lat: 37.52355,
      lng: 127.03689,
      days: ["2"],
      seq: "2+",
      major: true,
      category: "womens",
      district: "gangnam",
      time: "12/31 · 12:10–13:10 岛山顺路圈",
      desc: "도산대로45길 11（距 Galleria EAST 步行约 10 分钟，11:00–20:00）。B2–4F 亚洲首家大店，远胜 1F+B1 的汉南店！（注：B1–B2 康养俱乐部为会员/预约制饮品区，非普通走入式咖啡馆）。"
    },
    {
      id: "haus-nowhere-dosan",
      name: "HAUS NOWHERE DOSAN（GM+Tamburins+Nudake）",
      en: "HAUS NOWHERE DOSAN",
      kr: "하우스 노웨어 도산",
      searchKr: "서울 강남구 압구정로46길 50",
      lat: 37.52581,
      lng: 127.03590,
      days: ["2"],
      category: "perfume",
      district: "gangnam",
      time: "12/31 · 12:10–13:10 岛山圈",
      desc: "압구정로46길 50（原 Haus Dosan 2025 年更名升级，11:00–21:00）。B1 Nudake + 2–3F Gentle Monster + 4F Tamburins 一栋逛完，省去圣水再排队！"
    },
    {
      id: "mardi-dosan",
      name: "Mardi Mercredi 岛山旗舰店（带咖啡）",
      en: "Mardi Mercredi Dosan",
      kr: "마르디 메크르디 도산",
      searchKr: "서울 강남구 언주로164길 13",
      lat: 37.52550,
      lng: 127.03522,
      days: ["2"],
      category: "womens",
      district: "gangnam",
      time: "12/31 · 12:10–13:10 岛山圈（12:00开）",
      desc: "언주로164길 13（12:00–20:00）。12/31 工作日 100% 营业，在这里提前买齐小雏菊，直接避开 1/1 汉南总店 19:00 早闭与元旦闭店风险！"
    },
    {
      id: "grove-apgujeong",
      name: "Grove 狎鸥亭旗舰店",
      en: "Grove Apgujeong",
      kr: "그로브 압구정",
      searchKr: "서울 강남구 언주로164길 39",
      lat: 37.52546,
      lng: 127.03675,
      days: ["2"],
      category: "womens",
      district: "gangnam",
      time: "12/31 · 12:10–13:10 岛山圈",
      desc: "언주로164길 39（11:00–21:00），就在 Mardi 岛山旁，顺路逛完复古学院风针织与牛仔裤。"
    },
    {
      id: "shinsegae-gangnam",
      name: "新世界百货 江南店 2F · Goyard（备选）",
      en: "Shinsegae Gangnam",
      kr: "신세계백화점 강남점",
      lat: 37.50411,
      lng: 127.00403,
      days: ["2"],
      category: "womens",
      district: "gangnam",
      time: "12/31 · 备选专柜",
      desc: "高速巴士客运站，如 Galleria 未遇到心仪颜色可作备选调货。"
    },
    {
      id: "hyundai-trade-center",
      name: "现代百货 贸易中心店 1F · Goyard（备选）",
      en: "Hyundai Dept. Trade Center",
      kr: "현대백화점 무역센터점",
      lat: 37.50849,
      lng: 127.05956,
      days: ["2"],
      category: "womens",
      district: "gangnam",
      time: "12/31 · 备选专柜",
      desc: "COEX 三成站旁，人相对少不用排长队。"
    },
    {
      id: "cheongdam-sundubu",
      name: "清潭嫩豆腐 本店（岛山顺路热汤）",
      en: "Cheongdam Sundubu Main",
      kr: "청담순두부 본점",
      searchKr: "서울 강남구 도산대로53길 19",
      lat: 37.52442,
      lng: 127.03837,
      days: ["2"],
      category: "food",
      district: "gangnam",
      time: "12/31 · 12:30–13:15 岛山圈午餐",
      desc: "도산대로53길 19（距 Alo Dosan / Grove 步行约 5 分钟，Tel 02-545-4840；过去以 24h 闻名，近年营业时间可能调整如 08:00–23:00，周四午间稳开）。墙上众多明星签名，招牌海鲜豆腐汤（해물순두부）与牛肉菌菇豆腐汤（소고기버섯순두부），热腾腾暖胃，人均约 85 RMB。"
    },
    {
      id: "sinsa-sogopchang-main",
      name: "新沙牛肠 总店（12/30 跨江夜宵备选）",
      en: "Sinsa Sogopchang Main",
      kr: "신사소곱창 신사본점",
      searchKr: "서울 강남구 압구정로2길 62",
      lat: 37.51777,
      lng: 127.02144,
      days: ["1"],
      category: "food",
      district: "gangnam",
      time: "12/30 · 备选（16:00–01:00 · LO 00:10）",
      desc: "강남구 압구정로2길 62（林荫道）。招牌牛小肠/大肠/牛肚拼盘（不吃肥可单点小肠+牛胃，送泡面、必加炒饭与土豆年糕，人均约 150–190 RMB）。⚠️ 距麻浦民宿跨江约 15 公里（夜间打车单程 25–35 分），且仅卖内脏无普通韩牛；如 12/30 晚改吃这家，12/31 晚建议改吃非烤肉（如乌达里家酱蟹）避免连吃两晚烤肉。"
    },

    // === DAY 2 AFTERNOON: SEONGSU PRUNED 6 CORE + TTUKSEOM RAMYEON ===
    {
      id: "musinsa-standard-seongsu",
      name: "Musinsa Standard 圣水店",
      en: "Musinsa Standard Seongsu",
      kr: "무신사 스탠다드 성수",
      lat: 37.54148,
      lng: 127.05942,
      days: ["2"],
      seq: "3",
      major: true,
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 13:25–16:30（圣水核心线）",
      desc: "演武场路 83。高性价比韩式基础款：宽松神裤（牛仔/工装/卫裤）、重磅卫衣，可直接退税。"
    },
    {
      id: "musinsa-daerim",
      name: "Musinsa Store 大林仓库",
      en: "Musinsa Store Daerim Changgo",
      kr: "무신사 스토어 성수 대림창고",
      lat: 37.54182,
      lng: 127.05646,
      days: ["2"],
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 圣水必逛主馆（11:00–22:00）",
      desc: "圣水二路 78，由红砖老仓库改造的超大型男女潮牌买手馆，一次试穿多个设计师与山系/街头男装品牌。"
    },
    {
      id: "eql-seongsu",
      name: "EQL Grove 圣水",
      en: "EQL Seongsu",
      kr: "EQL 성수",
      lat: 37.54265,
      lng: 127.05875,
      days: ["2"],
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 圣水买手大店（11:00–20:00）",
      desc: "演武场 15 街 11。现代百货旗下大型设计师集合店，兼具休闲质感男装、女装与配饰。"
    },
    {
      id: "satur-seongsu",
      name: "SATUR 圣水旗舰店",
      en: "SATUR House Seongsu",
      kr: "세터 성수",
      lat: 37.54215,
      lng: 127.05545,
      days: ["2"],
      approx: true,
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 圣水主街（12:00–20:00）",
      desc: "松弛感周末男装与对大头围/方圆脸最友好的低饱和棒球帽、撞色针织衫必买。"
    },
    {
      id: "coor-seongsu",
      name: "COOR 圣水旗舰店",
      en: "COOR Seongsu",
      kr: "쿠어 성수",
      lat: 37.54336,
      lng: 127.05732,
      days: ["2"],
      approx: true,
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 圣水",
      desc: "极简干净轮廓的韩国男生休闲装代表，外套与宽松长裤剪裁利落。"
    },
    {
      id: "yeseyesee-seongsu",
      name: "Yeseyesee & Thisisneverthat 圣水选品",
      en: "Yeseyesee / Thisisneverthat",
      kr: "예스아이씨 성수",
      lat: 37.54274,
      lng: 127.05692,
      days: ["2"],
      approx: true,
      category: "menswear",
      district: "seongsu",
      time: "12/31 · 圣水选品",
      desc: "美式复古街头宽松拼色夹克、阔腿工装裤与重磅棉裤（可在大林仓库/Musinsa 顺路一站试穿）。"
    },
    {
      id: "matin-kim-seongsu",
      name: "Matin Kim 圣水旗舰店（可移至明洞）",
      en: "Matin Kim House Seongsu",
      kr: "마뗑킴 성수",
      lat: 37.54356,
      lng: 127.05482,
      days: ["2"],
      approx: true,
      category: "womens",
      district: "seongsu",
      time: "12/31 · 圣水（或明洞店营业至 22:00）",
      desc: "必买金属铁牌抓皱包与针织冷帽。如圣水时间紧，明洞旗舰店（명동8길 15）营业至 22:00，更不赶！"
    },
    {
      id: "stand-oil-seongsu",
      name: "Stand Oil 圣水旗舰店",
      en: "Stand Oil Flagship Seongsu",
      kr: "스탠드오일 성수",
      lat: 37.54255,
      lng: 127.05768,
      days: ["2"],
      category: "womens",
      district: "seongsu",
      time: "12/31 · 圣水（11:00–20:00）",
      desc: "演武场 11 街 19！Stand Oil 汉南洞无店，此圣水店必逛！试 Butter 奶油包与 Chubby Bag。"
    },
    {
      id: "adidas-seongsu",
      name: "Adidas Originals 圣水旗舰店",
      en: "Adidas Originals Seongsu",
      kr: "아디다스 오리지널스 성수",
      lat: 37.54318,
      lng: 127.05292,
      days: ["2"],
      category: "womens",
      district: "seongsu",
      time: "12/31 · 演武场路 32（11:00–22:00）",
      desc: "看 Samba / Gazelle 热门配色与圣水城市限定服饰（晚间明洞 M-Plaza 旗舰店再做 DIY 徽章定制）。"
    },
    {
      id: "blue-elephant-seongsu",
      name: "Blue Elephant 蓝象眼镜圣水（可移至明洞）",
      en: "Blue Elephant Seongsu",
      kr: "블루엘리펀트 성수",
      lat: 37.54242,
      lng: 127.05408,
      days: ["2"],
      approx: true,
      category: "eyewear",
      district: "seongsu",
      time: "12/31 · 圣水（明洞店开到 23:00）",
      desc: "约 250–300 元的 GM 平替（RANGER/PANA/BRANDON/ZED）。明洞店（명동8길 39）开到 23:00，圣水来不及可直接晚上逛明洞店。"
    },
    {
      id: "nyunyu-seongsu",
      name: "NYUNYU 圣水店（可移至明洞）",
      en: "NYUNYU Seongsu",
      kr: "뉴뉴 성수",
      lat: 37.54205,
      lng: 127.05582,
      days: ["2"],
      approx: true,
      category: "womens",
      district: "seongsu",
      time: "12/31 · 圣水（明洞店开到 23:00）",
      desc: "1–2 万韩元饰品发夹。明洞店（명동4길 22）营业至 23:00，圣水时间紧张可放晚上明洞慢挑。"
    },
    {
      id: "oliveyoung-n-seongsu",
      name: "Olive Young N 圣水旗舰店",
      en: "Olive Young N Seongsu",
      kr: "올리브영N 성수",
      lat: 37.54421,
      lng: 127.05438,
      days: ["2"],
      seq: "3+",
      major: true,
      category: "beauty",
      district: "seongsu",
      time: "12/31 · 圣水压轴（10:00–22:00）",
      desc: "演武场 7 街 13（圣水站 4 号口）。全韩最大 5 层体验型旗舰店，货最全且不拥挤！在这里买独岛水/Celimax/Round Lab防晒/hetras/Snuggle/Rejuran面霜（≤₩27,000才拿）并凑Mastercard篮子，带护照现场免税。"
    },
    {
      id: "tamburins-seongsu",
      name: "TAMBURINS 圣水旗舰店",
      en: "TAMBURINS Seongsu",
      kr: "탬버린즈 성수",
      lat: 37.54192,
      lng: 127.05355,
      days: ["2"],
      approx: true,
      category: "perfume",
      district: "seongsu",
      time: "12/31 · 圣水（上午已去岛山可跳过）",
      desc: "如上午已在 HAUS NOWHERE DOSAN 买完 Tamburins，圣水可直接跳过省时间。"
    },
    {
      id: "jayeondo-salt-bread",
      name: "自然岛盐面包 圣水店（14:00 出炉）",
      en: "Jayeondo Salt Bread Seongsu",
      kr: "자연도소금빵 성수",
      lat: 37.54228,
      lng: 127.05505,
      days: ["2"],
      category: "food",
      district: "seongsu",
      time: "12/31 · 14:00 出炉外带",
      desc: "定时出炉（12:30 / 14:00 / 15:30），直接外带黄油盐面包边走边吃，不坐下占时间！"
    },
    {
      id: "gangnam-myeonok-seongsu",
      name: "江南面屋 圣水店（酱香炖牛排锅 · 无午休）",
      en: "Gangnam Myeonok Seongsu",
      kr: "강남면옥 성수점",
      searchKr: "서울 성동구 성수일로 77",
      lat: 37.54744,
      lng: 127.05026,
      days: ["2"],
      category: "food",
      district: "seongsu",
      time: "12/31 · 11:00–21:30（无午休 · LO 20:45）",
      desc: "성수일로 77 서울숲IT밸리 1층 110호（2 号线纛岛站 4 号口步行 1 分钟，Tel 02-6968-0888）。招牌酱香炖牛排锅（갈비찜）微甜软糯脱骨、非烤肉不辣，附牛肉汤、姨母帮忙剪肉且收尾可加饭拌酱汁（小份 5.2万₩/中份 6.7万₩/大份 8.2万₩），极适合 5 人分食；若不在岛山吃豆腐汤可选这家。"
    },
    {
      id: "breadypost-seongsu",
      name: "Breadypost 椒盐卷饼 圣水店（玉米乳酪招牌）",
      en: "Breadypost Seongsu",
      kr: "브레디포스트 성수점",
      searchKr: "서울 성동구 상원1길 5",
      lat: 37.54595,
      lng: 127.04803,
      days: ["2"],
      approx: true,
      category: "food",
      district: "seongsu",
      time: "12/31 · 10:00–20:00（明洞亦有分店）",
      desc: "상원1길 5（紧邻江南面屋圣水店，人均 40–80 RMB）。招牌玉米乳酪（脆玉米片+顺滑奶油乳酪）与培根韭菜口味椒盐卷饼。如圣水只逛演武场路不绕去上院街，明洞亦有分店（브레디포스트 명동점，명동8가길 31，09:00–21:00，紧邻 Adidas M-Plaza）。"
    },
    {
      id: "sinsa-sogopchang-seongsu",
      name: "新沙牛肠 圣水店（12/31 顺路备选 · 白天也开）",
      en: "Sinsa Sogopchang Seongsu",
      kr: "신사소곱창 성수점",
      searchKr: "서울 성동구 연무장길 5-9",
      lat: 37.54498,
      lng: 127.05410,
      days: ["2"],
      approx: true,
      category: "food",
      district: "seongsu",
      time: "12/31 · 顺路备选（11:00–22:30 · LO 22:00）",
      desc: "성동구 연무장길 5-9 1~2F（Tel 0507-1364-5047，就在圣水主街演武场路/Olive Young N 附近，白天即营业免去 12/30 深夜跨江！）。同样主营纯牛肠拼盘（无普通韩牛），若 5 人都爱吃牛肠可 12/31 下午在此吃早晚饭并取消当晚世光烤肉。"
    },
    {
      id: "ttukseom-hangang",
      name: "纛岛汉江公园（室内暖气泡面 · 省 45 分）",
      en: "Ttukseom Hangang Park (7-Eleven Arirang)",
      kr: "뚝섬한강공원 세븐일레븐 아리랑하우스",
      searchKr: "서울 광진구 자양동 126-1",
      lat: 37.53153,
      lng: 127.06674,
      days: ["2"],
      seq: "4",
      major: true,
      category: "food",
      district: "seongsu",
      time: "12/31 · 16:45–17:30（已砍）",
      desc: "紧邻圣水（打车 5–10 分钟或地铁 1 站至紫阳站 2 号口），免去折返汝矣岛的 2 次过江！推荐清潭大桥北端水上建筑 1F「7-Eleven 阿里郎之家」有自动煮面机+室内暖气座位；备选紫阳站 2 号口 CU 2 号店防风棚。4 人少喝浓汤！"
    },

    // === DAY 2 EVENING: MYEONGDONG + EULJIRO BBQ + SUBWAY NYE ===
    {
      id: "shinsegae-main",
      name: "新世界百货·免税店 明洞总店",
      en: "Shinsegae Dept. & Duty Free Main",
      kr: "신세계백화점 본점",
      lat: 37.56102,
      lng: 126.98107,
      days: ["2"],
      seq: "5",
      major: true,
      category: "perfume",
      district: "myeongdong",
      time: "12/31 · 17:00–20:00（灯光秀+免税）",
      desc: "一进明洞先看新世界巨幕跨年灯光秀！如选择 1/1 跳过新罗，请今晚在这里+乐天把线下免税一次买完，并在当晚完成 1/2 12:30 批的线上 App 比价下单。"
    },
    {
      id: "lotte-main",
      name: "乐天百货·免税店 明洞总店",
      en: "Lotte Dept. & Duty Free Main",
      kr: "롯데백화점 본점",
      lat: 37.56487,
      lng: 126.98173,
      days: ["2"],
      seq: "5+",
      major: true,
      category: "perfume",
      district: "myeongdong",
      time: "12/31 · 17:00–20:00（20:00闭店）",
      desc: "10F 免税店买 Gentle Monster、试香并在乐天/新罗/新世界三家 App 线上比价下单（三家均支持带标商品起飞前 3h 3시간전샵 下单）。百货顺逛 Marithé 与北面韩国限定白标（注意 1/1 百货闭店）。"
    },
    {
      id: "ak-dutyfree-myeongdong",
      name: "爱宝客免税店 AK Duty Free（Le Labo 返点最高）",
      en: "AK Duty Free Myeongdong",
      kr: "AK면세점 명동",
      lat: 37.56380,
      lng: 126.98280,
      days: ["2"],
      seq: "5++",
      category: "perfume",
      district: "myeongdong",
      time: "12/31 · 17:00–20:00（明洞段顺路）",
      desc: "乾行国际 SG 返点表（12.29）：LE LABO 爱宝客 22.5%（明洞最高，乐天 17%、新世界 13%）。买前联系客服申请团号，买完小票拍照发群登记；低于 7 折特价无返点，参加免税店活动一律 0 返点。库存不如乐天全，先确认 Santal 33 有货。"
    },
    {
      id: "adidas-myeongdong",
      name: "Adidas 明洞品牌旗舰店（M-Plaza DIY）",
      en: "Adidas Brand Flagship Seoul (M-Plaza)",
      kr: "아디다스 브랜드 플래그십 서울",
      searchKr: "서울 중구 명동8길 27",
      lat: 37.56254,
      lng: 126.98517,
      days: ["2"],
      category: "womens",
      district: "myeongdong",
      time: "12/31 · 19:00 前后（명동8길 27）",
      desc: "实际地址 명동8길 27（M-Plaza）。询问当天“Made For You”首尔限定徽章 DIY 定制名额；同条街 명동8길 还集中了 EMIS（17号，开至23:00）、Matin Kim（15号，22:00）与 Blue Elephant（39号，23:00）！"
    },
    {
      id: "davich-myeongdong",
      name: "达美奇眼镜 明洞店（配近视镜）",
      en: "Davich Optical Myeongdong",
      kr: "다비치안경 명동",
      lat: 37.56245,
      lng: 126.98322,
      days: ["2"],
      approx: true,
      category: "eyewear",
      district: "myeongdong",
      time: "12/31 · 按需",
      desc: "如需快速配韩国近视镜片（30–60 分钟可取），先与店员确认“镜框+镜片总价”。"
    },
    {
      id: "odarijip-myeongdong",
      name: "乌达里家酱蟹 明洞总店（全年无休 · 术后勿生腌）",
      en: "Odarijip Ganjang Gejang Myeongdong",
      kr: "오다리집 간장게장 명동점",
      searchKr: "서울 중구 명동8나길 28",
      lat: 37.56143,
      lng: 126.98346,
      days: ["2", "3"],
      category: "food",
      district: "myeongdong",
      time: "12/31 晚 / 1/1 独行备选（09:00–23:00/24:00）",
      desc: "명동8나길 28 2~3층（距 Adidas M-Plaza 步行 1 分钟，全年无休，Tel 02-778-6767）。招牌花蟹酱蟹套餐配蟹拌饭与蒸蛋（人均 150–180 RMB，可中文沟通且支持支付宝/银联），适合 12/31 晚不想只吃烤肉的备选或 1/1 未做皮肤科同行者。⚠️ 1/1 刚做完皮肤科的 4 人勿吃生腌冷食。"
    },
    {
      id: "sekwang-euljiro",
      name: "世光羊大肠 乙支路3街店（跨年烤肉首选）",
      en: "Sekwang Yangdaechang Euljiro 3-ga",
      kr: "세광양대창 을지로3가점",
      searchKr: "서울 중구 명동9길 45",
      lat: 37.56579,
      lng: 126.98381,
      days: ["2"],
      seq: "6A",
      major: true,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 20:00–22:00（开至 22:30）",
      desc: "중구 명동9길 45 2F（正卡在明洞与乙支路 3 街中间，支持 CatchTable 预约！）。营业至 22:30（比周边晚半小时），同时供应招牌大肠/特选牛肚拼盘 + 韩牛西冷（한우채끝등심）/牛排骨（소갈비），4 名皮肤科同行者勿饮酒。"
    },
    {
      id: "yeontabal-cityhall",
      name: "莲陀钵 市厅店（高端包间 · 韩牛+牛肠备选）",
      en: "Yeontabal City Hall",
      kr: "연타발 시청점",
      searchKr: "서울 중구 남대문로9길 24",
      lat: 37.56708,
      lng: 126.98106,
      days: ["2"],
      seq: "6B",
      major: true,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 19:45–21:45（LO ~21:00）",
      desc: "중구 남대문로9길 24 B1（离乐天百货步行 5 分钟，CatchTable 可订包间）。既有特选牛肠，也有高质量韩牛里脊/板腱，22:00 闭店建议 19:45 前入座。"
    },
    {
      id: "obaltan-chungmuro",
      name: "Obaltan 忠武路店（无烟代烤备选）",
      en: "Obaltan Chungmuro",
      kr: "오발탄 충무로점",
      searchKr: "서울 중구 퇴계로 205",
      lat: 37.55877,
      lng: 126.99472,
      days: ["2"],
      seq: "6C",
      major: false,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 20:00–22:00（忠武路现存门店）",
      desc: "중구 퇴계로 205（原乙支路/明洞门店已闭店，此忠武路店正常营业至 22:00）。排烟极好全程专人代烤。"
    },
    {
      id: "bosingak",
      name: "跨年返程警告：普信阁封路（不建议去挤）",
      en: "Bosingak Closure Zone (Avoid)",
      kr: "보신각",
      lat: 37.56985,
      lng: 126.98361,
      days: ["2"],
      seq: "7",
      major: true,
      category: "clinic",
      district: "myeongdong",
      time: "12/31 · 建议 23:30–00:15 地铁撤回",
      desc: "12/31 18:00–1/1 07:00 钟路/清溪川全线封路，1 号线钟阁站 23:00–01:00 不停车，零点出租车进不来。强烈建议烤肉后逛逛明洞 23:00 路边店，23:30–00:15 直接从乙支路3街/市厅乘延长至 02:00 的地铁回麻浦，保足 ≥7.5 小时睡眠备战明早无睡麻皮肤科！"
    },
    {
      id: "ddp-nye",
      name: "DDP 东大门设计广场（若仍想户外倒数）",
      en: "Dongdaemun Design Plaza",
      kr: "동대문디자인플라자",
      lat: 37.56707,
      lng: 127.00990,
      days: ["2"],
      category: "clinic",
      district: "myeongdong",
      time: "12/31 · 22:30–00:15 备选",
      desc: "如一定要看倒数，DDP 比普信阁人流更舒展，2 号线乙支路入口直达且可直接坐延长班次地铁回麻浦。"
    },

    // === DAY 3: 1/1 SKIN CLINIC + SOLO INDOOR + HANNAM (SKIP SHILLA DF) ===
    {
      id: "yonseiro-clinic",
      name: "延世路皮肤科（4人元旦专场 · 务必先书面确认）",
      en: "Yonseiro Clinic Gwanghwamun",
      kr: "연세로의료의원",
      searchKr: "서울 종로구 삼봉로 57",
      lat: 37.57259,
      lng: 126.98050,
      days: ["3"],
      seq: "1",
      major: true,
      category: "clinic",
      district: "jongno",
      time: "1/1 · 10:00 开始（若非并行约需至 16:00）",
      desc: "삼봉로 57 湖水大厦。微信 Yonseiro_Clinic 无公开佐证（电话 02-6941-0902 待核）。⚠️ 询价未发，必须提前确认 1/1 是否营业、闭店时间与能否 2+2 并行；替尔泊肽禁止空腹，务必吃饱高蛋白早餐再前往！"
    },
    {
      id: "ocean-gangnam",
      name: "Ocean 皮肤科 江南总店（1/1 公休日兜底）",
      en: "Ocean Clinic Gangnam",
      kr: "오션의원 강남점",
      searchKr: "서울 서초구 강남대로 363",
      lat: 37.49511,
      lng: 127.02843,
      days: ["3"],
      category: "clinic",
      district: "gangnam",
      time: "1/1 · 备选（10:00–19:00 明确营业）",
      desc: "서초구 강남대로 363 6–7F（Tel 1661-3209）。仅春节/中秋当天休诊，元旦 1/1 明确营业至 19:00，若延世路元旦休诊可作替补。"
    },
    {
      id: "groundseesaw-seochon",
      name: "Ground Seesaw 西村展馆（1人独行 · 1/1开放）",
      en: "Ground Seesaw Seochon",
      kr: "그라운드시소 서촌",
      searchKr: "서울 종로구 자하문로6길 18-8",
      lat: 37.57814,
      lng: 126.97294,
      days: ["3"],
      seq: "1+",
      major: true,
      category: "clinic",
      district: "jongno",
      time: "1/1 · 10:00–11:15（暖气室内）",
      desc: "자하문로6길 18-8（10:00–19:00，1/1 节假日正常开放，仅每月第一个周一休馆）。因周边国立现代/大林/阿拉里奥等美术馆元旦多闭馆，首选这里开启暖和室内慢逛！"
    },
    {
      id: "granhand-seochon",
      name: "GRANHAND 西村店（1人伴手礼慢逛）",
      en: "GRANHAND Seochon",
      kr: "그랑핸드 서촌",
      lat: 37.57803,
      lng: 126.97292,
      days: ["3"],
      category: "perfume",
      district: "jongno",
      time: "1/1 · 11:20–12:00（另外1人）",
      desc: "韩国本土伴手礼性价比第一！必买可现场免费印名字的麻布挂袋香包（Marine Orchid / Susie Salmon），可退税。"
    },
    {
      id: "bukchon-samcheong",
      name: "北村韩屋村 & 三清洞街区",
      en: "Bukchon & Samcheong-dong",
      kr: "북촌한옥마을",
      lat: 37.58239,
      lng: 126.98586,
      days: ["3"],
      category: "clinic",
      district: "jongno",
      time: "1/1 · 中午至下午（另外1人）",
      desc: "适合 1 人悠闲穿行拍屋檐街景（솔가헌 韩方足浴已闭店，勿前往）。"
    },
    {
      id: "osulloc-bukchon",
      name: "雪绿茶博物馆 北村茶屋（室内暖茶）",
      en: "Osulloc Tea House Bukchon",
      kr: "오설록 티하우스 북촌점",
      searchKr: "서울 종로구 북촌로 45",
      lat: 37.57994,
      lng: 126.98503,
      days: ["3"],
      category: "food",
      district: "jongno",
      time: "1/1 · 13:30–14:45（11:00–21:00）",
      desc: "북촌로 45，独栋茶屋喝热抹茶拿铁看韩屋屋顶景观；同片区全年无休暖气咖啡还有 Blue Bottle 三清（09:00–19:00）。"
    },
    {
      id: "kyobo-gwanghwamun",
      name: "教保文库 光化门店（紧邻延世路室内候场）",
      en: "Kyobo Book Centre Gwanghwamun",
      kr: "교보문고 광화문점",
      searchKr: "서울 종로구 종로 1",
      lat: 37.57095,
      lng: 126.97785,
      days: ["3"],
      category: "clinic",
      district: "jongno",
      time: "1/1 · 15:00 等人汇合",
      desc: "종로 1（离延世路步行 5 分钟，仅春节/中秋休馆，元旦暖气充足），逛文创/看书等另外 4 人做完皮肤科最舒服。"
    },
    {
      id: "tosokchon",
      name: "土俗村参鸡汤（1/1 全天无休）",
      en: "Tosokchon Samgyetang",
      kr: "토속촌 삼계탕",
      lat: 37.57768,
      lng: 126.97071,
      days: ["3"],
      seq: "2",
      major: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 10:00–22:00（无午休）",
      desc: "자하문로5길 5，全年无休、无午休，浓郁坚果参鸡汤极暖胃；建议 1 人组 12:15 错峰先吃，4 人组视皮肤科进度决定是否前往或就近吃光化门美进。"
    },
    {
      id: "mijin-gwanghwamun",
      name: "光化门美进总店（紧邻延世路 · 1/1无休）",
      en: "Gwanghwamun Mijin Main",
      kr: "광화문 미진 본점",
      searchKr: "서울 종로구 종로 19",
      lat: 37.57085,
      lng: 126.97988,
      days: ["3"],
      seq: "2B",
      major: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 10:30–21:00（无午休）",
      desc: "종로 19（紧邻延世路步行 3 分钟！原备选 장수삼계탕 公休日休店已移除）。元旦无休无午休，温热乌冬面与菜包肉快速补充体力不耽误去汉南！"
    },
    {
      id: "hwangsaengga",
      name: "黄生家刀削面总店（北村 · 1/1无休）",
      en: "Hwangsaengga Kalguksu",
      kr: "황생가칼국수 본점",
      searchKr: "서울 종로구 북촌로5길 78",
      lat: 37.58014,
      lng: 126.98068,
      days: ["3"],
      category: "food",
      district: "jongno",
      time: "1/1 · 11:00–21:30（无午休）",
      desc: "북촌로5길 78，连续多年米其林必比登清炖牛骨刀削面与蒸饺，全年无休无午休，对皮肤科术后超友好。"
    },
    {
      id: "keunkiwajip",
      name: "大瓦房酱蟹（⚠️ 15:00–17:30 午休）",
      en: "Keunkiwajip",
      kr: "큰기와집",
      lat: 37.57985,
      lng: 126.98150,
      days: ["3"],
      approx: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 仅 14:30 前或 17:30 后",
      desc: "米其林酱蟹，但 15:00–17:30 严格午休且元旦需电话确认（02-722-9024），下午刚做完皮肤科容易撞上午休。"
    },
    {
      id: "gyeongbokgung",
      name: "景福宫（16:00 停止入场 · 按需快逛）",
      en: "Gyeongbokgung Palace",
      kr: "경복궁",
      lat: 37.57593,
      lng: 126.97682,
      days: ["3"],
      seq: "3",
      major: true,
      category: "clinic",
      district: "jongno",
      time: "1/1 · 仅若诊所 ≤15:00 结束",
      desc: "冬季 16:00 停止入场！如延世路超过 15:30 才完，直接省去入宫在光化门外拍 5 分钟即转乘去汉南洞，确保有完整逛店时间。"
    },

    // === DAY 3 LATE AFTERNOON: HANNAM-DONG (NO SHILLA STOP) ===
    {
      id: "alo-hannam",
      name: "Alo Yoga 汉南旗舰店（1F+B1 · 20:00闭）",
      en: "Alo Hannam (1F + B1)",
      kr: "알로 한남",
      lat: 37.53864,
      lng: 127.00170,
      days: ["3"],
      seq: "4",
      major: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · 汉南顺坡起点（闭店 20:00）",
      desc: "梨泰院路 260（1F + B1 无咖啡，闭店 20:00）。如果 12/31 已经去过 Alo 岛山旗舰店，这里可直接跳过！"
    },
    {
      id: "nonfiction-hannam",
      name: "NONFICTION 汉南旗舰店",
      en: "NONFICTION Hannam",
      kr: "논픽션 한남",
      lat: 37.53626,
      lng: 127.00034,
      days: ["3"],
      nydRisk: true,
      category: "perfume",
      district: "hannam",
      time: "1/1 · 营业至 20:30（⚠️ 核对元旦营业）",
      desc: "梨泰院路 242。⚠️ 元旦闭店/缩时风险，出发前在 Naver Map 核对！必试 Gentle Night、Santal Cream 与护手霜。"
    },
    {
      id: "borntostandout-hannam",
      name: "BORNTOSTANDOUT 汉南旗舰店",
      en: "BORNTOSTANDOUT Hannam",
      kr: "본투스탠드아웃 한남",
      lat: 37.53612,
      lng: 127.00142,
      days: ["3"],
      nydRisk: true,
      category: "perfume",
      district: "hannam",
      time: "1/1 · 营业至 20:00（⚠️ 核对元旦营业）",
      desc: "⚠️ 元旦闭店风险，出发前核对！必试 Dirty Rice（脏米奶木香）。"
    },
    {
      id: "tamburins-hannam",
      name: "TAMBURINS 汉南旗舰店",
      en: "TAMBURINS Hannam",
      kr: "탬버린즈 한남",
      lat: 37.53785,
      lng: 127.00112,
      days: ["3"],
      approx: true,
      category: "perfume",
      district: "hannam",
      time: "1/1 · 营业至 21:00",
      desc: "靠近汉江镇站，蛋形香水与护手霜礼盒。"
    },
    {
      id: "mardi-hannam",
      name: "Mardi Mercredi 汉南总店（⚠️ 19:00 早闭！）",
      en: "Mardi Mercredi Hannam",
      kr: "마르디 메크르디 한남",
      lat: 37.53562,
      lng: 127.00067,
      days: ["3"],
      nydRisk: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · ⚠️ 19:00 闭店 + 元旦闭店风险",
      desc: "梨泰院路54街 58。汉南总店 19:00 即关门且元旦有闭店风险！强烈建议改为 12/31 去岛山店买完。"
    },
    {
      id: "depound-hannam",
      name: "Depound 汉南展厅",
      en: "Depound Hannam Showroom",
      kr: "드파운드 한남",
      lat: 37.53512,
      lng: 127.00235,
      days: ["3"],
      category: "womens",
      district: "hannam",
      time: "1/1 · 大使馆路5街 14（闭店 20:00）",
      desc: "法式质感针织毛衣与帆布托特包。"
    },
    {
      id: "grove-hannam",
      name: "Grove 汉南旗舰店",
      en: "Grove Hannam",
      kr: "그로브 한남",
      lat: 37.53588,
      lng: 127.00195,
      days: ["3"],
      approx: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · 闭店 20:00（岛山已有分店）",
      desc: "复古学院风针织与牛仔裤（如 12/31 已逛狎鸥亭店此处可省）。"
    },
    {
      id: "open-yy-hannam",
      name: "OPEN YY 汉南旗舰店",
      en: "OPEN YY Hannam",
      kr: "오픈와이와이 한남",
      lat: 37.53545,
      lng: 127.00285,
      days: ["3"],
      nydRisk: true,
      approx: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · 闭店 20:00（⚠️ 核对元旦营业）",
      desc: "⚠️ 元旦闭店风险，出发前先查 Naver Map！解构风工装牛仔裤与帽款。"
    },
    {
      id: "emis-hannam",
      name: "EMIS 汉南旗舰店（显脸小帽）",
      en: "EMIS Hannam",
      kr: "이미스 한남",
      lat: 37.53595,
      lng: 127.00248,
      days: ["3"],
      approx: true,
      category: "eyewear",
      district: "hannam",
      time: "1/1 · 闭店 20:00（明洞店开至 23:00）",
      desc: "显脸小断层第一！如果 12/31 已在明洞 8 街店（开至 23:00）买完，1/1 可跳过。"
    },
    {
      id: "rest-recreation-hannam",
      name: "Rest & Recreation 汉南店",
      en: "Rest & Recreation Hannam",
      kr: "레스트앤레크리에이션 한남",
      lat: 37.53642,
      lng: 127.00215,
      days: ["3"],
      approx: true,
      category: "eyewear",
      district: "hannam",
      time: "1/1 · 闭店 20:00",
      desc: "中性偏深且面料硬挺，最撑高颅顶的鸭舌帽。"
    },
    {
      id: "awesome-needs-hannam",
      name: "Awesome Needs 汉南帽饰店",
      en: "Awesome Needs Hannam",
      kr: "어썸니즈 한남",
      lat: 37.53495,
      lng: 127.00168,
      days: ["3"],
      approx: true,
      category: "eyewear",
      district: "hannam",
      time: "1/1 · 营业至 21:00",
      desc: "专门帽饰品牌，秋冬毛呢与灯芯绒棒球帽质感极高。"
    },
    {
      id: "brown-yard-hannam",
      name: "Brown Yard 汉南（工装男装）",
      en: "Brown Yard Hannam",
      kr: "브라운야드",
      lat: 37.53692,
      lng: 127.00310,
      days: ["3"],
      category: "menswear",
      district: "hannam",
      time: "1/1 · 闭店 20:00",
      desc: "质感日系/韩系工装休闲男装，大衣、夹克与宽裤版型绝佳。"
    },
    {
      id: "ader-error-hannam",
      name: "ADER ERROR 汉南 Plug Shop",
      en: "ADER ERROR Hannam",
      kr: "아더에러 한남",
      lat: 37.53471,
      lng: 126.99932,
      days: ["3"],
      category: "menswear",
      district: "hannam",
      time: "1/1 · 营业至 21:00",
      desc: "梨泰院路 36 街 26。未来感艺术装置空间，营业相对较晚至 21:00。"
    },
    {
      id: "recto-hannam",
      name: "Recto 汉南旗舰店",
      en: "RECTO Hannam",
      kr: "렉토 한남",
      lat: 37.53528,
      lng: 127.00018,
      days: ["3"],
      category: "menswear",
      district: "hannam",
      time: "1/1 · 闭店 20:00",
      desc: "韩国顶级高质感男女设计师品牌，剪裁极简利落。"
    },
    {
      id: "mccoys-unpage",
      name: "McCoy's / Unpage 汉南歇脚咖啡",
      en: "McCoy's & Unpage Hannam",
      kr: "맥코이 한남",
      lat: 37.53615,
      lng: 127.00365,
      days: ["3"],
      approx: true,
      category: "food",
      district: "hannam",
      time: "1/1 · 随时歇脚",
      desc: "Unpage（언페이지）手冲咖啡或 McCoy's 奶油拿铁。"
    },
    {
      id: "hannam-bugeoguk",
      name: "汉南明太鱼干汤（⚠️ 15:00–17:00 午休）",
      en: "Hannam Bugeoguk",
      kr: "한남북엇국",
      searchKr: "서울 용산구 독서당로 65-7",
      lat: 37.53648,
      lng: 127.01180,
      days: ["3"],
      seq: "5",
      major: true,
      category: "food",
      district: "hannam",
      time: "1/1 · ≥17:00 晚餐推荐（08:00–23:00）",
      desc: "독서당로 65-7。清汤明太鱼干汤 + 煎牛肉饼，极暖胃对术后最舒服！⚠️ 务必避开 15:00–17:00 午休时段（19:30 晚餐安全，6 号线回麻浦需 30–35 分钟）。"
    },
    {
      id: "solsot-hannam",
      name: "Solsot 汉南釜饭（术后备选 · 无午休）",
      en: "Solsot Hannam",
      kr: "솔솥 한남점",
      searchKr: "서울 용산구 이태원로54가길 26",
      lat: 37.53705,
      lng: 127.00166,
      days: ["3"],
      category: "food",
      district: "hannam",
      time: "1/1 · 11:30–21:00（元旦稳开）",
      desc: "이태원로54가길 26 B1。现焖牛排/鲷鱼干贝热釜饭，清淡不辣无油烟，就在逛街主巷内。"
    },
    {
      id: "downtowner-hannam",
      name: "Downtowner 汉南（全天无午休）",
      en: "Downtowner Hannam",
      kr: "다운타우너 한남",
      searchKr: "서울 용산구 대사관로5길 12",
      lat: 37.53484,
      lng: 127.00086,
      days: ["3"],
      category: "food",
      district: "hannam",
      time: "1/1 · 11:00–21:00（全天无午休）",
      desc: "대사관로5길 12。群友推荐炸鸡汉堡、牛肉汉堡、招牌牛油果汉堡与炸鸡薯条（人均约 50 RMB），全天不午休适合不想喝汤的同行者或 15:00–17:00 错峰随时吃。⚠️ 炸鸡薯条偏辣，术后 4 人请避开辣味薯条。"
    },
    {
      id: "hannam-gamjatang",
      name: "汉南洞 24h 土豆脊骨汤（1/1 周五稳开 · 微辣提示）",
      en: "Hannam 24h Gamjatang",
      kr: "한남동감자탕 (24시뼈다귀감자탕)",
      searchKr: "서울 용산구 대사관로 73",
      lat: 37.53329,
      lng: 127.00562,
      days: ["3"],
      approx: true,
      category: "food",
      district: "hannam",
      time: "1/1 · 24h 营业（仅周二08:00–周三07:00整修）",
      desc: "용산구 대사관로 73 1층。本地人与韩国明星打卡老店，元旦周五 24 小时稳开，招牌土豆脊骨汤加收尾炒饭（人均约 150 RMB）。⚠️ 红汤偏微辣，1/1 刚做完皮肤科的 4 人仍首选清汤汉南明太鱼干汤或 Solsot 热釜饭，能吃淡辣或未做医美同行者可选。"
    },

    // === DAY 4: 1/2 SPLIT DEPARTURE & LAST CHANCE ===
    {
      id: "bus-6011-mapo",
      name: "6011 机场大巴（⚠️ T1 55分 / T2 75分）",
      en: "Airport Bus 6011 (Mapo-gu Office)",
      kr: "마포구청역 7번출구 6011",
      lat: 37.56091,
      lng: 126.90549,
      days: ["4"],
      seq: "1",
      major: true,
      category: "home",
      district: "hongdae",
      time: "1/2 · 第1批 08:10–08:30 / 第2批 10:55–11:15",
      desc: "7 号口前中央公交站（17,000₩，20–30 分钟一班）。⚠️ 实测到 T1 约 50–60 分，到 T2 需 70–80 分！飞 T2 请再提前 20 分钟出发；2 人打普通车约 5.7–6.7 万₩（45–55 分）更灵活。"
    },
    {
      id: "mangwon-market",
      name: "望远市场 & 望理团路（09:45–10:45 最佳）",
      en: "Mangwon Market & Mangridan-gil",
      kr: "망원시장",
      lat: 37.55654,
      lng: 126.90599,
      days: ["4"],
      seq: "2",
      major: true,
      category: "food",
      district: "hongdae",
      time: "1/2 · 09:45–10:45（第2/3批）",
      desc: "麻浦区厅站仅 ~1 个大箱柜！第 2 批请将行李暂存民宿至 11:15（或托给弘大 T-Luggage），09:45 后再来吃可乐饼、10:00 开门的 Q's 炸鸡丁与刀削面（우이락 11:00 才开）。"
    },
    {
      id: "hongdae-arex",
      name: "弘大入口站 AREX & 人工寄存 T-Luggage",
      en: "Hongik Univ. Station AREX / T-Luggage",
      kr: "홍대입구역 공항철도",
      lat: 37.55727,
      lng: 126.92382,
      days: ["4"],
      seq: "3",
      major: true,
      category: "home",
      district: "hongdae",
      time: "1/2 · 5–12 分一班直达仁川（52–58 分）",
      desc: "周六上午自助投币柜极易满，建议第 3 批直接寄至 B1 人工寄存点 T-Luggage（또타러기지，09:00–21:00）或私人寄存店！AREX 普通列车 5–12 分一班（52–58 分到 T1/T2，不堵车）。"
    },
    {
      id: "san-san-gear-hapjeong",
      name: "San San Gear 弘大/合井旗舰店（已更正地址）",
      en: "San San Gear Flagship",
      kr: "산산기어",
      searchKr: "서울 마포구 잔다리로 36",
      lat: 37.55175,
      lng: 126.91965,
      days: ["4"],
      seq: "3+",
      major: true,
      category: "menswear",
      district: "hongdae",
      time: "1/2 · 12:00–13:45（第3批）",
      desc: "已更正实址：마포구 잔다리로 36 (2~3층)（每日 12:00–21:00 开门），就在 Thisisneverthat（잔다리로 32）隔壁！12:00 开门刚好逛完去吃合井屋或先吃午饭 12:45 逛。"
    },
    {
      id: "thisisneverthat-hongdae",
      name: "Thisisneverthat 弘大旗舰店",
      en: "Thisisneverthat Hongdae",
      kr: "디스이즈네버댓 홍대",
      searchKr: "서울 마포구 잔다리로 32",
      lat: 37.55160,
      lng: 126.91920,
      days: ["4"],
      category: "menswear",
      district: "hongdae",
      time: "1/2 · 11:00–21:00（就在 San San Gear 旁）",
      desc: "잔다리로 32（11:00 开门），美式复古街头卫衣、连帽外套与重磅棉裤补漏，两家店无缝连逛。"
    },
    {
      id: "hapjeongok",
      name: "合井屋 米其林牛骨汤（周六无午休）",
      en: "Hapjeongok",
      kr: "합정옥",
      lat: 37.54942,
      lng: 126.91245,
      days: ["4"],
      category: "food",
      district: "hongdae",
      time: "1/2 · 11:00–22:00（无午休）",
      desc: "连续多年米其林必比登清炖韩牛牛骨汤（곰탕），周六 11:00 起营业且无午休，第 3 批吃完从容坐 AREX。"
    }
  ];

  // Chronological route lines per day
  const ROUTES = {
    "1": {
      color: "#8b5cf6",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.55617, 126.92441], // Boseung Hoegwan
        [37.55695, 126.92527]  // Donsubaek
      ]
    },
    "2": {
      color: "#c84b31",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.55698, 126.92465], // JUNO HAIR Hongdae
        [37.52845, 127.04145], // Galleria EAST Goyard
        [37.52581, 127.03590], // HAUS NOWHERE DOSAN
        [37.52355, 127.03689], // Alo Dosan
        [37.54148, 127.05942], // Musinsa Standard Seongsu
        [37.54318, 127.05292], // Adidas Seongsu
        [37.54421, 127.05438], // Olive Young N Seongsu
        [37.53153, 127.06674], // Ttukseom Hangang Park
        [37.56102, 126.98107], // Shinsegae Main
        [37.56487, 126.98173], // Lotte Main
        [37.56579, 126.98381], // Sekwang Yangdaechang
        [37.56276, 126.90621]  // Subway back to Verdi Stay
      ],
      walkLoops: [
        {
          label: "岛山公园 4 店步行连逛",
          points: [
            [37.52845, 127.04145],
            [37.52581, 127.03590],
            [37.52550, 127.03522],
            [37.52546, 127.03675],
            [37.52355, 127.03689]
          ]
        },
        {
          label: "圣水洞演武场路核心步行线",
          points: [
            [37.54148, 127.05942],
            [37.54265, 127.05875],
            [37.54255, 127.05768],
            [37.54182, 127.05646],
            [37.54318, 127.05292],
            [37.54421, 127.05438]
          ]
        }
      ]
    },
    "3": {
      color: "#1d7874",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.57259, 126.98050], // Yonseiro
        [37.57814, 126.97294], // Ground Seesaw Seochon
        [37.57768, 126.97071], // Tosokchon
        [37.57593, 126.97682], // Gyeongbokgung
        [37.53864, 127.00170], // Alo Hannam (Skip Shilla DF)
        [37.53626, 127.00034], // Nonfiction
        [37.53562, 127.00067], // Mardi
        [37.53648, 127.01180], // Hannam Bugeoguk
        [37.56276, 126.90621]  // Line 6 back (30-35m)
      ],
      walkLoops: [
        {
          label: "汉南洞顺坡漫步路线",
          points: [
            [37.53864, 127.00170],
            [37.53785, 127.00112],
            [37.53626, 127.00034],
            [37.53562, 127.00067],
            [37.53595, 127.00248],
            [37.53512, 127.00235],
            [37.53648, 127.01180]
          ]
        }
      ]
    },
    "4": {
      color: "#2563eb",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.56091, 126.90549], // 6011 Stop
        [37.55654, 126.90599], // Mangwon Market
        [37.54942, 126.91245], // Hapjeongok
        [37.55175, 126.91965], // San San Gear
        [37.55727, 126.92382]  // Hongdae AREX
      ]
    }
  };

  const DAYS = [
    {
      day: "1",
      dateLabel: "Day 1 · 12 月 30 日（周三）",
      title: "晚间落地仁川 → 麻浦入住 → 弘大 24h 暖胃汤饭夜宵",
      logic: "20:30 落地出关进城约 22:15 到民宿，当天用 1 辆 9 座商务专车送至楼下，随后避开已非 24h 的 이대조뼈다귀，直接吃 24 小时营业且多语自助点餐的保承会馆或豚寿百。",
      image: "assets/hero-seoul-winter.svg",
      districtZoom: "hongdae",
      slots: [
        {
          time: "20:30–22:15",
          transit: "1 辆 9 座商务接机专车（Venti 仅限 5 座且常拒超重行李，去程务必 9 座）",
          title: "仁川机场接机 → Verdi Stay 办理入住",
          text: "点对点直达麻浦区厅民宿楼下（约 50–60 分钟），把 5 个大行李箱安顿好再轻装出门吃热食。",
          placeIds: ["verdi-stay"]
        },
        {
          time: "22:30–24:00",
          transit: "叫 1 辆 Kakao T Venti 或 2 辆普通车（2+3人）去弘大约 10 分钟",
          title: "弘大 24h 深夜热食（保底首选保承会馆 / 豚寿百）",
          text: "首选 24 小时营业、环境干净且支持中文平板点餐的保承会馆（보승회관）或周二至六 24h 的豚寿百（돈수백）。若航班极准时且 22:30 前能落座才选 Myth 猪脚小姐（23:00 截单）。如 5 人都想吃烤牛肠且航班准点，也可作跨江备选去新沙牛肠总店（신사소곱창，LO 00:10，单程车程 25–35 分；若今晚吃牛肠，12/31 晚建议改吃非烤肉）。",
          placeIds: ["boseung-hoegwan", "donsubaek-hongdae", "myth-jokbal", "sinsa-sogopchang-main"]
        }
      ]
    },
    {
      day: "2",
      dateLabel: "Day 2 · 12 月 31 日（周四·核心血拼与跨年）",
      title: "弘大/延南 → Galleria Goyard + 岛山圈 → 圣水核心店 → 明洞领卡/免税 → 世光烤肉",
      logic: "砍掉汝矣岛绕路省出 2 次过江与 25–45 分钟！上午逛完 Goyard 步行 10 分钟扫完 Alo Dosan、HAUS NOWHERE DOSAN、Mardi 与 Grove（提前规避 1/1 汉南闭店）；下午圣水核心店（雨夹雪砍纛岛汉江）；晚间明洞一次搞定免税与 23:00 路边店，随后吃新核实的世光羊大肠韩牛+牛肠大餐，乘延长地铁回麻浦。",
      image: "assets/seongsu-street.svg",
      districtZoom: "seongsu",
      slots: [
        {
          time: "09:30–10:45",
          transit: "民宿叫 Venti / 2 辆普通车至弘大约 10 分钟",
          title: "【方案 3】1 人弘大剪发 + 4 人延南洞早咖啡 & 先逛 Olive Young",
          dualTrack: [
            { who: "✂️ 剪发 1 人组", what: "提前预约 09:30 开门第一批 JUNO HAIR 弘大入口店（或 NaNalog），带好 3–5 张参考图。" },
            { who: "☕ 另外 4 人组", what: "弘大服装店 11:00 才开，先步行逛延南洞 Travel Maker / Randy's Donuts / Tailor Coffee，10:00 逛 Olive Young 弘大 Town 店，10:45 弘大站汇合。" }
          ],
          placeIds: ["juno-hair-hongdae", "nanalog-hongdae", "travel-maker", "randys-donuts", "tailor-coffee", "oliveyoung-hongdae-town"]
        },
        {
          time: "11:15–13:10",
          transit: "弘大叫 Venti 或 2 辆车至 Galleria EAST 约 30–40 分钟；江南圈内全步行（约 10 分钟）",
          title: "江南 Galleria EAST Goyard + 岛山公园 4 店连逛（大升级）",
          text: "11:15–12:00 先冲 Galleria 名品馆 EAST 1F 选 Goyard（带实体护照退税）；12:10–13:10 步行 10 分钟逛 Alo Dosan（B2–4F 亚洲旗舰大店，强过汉南小店）、HAUS NOWHERE DOSAN（GM+Tamburins+Nudake）、Mardi 岛山（12:00 开）与 Grove 狎鸥亭，一次消除 1/1 元旦闭店焦虑！如需就近吃热汤午饭，步行 5 分钟可达清潭嫩豆腐本店（청담순두부 본점）。",
          placeIds: ["galleria-east", "alo-dosan", "haus-nowhere-dosan", "mardi-dosan", "grove-apgujeong", "shinsegae-gangnam", "hyundai-trade-center", "cheongdam-sundubu"]
        },
        {
          time: "13:25–16:30",
          transit: "岛山打车过圣水大桥仅约 15–20 分钟",
          title: "圣水洞核心店（雨夹雪瘦身版）",
          text: "把 Matin Kim / NYUNYU / Blue Elephant 移至明洞夜逛（开到 22:00–23:00），圣水集中逛：Musinsa 大林仓库 + Musinsa Standard + EQL + SATUR/COOR + Stand Oil（汉南无此店）+ Adidas 圣水 + Olive Young N 圣水（5 层最大，买齐术后修护），14:00 外带出炉的自然岛盐面包！圣水热食与下午茶补给推荐江南面屋圣水店（无午休酱香牛排锅，适合 5 人）及 Breadypost（玉米乳酪/培根韭菜椒盐卷饼，明洞亦有分店）；新沙牛肠圣水店（연무장길 5-9，11:00–22:30）就在主街可作烤牛肠顺路备选。",
          placeIds: ["musinsa-standard-seongsu", "musinsa-daerim", "eql-seongsu", "satur-seongsu", "coor-seongsu", "stand-oil-seongsu", "adidas-seongsu", "oliveyoung-n-seongsu", "jayeondo-salt-bread", "gangnam-myeonok-seongsu", "breadypost-seongsu", "sinsa-sogopchang-seongsu"]
        },
        {
          time: "17:00–20:00",
          transit: "圣水打车沿江边北路或 2/7 号线至明洞约 25–35 分钟；商圈内全步行",
          title: "明洞：乐天领免费公交卡（顺路）+ 线下免税 + Adidas M-Plaza",
          imageInline: "assets/myeongdong-nye.svg",
          text: "先乐天百货1F/B1凭护照领CHECK iN SEOUL免费卡（12/31截止，顺路才领；交通Mobile T-money已够），Noon Square领Olive Young宣传单可选；19:45 前完成乐天/新世界线下免税（GM 试戴购买+试香，省得 1/1 再跑新罗）与 TNF 白标/Marithé，去 명동8길 27 (M-Plaza) Adidas 做 DIY；旁边营业至 22:00–23:00 的 Matin Kim、EMIS、Blue Elephant、NYUNYU 晚饭前后都能从容逛！距 M-Plaza 步行 1 分钟的乌达里家酱蟹（开至 23:00–24:00，中文/支付宝友好）可作非烤肉或夜宵备选，但 1/1 术后 4 人勿吃生腌。",
          warn: "线上免税须12/31中午前下完，不要等晚上；仅乐天Same Day Pickup带标商品支持起飞前3h。Mastercard Olive Young满₩90,000返₩10,000于12/31到期，先激活、实体卡韩元、篮子≥₩98,000。",
          placeIds: ["shinsegae-main", "lotte-main", "adidas-myeongdong", "davich-myeongdong", "odarijip-myeongdong"]
        },
        {
          time: "20:00–22:00",
          transit: "明洞步行 5 分钟即到 명동9길 45（比乙支路深处更近）",
          title: "跨年烤肉大餐（已更换闭店老店）：世光羊大肠 乙支路3街店",
          text: "原 양미옥 乙支路总店与 오발탄 乙支路店已闭店！强烈推荐世光羊大肠 乙支路3街店（세광양대창 을지로3가점，营业至 22:30，CatchTable 可订），同时有招牌特选牛肚/大肠拼盘 + 韩牛西冷/牛排骨；备选莲陀钵市厅店或忠武路 Obaltan。",
          warn: "重要禁忌：明天 1/1 要做清醒表麻皮肤科的 4 人，今晚放心吃肉吃肠，但尽量不要喝酒！",
          placeIds: ["sekwang-euljiro", "yeontabal-cityhall", "obaltan-chungmuro"]
        },
        {
          time: "22:15–00:15",
          transit: "⚠️ 钟路封路且钟阁站不停靠！23:30–00:15 步行至乙支路3街/市厅坐延长至 02:00 地铁回麻浦",
          title: "跨年收尾：逛明洞 23:00 路边店 / DDP 后早睡保皮肤科状态",
          text: "不建议去普信阁吹风站桩+被封在管制区叫不到车；吃完烤肉可顺逛明洞至 23:00（或去 DDP 拍跨年光影），在午夜前后坐延长线地铁稳妥回麻浦，保足 ≥7.5 小时睡眠！",
          placeIds: ["bosingak", "ddp-nye"]
        }
      ]
    },
    {
      day: "3",
      dateLabel: "Day 3 · 1 月 1 日（周五·元旦：跳过新罗，稳妥直奔汉南）",
      title: "10:00 皮肤科（2+2 并行确认）+ 1 人西村暖气室内线 → 无休热汤 → 汉南洞顺坡 → 术后清淡收官",
      logic: "因 12/31 已在明洞买完免税且岛山提前买完 Alo/Mardi/Grove，今天彻底跳过新罗免税店（省 1.5 小时缓冲）！延世路务必先吃高蛋白早餐+确认元旦营业，1 人独行避开元旦闭馆的各大美术馆，全部走实测元旦开放的室内暖气空间。",
      image: "assets/gyeongbokgung-winter.svg",
      districtZoom: "jongno",
      slots: [
        {
          time: "10:00–16:00/18:00",
          transit: "麻浦打车约 25 分钟（元旦上午不堵车）",
          title: "【双线并行】4 人延世路皮肤科（或 Ocean 兜底）+ 1 人西村暖气室内慢逛",
          dualTrack: [
            { who: "💉 皮肤科 4 人组（先吃高蛋白早餐！）", what: "延世路联系方式待核对，务必提前书面确认 1/1 营业与 2+2 并行；替尔泊肽禁止空腹且面诊务必告知医生（备选 강남 오션의원 节假日 10:00–19:00）。" },
            { who: "🌿 自由 1 人（全室内暖气开放线）", what: "Ground Seesaw 西村展（1/1 开放）→ GRANHAND 印名字麻布香包 → 土俗村/黄生家早午餐 → 雪绿茶北村茶屋 / Blue Bottle 三清 → 教保文库光化门等汇合！" }
          ],
          warn: "如延世路 4 人无法完全并行导致拖过 15:00，可直接外送温热粥品到诊所休息区垫肚子，不必硬等所有人结束后再绕去吃午餐。",
          placeIds: ["yonseiro-clinic", "ocean-gangnam", "groundseesaw-seochon", "granhand-seochon", "bukchon-samcheong", "osulloc-bukchon", "kyobo-gwanghwamun"]
        },
        {
          time: "视诊所进度",
          transit: "光化门美进步行 3 分钟；土俗村/黄生家短途打车 5–10 分钟",
          title: "1/1 实测无休无午休·术后友好午餐（已剔除休店的 장수삼계탕）",
          text: "时间紧张首选紧邻延世路的光化门美进总店（乌冬+菜包肉，无午休），时间充裕去土俗村参鸡汤或黄生家刀削面（均为元旦无午休）。（注意大瓦房酱蟹 15:00–17:30 午休）。",
          placeIds: ["mijin-gwanghwamun", "tosokchon", "hwangsaengga", "keunkiwajip"]
        },
        {
          time: "≤15:30 才入宫",
          transit: "光化门外拍 5 分钟即打车过南山隧道去汉南约 15–20 分钟",
          title: "景福宫（16:00 截入，超时直接拍门外外观直奔汉南）",
          text: "今天跳过新罗免税店，时间全都留给汉南洞！如皮肤科 ≥15:30 才完，不进景福宫内院，光化门打卡后立刻去汉南赶在 19:00–20:00 闭店前逛重点店。",
          placeIds: ["gyeongbokgung"]
        },
        {
          time: "16:30–19:45",
          transit: "汉南洞高处汉江镇站顺坡步行；回程 6 号线汉江镇→麻浦区厅实测 30–35 分钟",
          title: "汉南洞顺坡精华逛（剔除 4 家无此店/闭店 · 避开 19:00 早闭雷）",
          imageInline: "assets/hannam-boutique.svg",
          text: "12/31 在岛山和明洞已经清掉一大半！今天专攻汉南独有或未买齐门店：Brown Yard / ADER ERROR（开至 21:00）/ Recto / Depound / R&R / Awesome Needs（开至 21:00）/ McCoy's & Unpage 咖啡，以及以下 4 家出发前需先在 Naver 确认营业的标红品牌。",
          warn: "1/1 闭店风险标红（出发前必查 Naver）：Mardi Mercredi（且 19:00 早闭）、OPEN YY、NONFICTION、BORNTOSTANDOUT。Stand Oil/PESADE/CAYL/Wooyoungmi 汉南已确认无店/闭店，见下方「待核对」。",
          placeIds: ["alo-hannam", "nonfiction-hannam", "borntostandout-hannam", "tamburins-hannam", "mardi-hannam", "depound-hannam", "grove-hannam", "open-yy-hannam", "emis-hannam", "rest-recreation-hannam", "awesome-needs-hannam", "brown-yard-hannam", "ader-error-hannam", "recto-hannam", "mccoys-unpage"]
        },
        {
          time: "19:30–20:45",
          transit: "6 号线汉江镇站一线直达麻浦区厅站（约 30–35 分钟）",
          title: "术后收官晚餐：汉南明太鱼干汤（17:00 后开餐）/ Solsot 釜饭 / Downtowner",
          text: "汉南明太鱼干汤（15:00–17:00 午休，19:30 晚餐正好安全）或同巷无午休的 Solsot 热釜饭（솔솥 한남점）、Downtowner（全天不休，术后 4 人避开辣味薯条）。此外汉南 24h 土豆脊骨汤（한남동감자탕，1/1 周五 24h 稳开）可作重口/未做医美同行者备选（⚠️ 红汤微辣，术后 4 人仍首选清汤明太鱼干汤或 Solsot 釜饭）。回民宿整理 >100ml 液体托运，做好 4 人术后修护！",
          placeIds: ["hannam-bugeoguk", "solsot-hannam", "downtowner-hannam", "hannam-gamjatang", "verdi-stay"]
        }
      ]
    },
    {
      day: "4",
      dateLabel: "Day 4 · 1 月 2 日（周六·三批次分批返程）",
      title: "行李防踩坑 + 6011 T2 时间缓冲 + 合井 San San Gear 实址补逛",
      logic: "麻浦区厅几乎没有大箱寄存柜，第 2 批先放民宿再去望远市场（09:45–10:45 美食摊位齐）；飞 T2 航站楼务必按 70–80 分钟估 6011 车程；第 3 批去更正后的 잔다리로 36 逛 San San Gear + 吃无午休合井屋后直乘 AREX。",
      image: "assets/hero-seoul-winter.svg",
      districtZoom: "hongdae",
      slots: [
        {
          time: "08:10 起分批出发",
          transit: "6011（T1 55分 / T2 75分）/ 2 人出租车（约 5.7–6.7 万₩）/ 弘大 AREX（5–12分一班，52–58分）",
          title: "三批行李寄存策略与分航站楼赶飞机指南",
          text: "第 1 批（12:30 飞）如飞 T2 请 08:10 出发；第 2 批（15:00 飞）问房东暂存行李到 11:15，09:45–10:45 逛望远市场（Q's 炸鸡 10:00 开），10:55–11:15 出发（T2 需 10:55 走）；第 3 批（17:50 飞）行李寄弘大 B1 T-Luggage，上午去 잔다리로 36 San San Gear（12:00 开）+ 旁边的 Thisisneverthat + 吃合井屋，14:15 乘 AREX 赴机场。",
          placeIds: ["bus-6011-mapo", "mangwon-market", "san-san-gear-hapjeong", "thisisneverthat-hongdae", "hapjeongok", "hongdae-arex"]
        }
      ]
    }
  ];

  const DEPARTURE_BATCHES = [
    {
      badge: "第 1 批 · 2 人",
      cls: "b1",
      flight: "12:30 起飞",
      leave: "T1 建议 08:30 / T2 请提前至 08:10 出发",
      bullets: [
        "07:45 起床吃早点并涂足术后修护霜+温和防晒，随身带面霜小样进机舱。",
        "麻浦区厅 7 号口乘 6011 路（17,000₩，20–30 分一班，满座即止）：到 T1 约 50–60 分，到 T2 需 70–80 分！不想等大巴可直接 2 人打 1 辆普通出租车（约 5.7–6.7 万₩，45–55 分直达）。",
        "⚠️ 常规线上免税需在 12/31 中午前下完；仅乐天Same Day Pickup带标商品支持起飞前3小时。"
      ],
      focusId: "bus-6011-mapo"
    },
    {
      badge: "第 2 批 · 2 人",
      cls: "b2",
      flight: "15:00 起飞",
      leave: "T1 最晚 11:15 / T2 请提前至 10:55 出发",
      bullets: [
        "避坑：麻浦区厅站 B2 仅 ~1 个大箱寄存柜，务必提前请 Verdi Stay 允许暂存行李至 11:15 再出门（或直接拖去弘大 T-Luggage 后乘 AREX）。",
        "09:45–10:45 逛望远市场最佳：可乐饼 09:00 开、Q's 炸鸡丁 10:00 开（别 09:00 去傻等，우이락 11:00 才开），再顺逛望理团路。",
        "10:55–11:15 乘 6011（T2 需 70–80 分）或打 1 辆普通车直达航站楼。"
      ],
      focusId: "mangwon-market"
    },
    {
      badge: "第 3 批 · 1 人",
      cls: "b3",
      flight: "17:50 起飞",
      leave: "最晚 14:15 在弘大乘 AREX",
      bullets: [
        "周六早弘大投币柜极满，直接寄在弘大 B1 人工寄存点 T-Luggage（또타러기지，09:00–21:00）。",
        "11:00–13:45 顺路连逛：11:00 先去 Thisisneverthat（잔다리로 32）+ 吃无午休的米其林合井屋牛骨汤（합정옥），12:00 隔壁逛更正实址后的 San San Gear 旗舰店（잔다리로 36 2~3F）。",
        "14:15 取行李乘 AREX 普通列车（5–12 分钟一班，52–58 分钟直达 T1/T2 完全不堵车）。"
      ],
      focusId: "hongdae-arex"
    }
  ];

  const SHOPPING_GUIDE = [
    {
      id: "menswear",
      label: "1. 休闲男装（不正式）",
      intro: "全部围绕街头、山系机能与宽松日常。已修正 San San Gear 实址至 잔다리로 36；汉南 CAYL 与 Wooyoungmi 已移除。",
      items: [
        { name: "San San Gear（已更正地址）", kr: "산산기어", desc: "当红山系机能 Techwear：轻薄防风外套、立体剪裁机能工装裤、斜挎包（每日 12:00 开）。", where: "1/2 弘大/合井 잔다리로 36 2~3F", focusId: "san-san-gear-hapjeong" },
        { name: "Thisisneverthat", kr: "디스이즈네버댓", desc: "美式复古街头：宽松 Logo 卫衣、连帽外套、重磅棉裤（就在 San San Gear 隔壁）。", where: "1/2 弘大 잔다리로 32 · 12/31 圣水", focusId: "thisisneverthat-hongdae" },
        { name: "ADER ERROR / Recto / Brown Yard", kr: "아더에러 / 렉토 / 브라운야드", desc: "汉南洞核心仍在营的高质感男装：艺术廓形街头装、极简设计师剪裁与工装休闲。", where: "1/1 汉南洞顺坡路线", focusId: "ader-error-hannam" },
        { name: "SATUR / COOR / Yeseyesee", kr: "세터 / 쿠어 / 예스아이씨", desc: "撞色针织衫、极简剪裁轮廓男装、宽松拼色夹克与阔腿工装裤。", where: "12/31 圣水洞精华线", focusId: "satur-seongsu" },
        { name: "The North Face White Label", kr: "노스페이스 화이트라벨", desc: "韩国限定白标（国内买不到）：限定羽绒服、抓绒外套、轻便斜挎包。", where: "12/31 明洞百货/旗舰店", focusId: "lotte-main" },
        { name: "Musinsa 大林仓库 & Standard", kr: "무신사 스토어 대림창고", desc: "红砖仓库潮牌买手大店与高性价比宽松神裤、重磅卫衣，可退税。", where: "12/31 圣水核心 6 店", focusId: "musinsa-daerim" }
      ]
    },
    {
      id: "womens",
      label: "2. 女装 · 包袋 · Alo · Adidas · Goyard",
      intro: "12/31 岛山圈一次买齐 Alo 4F大店 / Mardi / Grove，大幅减轻 1/1 汉南闭店焦虑！",
      items: [
        { name: "Goyard（狗牙包）", kr: "고야드", desc: "Saint Louis 托特、Hobo 流浪包、Anjou Mini；特殊色如盲盒。带实体护照退税约 6%–7%（1/1 闭店务必 12/31 买）。", where: "12/31 江南 Galleria EAST 1F", focusId: "galleria-east" },
        { name: "Alo Yoga（优先 12/31 岛山 4F 大店）", kr: "알로 도산", desc: "岛山店 B2–4F 亚洲旗舰规模远胜汉南 1F+B1（无咖啡）；如 12/31 已买完，1/1 汉南店可直接跳过！", where: "12/31 岛山（步行10分）/ 备选汉南", focusId: "alo-dosan" },
        { name: "Mardi Mercredi / Grove（优先岛山）", kr: "마르디 메크르디 도산", desc: "小雏菊岛山店 12/31 工作日 100% 营业（避开 1/1 汉南店 19:00 早闭及元旦闭店风险），旁有 Grove 狎鸥亭。", where: "12/31 岛山 · ⚠️ 1/1 汉南标红", focusId: "mardi-dosan" },
        { name: "Adidas 圣水 + 明洞 M-Plaza DIY", kr: "아디다스 브랜드 플래그십 서울", desc: "圣水看 Samba/Gazelle 配色；明洞旗舰店（명동8길 27 M-Plaza）做 Made For You 首尔徽章 DIY 定制。", where: "12/31 圣水 & 明洞 M-Plaza", focusId: "adidas-myeongdong" },
        { name: "Matin Kim / NYUNYU（改去明洞夜逛）", kr: "마뗑킴 / 뉴뉴", desc: "明洞店均开至 22:00–23:00，不用在 12/31 下午圣水人挤人，晚上从容扫完抓皱包与平价饰品。", where: "12/31 明洞路边大店", focusId: "adidas-myeongdong" },
        { name: "Stand Oil（实店只在圣水）", kr: "스탠드오일 성수", desc: "Butter 奶油包、Chubby Bag（已核实汉南无此店，实体旗舰店在圣水演武场 11 街 19）。", where: "12/31 圣水洞演武场11街", focusId: "stand-oil-seongsu" }
      ]
    },
    {
      id: "caps",
      label: "3. 显脸小鸭舌帽 / 棒球帽",
      intro: "12/31 明洞 EMIS 开到 23:00，提前买好刚好 1/1 皮肤科术后物理防晒！",
      items: [
        { name: "EMIS（建议 12/31 明洞 8 街店先买）", kr: "이미스", desc: "显脸小断层第一！明洞店（명동8길 17）营业至 23:00，12/31 买完后 1/1 术后直接戴上物理防晒！", where: "12/31 明洞 23:00 · 1/1 汉南 20:00", focusId: "adidas-myeongdong" },
        { name: "Rest & Recreation (R&R)", kr: "레스트앤레크리에이션", desc: "中性偏深且面料硬挺，最撑高颅顶、男女通吃。", where: "1/1 汉南洞（20:00 闭）", focusId: "rest-recreation-hannam" },
        { name: "SATUR", kr: "세터", desc: "对大头围与方圆脸最友好，低饱和复古配色极其耐看。", where: "12/31 圣水洞", focusId: "satur-seongsu" },
        { name: "Awesome Needs", kr: "어썸니즈", desc: "韩国专业帽饰品牌，秋冬毛呢与灯芯绒款质感极高（开到 21:00）。", where: "1/1 汉南洞（21:00 闭）", focusId: "awesome-needs-hannam" }
      ]
    },
    {
      id: "eyewear",
      label: "4. 眼镜（免税店 + 潮框必试型号）",
      intro: "12/31 集中去 HAUS NOWHERE DOSAN / 明洞免税买 GM，去明洞路边店买平价 Blue Elephant（开到 23:00）。",
      items: [
        { name: "Gentle Monster（12/31 岛山+明洞免税）", kr: "젠틀몬스터", desc: "线上免税叠积分最便宜（常断货），线下可 12/31 在 HAUS NOWHERE DOSAN 看全款、明洞乐天/新世界免税或 1/2 仁川机场直接买！", where: "12/31 岛山 / 明洞免税", focusId: "haus-nowhere-dosan" },
        { name: "Blue Elephant 蓝象（明洞开至 23:00）", kr: "블루엘리펀트", desc: "约 250–300 元高颜值平替！推荐 RANGER / PANA / BRANDON / ZED；明洞 8 街店晚饭前后随时逛，圣水不赶时间！", where: "12/31 明洞（23:00）/ 圣水", focusId: "blue-elephant-seongsu" },
        { name: "Carin", kr: "카린", desc: "极轻小脸鼻梁零压迫神器：推荐 KIRSTEN 细金属通勤框、AUSTIN。", where: "12/31 百货/买手集合店", focusId: "shinsegae-main" },
        { name: "Davich Optical 达美奇", kr: "다비치안경 명동", desc: "如需现场配近视镜片（30–60 分钟可取），记得先确认框+片总价。", where: "12/31 明洞店", focusId: "davich-myeongdong" }
      ]
    },
    {
      id: "oliveyoung",
      label: "5. Olive Young 全维度扫货清单",
      intro: "认准黄标 1+1，满 15,000₩ 带实体护照直接现场免税。主力放在 12/31 圣水 5 层最大旗舰店买齐！",
      items: [
        { name: "术后修护 & 基础护肤", kr: "올리브영N 성수", desc: "独岛水₩18,000、Celimax视黄醛₩21,900、Round Lab白桦防晒₩17,500、hetras₩8,900、Snuggle₩3,400、Rejuran面霜≤₩27,000才拿（有香精术后第二周起）；Anua PDRN面膜走新罗线上$24.3。Mastercard满₩90,000返₩10,000，篮子≥₩98,000。", where: "12/31 圣水 N（10:00–22:00）", focusId: "oliveyoung-n-seongsu" },
        { name: "进阶护肤 & 男士专线", desc: "Biodance 胶原过夜果冻面膜、BRING GREEN / BIOHEAL BOH Men 男士清爽水乳；⚠️ VT 微晶精华带回国恢复 2 周后再用。", kr: "올리브영 홍대 타운", where: "12/31 圣水 N / 弘大 Town", focusId: "oliveyoung-hongdae-town" },
        { name: "护唇 / 身体 / 护发", kr: "롱테이크 / 어노브", desc: "Torriden 黄管护唇精华、ILLIYOON 神经酰胺身体乳、Longtake 檀香护发油、UNOVE 发膜、Lador 蓝瓶、LABO-H 男士防脱洗发水。", where: "Olive Young 全门店", focusId: "oliveyoung-n-seongsu" },
        { name: "口腔 / 零食 / 暴走救星", kr: "딜라이트 프로젝트", desc: "VUSSEN 美白牙膏、Euthymol 牙膏、Garglin 口喷、Delight Project 贝果脆片、grn+ 南瓜汁、CENSIAN 小腿压力袜。", where: "Olive Young 全门店", focusId: "oliveyoung-n-seongsu" }
      ]
    },
    {
      id: "perfume",
      label: "6. 香水（三家线上比价 + 本土香氛）",
      intro: "新罗线下底价与乐天/新世界基本一致，1/1 跳过新罗更省心；大牌香直接 12/31 试完三家 App 线上比价下单（三家均支持带标商品 3시간전샵 起飞前 3h 下单）。",
      items: [
        { name: "Le Labo / Byredo / Diptyque（3大 App 比价）", kr: "롯데·신라·신세계 인터넷면세점", desc: "12/31 在 HAUS/明洞专柜试香后，用乐天、新罗、新世界线上免税店 App 各自叠积分比到手价（通常 6–7 折）；普通仓位请 12/31 中午前锁单！", where: "12/31 岛山 / 明洞试香下单", focusId: "lotte-main" },
        { name: "GRANHAND（西村）", kr: "그랑핸드 서촌", desc: "伴手礼性价比第一！必买可免费现场印名字的麻布挂袋香包（Marine Orchid / Susie Salmon）。", where: "1/1 上午西村（1人代买全团）", focusId: "granhand-seochon" },
        { name: "NONFICTION（汉南 · ⚠️ 元旦标红）", kr: "논픽션 한남", desc: "Gentle Night、Santal Cream 护手霜与沐浴露极体面；⚠️ 1/1 有闭店风险，出发前先查 Naver Map。", where: "1/1 汉南香氛街（至 20:30）", focusId: "nonfiction-hannam" },
        { name: "BORNTOSTANDOUT（⚠️ 标红） / TAMBURINS", kr: "본투스탠드아웃 / 탬버린즈", desc: "Dirty Rice 脏米奶木香留香天花板（1/1 核对营业）；Tamburins 已在 12/31 岛山 HAUS NOWHERE DOSAN 顺路买完更省心。", where: "12/31 岛山 · 1/1 汉南", focusId: "haus-nowhere-dosan" }
      ]
    },
    {
      id: "howto",
      label: "7. 雨夹雪备忘 & 弘大剪发实操",
      intro: "12/31雨夹雪砍汉江户外段；1/1最高-7°C体感约-19°C，汉南步行砍半、帽围手套口罩全套。",
      items: [
        { name: "纛岛汉江室内煮面 4 步", kr: "뚝섬한강공원 세븐일레븐 아리랑하우스", desc: "① 在「7-Eleven 阿里郎之家」拿袋装泡面换厚纸碗 + 鸡蛋饭团；② 调料粉务必撒在面饼上方（别倒碗底会烧焦）；③ 扫条码放加热板按 Start；④ 倒数 1 分钟打蛋。剩汤倒进专用废汤桶（잔류통）。", where: "12/31 16:15 纛岛（紧邻圣水）", focusId: "ttukseom-hangang" },
        { name: "皮肤科术前汉江饮食提醒", kr: "세븐일레븐 아리랑하우스 실내석", desc: "阿里郎之家 1F 有暖气室内座，比室外帐篷暖和；但明天做皮肤科的 4 人仍建议少喝高钠泡面汤防面部浮肿。", where: "12/31 16:15 纛岛汉江公园", focusId: "ttukseom-hangang" },
        { name: "弘大剪发预约与沟通", kr: "준오헤어 / 나나로그", desc: "最省心是在 Klook/KKday 搜 JUNO HAIR 中文约 12/31 09:30，或 IG DM 约 NaNalog。带 3–5 张正侧面发型图 + 用 Papago 写明细节（如勿打太薄/保留空气感）。", where: "12/31 09:30 弘大", focusId: "juno-hair-hongdae" }
      ]
    }
  ];

  const CHECKLIST = [
    {
      title: "出发前立刻预订与 App（5 件事）",
      items: [
        { id: "pre-1", text: "核对延世路联系方式（微信 Yonseiro_Clinic 无公开佐证）后书面确认 1/1 营业、闭店时间与 2+2 并行（备选 강남 오션의원 节假日 10:00–19:00）" },
        { id: "pre-2", text: "Klook/KKday 或 IG DM 预约 12/31 09:30 弘大 JUNO HAIR / NaNalog（1 人剪发）" },
        { id: "pre-3", text: "预订 12/30 晚仁川接机 1 辆 9 座商务专车（5 人+5 箱直达 Verdi Stay）" },
        { id: "pre-4", text: "CatchTable Global 预订 12/31 20:00 世光羊大肠 乙支路3街店（세광양대창 을지로3가점）5 人跨年烤肉桌" },
        { id: "pre-5", text: "装好 Naver Map、Papago、CatchTable、三大免税店 App，且至少 2 部手机装好绑定好 Uber/Kakao T" }
      ]
    },
    {
      title: "跨年交通、行李与免税截单",
      items: [
        { id: "tax-1", text: "实体护照原件每天随身带（Goyard / 百货 / Olive Young 满 15,000₩ 现场免税）" },
        { id: "tax-2", text: "12/31 跨年 23:30–00:15 步行至乙支路3街/市厅坐延长至 02:00 地铁回麻浦（钟阁站 23:00–01:00 不停车，管制区打不到车）" },
        { id: "tax-3", text: "三大线上免税比价：线上免税普通品 12/31 中午前锁单；仅乐天Same Day Pickup带标商品支持起飞前3h" },
        { id: "tax-4", text: "1/2 第 2 批放行李于民宿至 11:15（飞 T2 请按 6011 约 75 分钟再提前 20 分出发）；第 3 批寄弘大 B1 人工点 T-Luggage" },
        { id: "tax-5", text: "1/1 出发前务必在 Naver Map 核对 4 家标红店（Mardi/OPEN YY/Nonfiction/BORNTOSTANDOUT）及灰色图钉具体门牌" }
      ]
    },
    {
      title: "4 人皮肤科（含替尔泊肽）术前术后 24h",
      items: [
        { id: "skin-1", text: "12/31 雨夹雪注意保暖防滑、多喝温水，避免 1/1 早面部水肿" },
        { id: "skin-2", text: "12/31 晚世光烤肉放心吃肉吃肠，但 4 人尽量不饮酒，且 00:15 前乘地铁回民宿保足 ≥7.5 小时睡眠" },
        { id: "skin-3", text: "⚠️ 用替尔泊肽禁止空腹！1/1 08:30 吃饱高蛋白早餐 + 带水与糖果，面诊主动告知医生用药史以便保守调节超声刀能量" },
        { id: "skin-4", text: "1/1 晚清水轻拍洁面 → 医用无菌面膜 15 分钟 → 厚涂 Aestura 365 / 理肤泉B5等修护霜（Rejuran有香精术后第二周起）（>100ml 液体装入托运行李）" },
        { id: "skin-5", text: "术后当晚禁汗蒸/热水澡/辛辣/酒/酸类/VT 微晶精华；1/2 戴 12/31 买好的 EMIS 帽 + 口罩物理防晒并带面霜小样登机" }
      ]
    }
  ];

  return {
    CATEGORIES,
    VERIFIED_NOTICES,
    UNVERIFIED_CLOSED_HANNAM,
    DAY_META,
    DISTRICTS,
    PLACES,
    ROUTES,
    DAYS,
    DEPARTURE_BATCHES,
    SHOPPING_GUIDE,
    CHECKLIST
  };
})();
