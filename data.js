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
      tag: "地址更正",
      level: "warn",
      title: "阿迪达斯明洞旗舰店地址已更正",
      text: "实际地址为 명동8길 27（M-Plaza），不是行程原文写的 명동8나길 20，地图坐标已同步校准。"
    },
    {
      tag: "2026-12-06 核实",
      level: "danger",
      title: "汉南洞 4 家店不存在或已闭店",
      text: "Stand Oil、PESADE、CAYL、Wooyoungmi 在汉南洞均不存在或已闭店，已移至「待核对」专区，不在汉南洞地图钉点（Stand Oil 旗舰店在圣水洞）。"
    },
    {
      tag: "门店更正",
      level: "info",
      title: "Alo 汉南为 1F + B1、无咖啡区",
      text: "4 层独栋带咖啡区的是 Alo 岛山店（江南）；Alo 汉南为 1F + B1 无咖啡区，地图与列表已按更正后呈现。"
    },
    {
      tag: "预约更正",
      level: "warn",
      title: "延世路官方微信是 Yonseiro_Clinic",
      text: "不是 Yonseiro！请务必认准官方微信号 Yonseiro_Clinic 或 WhatsApp +82-10-9509-7014 联系预约。"
    },
    {
      tag: "时间预警",
      level: "danger",
      title: "1/1 延世路 4 人时间可能不够（约需 6 小时）",
      text: "原留 10:00–14:30 偏紧，4 人实际约需 6 小时（至 16:00–18:00），午饭、景福宫（16:00 截入）与汉南洞可能受影响，务必提前向诊所确认能否并行。"
    },
    {
      tag: "免税截止",
      level: "danger",
      title: "线上免税店请提前锁货（普通 24–48h 截单 / 专柜 3h）",
      text: "普通商品/仓位常须起飞前 24–48 小时下单（1/2 12:30 航班别拖到 1/1 晚再买）；仅乐天 Same Day Pickup 与新罗 3시간전샵 商品支持起飞前 3 小时下单，请务必在 App 录入航班号确认。"
    },
    {
      tag: "1/1 闭店标红",
      level: "danger",
      title: "汉南 4 家标红品牌元旦有闭店风险",
      text: "Mardi Mercredi、OPEN YY、Nonfiction、BORNTOSTANDOUT 四家已在列表中标红，1/1 出发前务必在 Naver Map 核对营业状态。"
    },
    {
      tag: "图钉说明",
      level: "muted",
      title: "灰色图钉 = 位置待核对（共 23 处）",
      text: "地图上灰色虚线框图钉仅有街区大致定位，到了附近请直接点击弹窗「Naver Map ↗」或复制韩文名再确认具体门牌。"
    }
  ];

  const UNVERIFIED_CLOSED_HANNAM = [
    {
      name: "Stand Oil（汉南点已移除）",
      kr: "스탠드오일",
      status: "汉南洞无此店（2026-12-06 核实）",
      note: "实体旗舰店位于圣水洞 연무장11길 19（已保留在 Day 2 圣水洞路线中），汉南洞不钉点。"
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
    { id: "2", label: "Day 2 · 12/31 血拼+跨年", color: "#c84b31" },
    { id: "3", label: "Day 3 · 1/1 皮肤科+新罗+汉南", color: "#1d7874" },
    { id: "4", label: "Day 4 · 1/2 分批补逛+返程", color: "#2563eb" }
  ];

  const DISTRICTS = [
    { id: "seoul", label: "首尔全景", center: [37.548, 126.978], zoom: 12 },
    { id: "seongsu", label: "圣水洞 (14店)", center: [37.5427, 127.0558], zoom: 16 },
    { id: "hannam", label: "汉南洞 (16店)", center: [37.5364, 127.0022], zoom: 16 },
    { id: "myeongdong", label: "明洞 + 乙支路", center: [37.5646, 126.9885], zoom: 15 },
    { id: "jongno", label: "景福宫 + 西村 + 新罗", center: [37.5715, 126.9865], zoom: 14 },
    { id: "hongdae", label: "麻浦 + 弘大 + 望远 + 合井", center: [37.5578, 126.9165], zoom: 14 },
    { id: "gangnam", label: "江南 Goyard", center: [37.5205, 127.0320], zoom: 13 }
  ];

  const PLACES = [
    // === BASE & TRANSIT ===
    {
      id: "verdi-stay",
      name: "Verdi Stay 威尔第民宿",
      en: "Verdi Stay (Room 401)",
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
      desc: "麻浦区成山洞 278-36（2026 新建带电梯白色 5 层建筑，401 室）。距 6 号线麻浦区厅站 4 号口步行 4–6 分钟，街角即有 CU 便利店。"
    },

    // === DAY 1: HONGDAE LATE NIGHT ===
    {
      id: "myth-jokbal",
      name: "Myth 猪脚小姐 弘大总店",
      en: "Myth Jokbal Hongdae",
      kr: "미쓰족발 홍대본점",
      lat: 37.55573,
      lng: 126.92384,
      days: ["1"],
      seq: "1A",
      major: true,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30–24:00（3选1）",
      desc: "弘大 8 号口。必点蒜蓉+原味半半猪蹄，免费送一锅热辣刀削面与清爽沙拉！22:30 后错峰少排队、零油烟。"
    },
    {
      id: "idaejo-gamjatang",
      name: "二代祖马铃薯排骨汤",
      en: "Idaejo Gamjatang",
      kr: "이대조뼈다귀",
      lat: 37.55825,
      lng: 126.92455,
      days: ["1"],
      seq: "1B",
      major: true,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30–24:00（24h）",
      desc: "弘大 2 号口附近，24 小时营业。猪脊骨炖至骨肉分离+紫苏浓汤，冬夜落地第一顿极暖胃。"
    },
    {
      id: "boseung-hoegwan",
      name: "保承会馆 弘大直营店",
      en: "Boseung Hoegwan Hongdae",
      kr: "보승회관 홍대직영점",
      lat: 37.55595,
      lng: 126.92252,
      days: ["1"],
      seq: "1C",
      major: false,
      approx: true,
      category: "food",
      district: "hongdae",
      time: "12/30 · 22:30–24:00（24h）",
      desc: "24 小时营业，支持多语平板点餐，猪肉汤饭/血肠汤饭/白切肉一次配齐；同类型备选：豚寿百（돈수백 홍대직영점）。"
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
      desc: "大型连锁极稳，部分设计师支持中文（女生约 4 万₩起 / 男生约 3.5 万₩起）。建议提前在 Klook/KKday 约 09:30 开门第一批；同区备选 NaNalog（나나로그）与 AARKIN。"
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
      desc: "紧邻 JUNO HAIR 与弘大 8 号口，10:00 即开门且营业至深夜！4 人等待剪发时可先扫基础日用品，1/1 晚也可顺路最后补货。"
    },

    // === DAY 2 LATE MORNING: GANGNAM GOYARD ===
    {
      id: "galleria-east",
      name: "Galleria 名品馆 EAST 1F · Goyard",
      en: "Galleria Luxury Hall EAST",
      kr: "갤러리아백화점 명품관 EAST",
      lat: 37.52845,
      lng: 127.04145,
      days: ["2"],
      seq: "2",
      major: true,
      category: "womens",
      district: "gangnam",
      time: "12/31 · 11:15–12:15（首选）",
      desc: "狎鸥亭罗德奥站 7 号口，首尔 Goyard 狗牙包货源最全、店员可拿色卡挑选（Saint Louis / Hobo / Anjou Mini）。务必带实体护照现场退税约 6%–7%！"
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
      desc: "高速巴士客运站，客流较大；如 Galleria 未遇到心仪颜色可作备选调货。"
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
      desc: "COEX 三成站旁，人相对少不用排长队，也可顺逛其他重奢。"
    },

    // === DAY 2 AFTERNOON: SEONGSU-DONG 3 HOURS ===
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
      time: "12/31 · 12:30–15:30（圣水起点）",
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
      time: "12/31 · 圣水买手主馆",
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
      time: "12/31 · 圣水买手大店",
      desc: "演武场 15 街 11。现代百货旗下大型设计师集合店，兼具休闲质感男装、女装与小众配饰。"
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
      time: "12/31 · 圣水主街",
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
      time: "12/31 · 圣水",
      desc: "美式复古街头宽松拼色夹克、阔腿工装裤与重磅棉裤。"
    },
    {
      id: "matin-kim-seongsu",
      name: "Matin Kim 圣水旗舰店",
      en: "Matin Kim House Seongsu",
      kr: "마뗑킴 성수",
      lat: 37.54356,
      lng: 127.05482,
      days: ["2"],
      approx: true,
      category: "womens",
      district: "seongsu",
      time: "12/31 · 圣水",
      desc: "必买金属铁牌抓皱包（Accordion Bag）、短版 Logo Tee 与秋冬针织冷帽。"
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
      time: "12/31 · 圣水（实店在此！）",
      desc: "演武场 11 街 19！经 2026-12-06 核实 Stand Oil 在汉南洞无店，旗舰店在此圣水洞！必试 Butter 奶油包与 Chubby Bag。"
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
      time: "12/31 · 演武场路 32",
      desc: "看 Samba / Gazelle 热门配色与圣水城市限定服饰（晚间明洞 M-Plaza 旗舰店再做 DIY 徽章定制）。"
    },
    {
      id: "blue-elephant-seongsu",
      name: "Blue Elephant 蓝象眼镜圣水",
      en: "Blue Elephant Seongsu",
      kr: "블루엘리펀트 성수",
      lat: 37.54242,
      lng: 127.05408,
      days: ["2"],
      approx: true,
      category: "eyewear",
      district: "seongsu",
      time: "12/31 · 圣水",
      desc: "约 250–300 元的 GM 高颜值平替，推荐试戴 RANGER 百搭方圆框、PANA / BRANDON 大墨镜与 ZED。"
    },
    {
      id: "nyunyu-seongsu",
      name: "NYUNYU 圣水店",
      en: "NYUNYU Seongsu",
      kr: "뉴뉴 성수",
      lat: 37.54205,
      lng: 127.05582,
      days: ["2"],
      approx: true,
      category: "womens",
      district: "seongsu",
      time: "12/31 · 圣水",
      desc: "1–2 万韩元高性价比饰品、发夹、围巾与平价包袋，满额可退税。"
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
      time: "12/31 · 圣水压轴（5层最大）",
      desc: "演武场 7 街 13（圣水站 4 号口）。全韩最大 5 层体验型旗舰店，货最全且不拥挤！在这里一次买齐 S.NATURE/Torriden 术后修护品、Unove/Longtake 洗护与男士系列，带护照现场免税。"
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
      time: "12/31 · 圣水",
      desc: "建筑打卡超好拍，试蛋形香水与贝壳护手霜（怕 Chamo 撞香可试 White Darjeeling）。"
    },
    {
      id: "jayeondo-salt-bread",
      name: "自然岛盐面包 & 圣水土豆汤",
      en: "Jayeondo Salt Bread / Somunnan",
      kr: "자연도소금빵 성수",
      lat: 37.54228,
      lng: 127.05505,
      days: ["2"],
      category: "food",
      district: "seongsu",
      time: "12/31 · 14:30 垫肚子",
      desc: "外带刚出炉的黄油盐面包边走边吃，或快吃旁边的「有名的圣水土豆汤 소문난 성수감자탕」，跳过排队吵闹的 Cafe Onion。"
    },

    // === DAY 2 SUNSET: YEOUIDO HANGANG ===
    {
      id: "yeouido-hangang",
      name: "汝矣岛汉江公园（日落+夜景泡面）",
      en: "Yeouido Hangang Park",
      kr: "여의도한강공원",
      lat: 37.52845,
      lng: 126.93365,
      days: ["2"],
      seq: "4",
      major: true,
      category: "food",
      district: "seoul",
      time: "12/31 · 16:00–17:15",
      desc: "汝矣渡口站 2/3 号口。17:15–17:20 即天黑亮灯，一次看日落蓝调+汉江夜景！CU/GS25 用自动煮面机煮袋装泡面+鸡蛋，躲防风棚电暖器旁吃。明天皮肤科 4 人少喝浓汤防浮肿。"
    },

    // === DAY 2 EVENING: MYEONGDONG + EULJIRO + NYE ===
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
      time: "12/31 · 17:35–19:45（20:00闭店）",
      desc: "一进明洞先看新世界巨幕跨年灯光秀！百货看年末清仓与 Carin，免税店试大牌沙龙香后请在 12/31 当晚 App 下单锁货（注意一般须起飞前 48h 下单）。"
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
      time: "12/31 · 17:35–19:45（20:00闭店）",
      desc: "10F 免税店买 Gentle Monster 全城最便宜；试香后当晚在 App 下单（1/2 12:30 批 48h 内会截止；乐天 Same Day Pickup 商品可起飞前 3h 下单）。百货顺逛 Alo 专柜、Marithé、EMIS 与北面韩国白标。"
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
      time: "12/31 · 19:00 前后（已更正地址）",
      desc: "已核实更正：实际位于 명동8길 27（M-Plaza），不是明洞 8 那街 20！进店问当天“Made For You”首尔限定徽章 DIY 定制名额，可定制卫衣/T恤/鸭舌帽/帆布包。"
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
      id: "woohiljib",
      name: "友一家（韩牛+牛肠 乙支路）",
      en: "Woohiljib Euljiro",
      kr: "우일집",
      lat: 37.56612,
      lng: 126.99125,
      days: ["2"],
      seq: "6A",
      major: true,
      approx: true,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 20:00–22:00（唯一烤肉夜）",
      desc: "40 年胡同传奇老店，明洞步行 10 分钟。同时有正常韩牛烤肉部位 + 韩牛小肠/大肠拼盘与牛骨刀削面，零腥味；店小油烟略重，明天做皮肤科 4 人今晚禁酒。"
    },
    {
      id: "yangmiok-euljiro",
      name: "良味屋 乙支路总店（炭火牛肠+韩牛）",
      en: "Yangmiok Euljiro",
      kr: "양미옥 을지로본점",
      lat: 37.56688,
      lng: 126.98965,
      days: ["2"],
      seq: "6B",
      major: true,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 20:00–22:00（推荐预订）",
      desc: "首尔炭火特选牛肚/牛大肠顶级老字号，同时有韩牛牛排骨、牛里脊等正常牛肉，炭火香极绝！建议提前通过 CatchTable Global 订 5 人桌。"
    },
    {
      id: "obaltan-chungmuro",
      name: "Obaltan（高端无烟代烤 韩牛+牛肠）",
      en: "Obaltan Euljiro / Chungmuro",
      kr: "오발탄",
      lat: 37.56218,
      lng: 126.99355,
      days: ["2"],
      seq: "6C",
      major: false,
      approx: true,
      category: "food",
      district: "myeongdong",
      time: "12/31 · 20:00–22:00（最体面）",
      desc: "排烟极好无油烟且全程专人代烤，既有招牌阳大肠也有顶级韩牛牛排骨、牛里脊、牛胸肉，最适合 5 人跨年聚餐。"
    },
    {
      id: "bosingak",
      name: "普信阁 跨年敲钟倒数",
      en: "Bosingak Bell Pavilion",
      kr: "보신각",
      lat: 37.56985,
      lng: 126.98361,
      days: ["2"],
      seq: "7",
      major: true,
      category: "clinic",
      district: "myeongdong",
      time: "12/31 · 22:00–00:30",
      desc: "经典韩国跨年敲钟与清溪川/光化门冬季庆典；吃完烤肉再过来少在零下寒风里干等 1 小时。建议别熬太晚，保证明早皮肤科状态。"
    },
    {
      id: "ddp-nye",
      name: "DDP 东大门设计广场（备选倒数）",
      en: "Dongdaemun Design Plaza",
      kr: "동대문디자인플라자",
      lat: 37.56707,
      lng: 127.00990,
      days: ["2"],
      category: "clinic",
      district: "myeongdong",
      time: "12/31 · 22:00–00:30 备选",
      desc: "潮流光影秀倒数，2 号线乙支路入口直达。"
    },

    // === DAY 3: 1/1 SKIN CLINIC + SEONCHON + PALACE + SHILLA + HANNAM ===
    {
      id: "yonseiro-clinic",
      name: "延世路皮肤科（4人元旦专场 · 预留至16-18点）",
      en: "Yonseiro Clinic Gwanghwamun",
      kr: "연세로의료의원",
      lat: 37.57259,
      lng: 126.98050,
      days: ["3"],
      seq: "1",
      major: true,
      category: "clinic",
      district: "jongno",
      time: "1/1 · 10:00 开始（4人实际约需6小时）",
      desc: "钟路区三峰路 57 号湖水大厦（1/1 元旦营业）。官方微信已更正为 Yonseiro_Clinic（非 Yonseiro），WhatsApp +82-10-9509-7014。⚠️ 4 人同时做表麻+超声刀2代+Potenza+LDM+退税实际约需 6 小时（至 16:00–18:00），务必提前向诊所确认能否并行，并做好午饭/景福宫/汉南压缩预案！"
    },
    {
      id: "granhand-seochon",
      name: "GRANHAND 西村店（1人伴手礼慢逛）",
      en: "GRANHAND Seochon",
      kr: "그랑핸드 서촌",
      lat: 37.57803,
      lng: 126.97292,
      days: ["3"],
      seq: "1+",
      major: true,
      category: "perfume",
      district: "jongno",
      time: "1/1 · 10:00–14:30（另外1人）",
      desc: "韩国本土伴手礼性价比第一！必买可现场免费印名字的麻布挂袋香包，推荐 Marine Orchid 与 Susie Salmon，可退税。"
    },
    {
      id: "bukchon-samcheong",
      name: "北村韩屋村 & 三清洞咖啡街",
      en: "Bukchon & Samcheong-dong",
      kr: "북촌한옥마을",
      lat: 37.58239,
      lng: 126.98586,
      days: ["3"],
      category: "clinic",
      district: "jongno",
      time: "1/1 · 11:30–14:00（另外1人）",
      desc: "1 位同行者逛完西村后溜达至北村与三清洞（삼청동）找暖和咖啡馆赏街景，避开排长队的益善洞。"
    },
    {
      id: "tosokchon",
      name: "土俗村参鸡汤（5人汇合午餐）",
      en: "Tosokchon Samgyetang",
      kr: "토속촌 삼계탕",
      lat: 37.57768,
      lng: 126.97071,
      days: ["3"],
      seq: "2",
      major: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 视皮肤科结束时间调整",
      desc: "景福宫旁韩屋经典，浓郁坚果参鸡汤，不辣无油烟对皮肤科术后极友好！若延世路下午较晚结束，可先让西村同行者或分批就近用餐。"
    },
    {
      id: "jangsu-samgyetang",
      name: "长寿参鸡汤（光化门备选）",
      en: "Jangsu Samgyetang",
      kr: "장수삼계탕",
      lat: 37.56465,
      lng: 126.97560,
      days: ["3"],
      approx: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 备选午餐",
      desc: "光化门附近老字号，汤清鲜美不腻；同区米其林酱蟹备选大瓦房酱蟹（큰기와집，北村入口）。"
    },
    {
      id: "keunkiwajip",
      name: "大瓦房酱蟹（米其林备选）",
      en: "Keunkiwajip",
      kr: "큰기와집",
      lat: 37.57985,
      lng: 126.98150,
      days: ["3"],
      approx: true,
      category: "food",
      district: "jongno",
      time: "1/1 · 备选午餐",
      desc: "北村入口米其林一星酱蟹，膏满鲜甜不死咸，无热气无辣适合术后。"
    },
    {
      id: "gyeongbokgung",
      name: "景福宫（严格 16:00 停止入场）",
      en: "Gyeongbokgung Palace",
      kr: "경복궁",
      lat: 37.57593,
      lng: 126.97682,
      days: ["3"],
      seq: "3",
      major: true,
      category: "clinic",
      district: "jongno",
      time: "1/1 · 15:25–16:05（视诊所进度）",
      desc: "1/1 元旦正常开放（09:00–17:00，16:00 停止售票入场！）。若 4 人延世路拖至 16:00 后结束，则跳过入宫直接在光化门拍外观或直奔新罗免税店。"
    },
    {
      id: "shilla-duty-free",
      name: "新罗免税店 首尔店（元旦正常营业）",
      en: "The Shilla Duty Free Seoul",
      kr: "신라면세점 서울점",
      lat: 37.55717,
      lng: 127.00773,
      days: ["3"],
      seq: "4",
      major: true,
      category: "perfume",
      district: "jongno",
      time: "1/1 · 16:20–17:20（营业至 20:00）",
      desc: "已核实全年无休，1/1 营业 09:30–20:00！卡在景福宫→汉南洞正中间零绕路。比明洞宽敞不挤；下出租车向司机要纸质小票，进 1F 服务台可兑代金券！"
    },

    // === DAY 3 LATE AFTERNOON: HANNAM-DONG DOWNHILL ===
    {
      id: "alo-hannam",
      name: "Alo Yoga 汉南旗舰店（1F+B1 无咖啡）",
      en: "Alo Hannam (1F + B1)",
      kr: "알로 한남",
      lat: 37.53864,
      lng: 127.00170,
      days: ["3"],
      seq: "5",
      major: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · 汉南顺坡起点",
      desc: "梨泰院路 260（汉江镇站旁）。已更正：汉南店为 1F + B1、无咖啡区（四层带咖啡的是岛山店）。必买 Airbrush/Airlift 紧身裤、Accolade 卫衣套装与云朵包，可退税。"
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
      time: "1/1 · ⚠️ 1/1 闭店风险·出发前核对",
      desc: "梨泰院路 242。⚠️ 元旦闭店风险较高，出发前务必在 Naver Map 核对营业状态！必试 Gentle Night、Santal Cream 与护手霜沐浴露。"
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
      time: "1/1 · ⚠️ 1/1 闭店风险·出发前核对",
      desc: "⚠️ 元旦闭店风险较高，出发前务必在 Naver Map 核对！必试 Dirty Rice（脏米奶木香），留香天花板不撞香。"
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
      time: "1/1 · 汉南",
      desc: "靠近汉江镇站，可顺手买蛋形香水与护手霜作礼盒。"
    },
    {
      id: "mardi-hannam",
      name: "Mardi Mercredi 汉南总店",
      en: "Mardi Mercredi Hannam",
      kr: "마르디 메크르디 한남",
      lat: 37.53562,
      lng: 127.00067,
      days: ["3"],
      nydRisk: true,
      category: "womens",
      district: "hannam",
      time: "1/1 · ⚠️ 1/1 闭店风险·出发前核对",
      desc: "梨泰院路54街 58。⚠️ 元旦闭店风险较高，出发前务必在 Naver Map 确认营业！韩国小雏菊总店，款式与尺码全首尔最齐。"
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
      time: "1/1 · 大使馆路5街 14",
      desc: "法式质感针织毛衣、帆布托特包与小众生活方式单品。"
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
      time: "1/1 · 汉南",
      desc: "复古学院风针织、大衣与显瘦牛仔裤，实穿度极高。"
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
      time: "1/1 · ⚠️ 1/1 闭店风险·出发前核对",
      desc: "⚠️ 元旦闭店风险较高，出发前务必在 Naver Map 确认营业！设计师解构风工装牛仔裤、帽子与高街女孩必备单品。"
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
      time: "1/1 · 汉南",
      desc: "显脸小断层第一！帽深够深、帽檐下收遮宽颧骨（水洗做旧款、秋冬灯芯绒款），不可机洗。"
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
      time: "1/1 · 汉南",
      desc: "中性偏深且面料硬挺，最撑高颅顶的鸭舌帽，男女通吃。"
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
      time: "1/1 · 汉南",
      desc: "专门帽饰品牌，秋冬毛呢与灯芯绒棒球帽、渔夫帽质感极高。"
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
      time: "1/1 · 汉南",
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
      time: "1/1 · 梨泰院路36街 26",
      desc: "未来感艺术装置空间，宽松廓形卫衣、联名针织与街头配饰。"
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
      time: "1/1 · 汉南",
      desc: "韩国顶级高质感男女设计师品牌，剪裁极简利落不浮夸。"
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
      desc: "Unpage（언페이지）精品手冲咖啡或 McCoy's 复古木屋奶油拿铁，逛累了喝杯热饮继续走。"
    },
    {
      id: "hannam-bugeoguk",
      name: "汉南明太鱼干汤（术后收官晚餐）",
      en: "Hannam Bugeoguk",
      kr: "한남북엇국",
      lat: 37.53648,
      lng: 127.01180,
      days: ["3"],
      seq: "6",
      major: true,
      category: "food",
      district: "hannam",
      time: "1/1 · 19:30–20:45",
      desc: "Naver 本地人与艺人私藏老店！招牌清汤明太鱼干汤 + 煎牛肉饼（육전），零油烟、不辛辣、极度暖胃，做完皮肤科吃最舒服；同伴想吃西餐可选附近 Downtowner / Buzza Pizza。"
    },

    // === DAY 4: 1/2 SPLIT DEPARTURE & LAST CHANCE ===
    {
      id: "bus-6011-mapo",
      name: "6011 机场大巴站（麻浦区厅 7 号口）",
      en: "Airport Bus 6011 (Mapo-gu Office)",
      kr: "마포구청역 7번출구 6011",
      lat: 37.56091,
      lng: 126.90549,
      days: ["4"],
      seq: "1",
      major: true,
      category: "home",
      district: "hongdae",
      time: "1/2 · 第1批 08:30 / 第2批 11:15",
      desc: "55 分钟直达仁川机场（17,000₩/人），12:30 起飞（第1批 2 人）与 15:00 起飞（第2批 2 人）在家门口上车最省心！"
    },
    {
      id: "mangwon-market",
      name: "望远市场 & 望理团路（第2批早逛）",
      en: "Mangwon Market & Mangridan-gil",
      kr: "망원시장",
      lat: 37.55654,
      lng: 126.90599,
      days: ["4"],
      seq: "2",
      major: true,
      category: "food",
      district: "hongdae",
      time: "1/2 · 09:00–11:10（第2/3批）",
      desc: "离民宿步行 8 分钟！15:00 飞的第 2 批睡到 09:00 退房寄行李后，来吃刀削面、炸鸡丁、鱼饼、可乐饼当早午餐，再顺逛望理团路咖啡店。"
    },
    {
      id: "hongdae-arex",
      name: "弘大入口站 AREX 机场快线 & 寄存柜",
      en: "Hongik Univ. Station AREX",
      kr: "홍대입구역 공항철도",
      lat: 37.55727,
      lng: 126.92382,
      days: ["4"],
      seq: "3",
      major: true,
      category: "home",
      district: "hongdae",
      time: "1/2 · 14:15 第3批直达仁川",
      desc: "17:50 飞的第 3 批（1 人）上午先把行李存进弘大 AREX 寄存柜，轻装补逛至 14:15 取箱直接乘直通机场线（50–55 分钟不堵车）。"
    },
    {
      id: "san-san-gear-hapjeong",
      name: "San San Gear 合井旗舰店",
      en: "San San Gear Flagship Hapjeong",
      kr: "산산기어 합정",
      lat: 37.55134,
      lng: 126.91092,
      days: ["4"],
      seq: "3+",
      major: true,
      category: "menswear",
      district: "hongdae",
      time: "1/2 · 10:30–13:45（第3批）",
      desc: "杨花路 3 街 55，离麻浦民宿打车仅 10 分钟！韩国当红山系机能 Techwear：轻薄防风外套、立体剪裁机能工装裤与斜挎包。"
    },
    {
      id: "thisisneverthat-hongdae",
      name: "Thisisneverthat 弘大旗舰店",
      en: "Thisisneverthat Hongdae",
      kr: "디스이즈네버댓 홍대",
      lat: 37.55362,
      lng: 126.92218,
      days: ["4"],
      category: "menswear",
      district: "hongdae",
      time: "1/2 · 上午补逛（第3批）",
      desc: "美式复古街头卫衣、连帽外套、重磅棉裤与水洗老帽补漏。"
    },
    {
      id: "hapjeongok",
      name: "合井屋 米其林牛骨汤",
      en: "Hapjeongok",
      kr: "합정옥",
      lat: 37.54942,
      lng: 126.91245,
      days: ["4"],
      category: "food",
      district: "hongdae",
      time: "1/2 · 12:30 午餐（第3批）",
      desc: "合井站旁连续多年入选米其林必比登的清炖韩牛牛骨汤（곰탕），温和暖胃，吃完步行去弘大坐 AREX。"
    }
  ];

  // Chronological route lines per day
  const ROUTES = {
    "1": {
      color: "#8b5cf6",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.55573, 126.92384], // Myth Jokbal
        [37.55825, 126.92455]  // Idaejo
      ]
    },
    "2": {
      color: "#c84b31",
      points: [
        [37.56276, 126.90621], // Verdi Stay
        [37.55698, 126.92465], // JUNO HAIR Hongdae
        [37.52845, 127.04145], // Galleria EAST Goyard
        [37.54148, 127.05942], // Musinsa Standard Seongsu
        [37.54318, 127.05292], // Adidas Seongsu
        [37.54421, 127.05438], // Olive Young N Seongsu
        [37.52845, 126.93365], // Yeouido Hangang Park
        [37.56102, 126.98107], // Shinsegae Main
        [37.56487, 126.98173], // Lotte Main
        [37.56688, 126.98965], // Yangmiok Euljiro
        [37.56985, 126.98361], // Bosingak
        [37.56276, 126.90621]  // Back to Verdi Stay
      ],
      walkLoops: [
        {
          label: "圣水洞演武场路 3h 步行扫街圈",
          points: [
            [37.54148, 127.05942],
            [37.54265, 127.05875],
            [37.54255, 127.05768],
            [37.54182, 127.05646],
            [37.54215, 127.05545],
            [37.54242, 127.05408],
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
        [37.57803, 126.97292], // GRANHAND Seochon
        [37.57768, 126.97071], // Tosokchon
        [37.57593, 126.97682], // Gyeongbokgung
        [37.55717, 127.00773], // Shilla Duty Free
        [37.53864, 127.00170], // Alo Hannam
        [37.53626, 127.00034], // Nonfiction
        [37.53562, 127.00067], // Mardi
        [37.53648, 127.01180], // Hannam Bugeoguk
        [37.56276, 126.90621]  // Line 6 back to Verdi Stay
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
        [37.55134, 126.91092], // San San Gear Hapjeong
        [37.54942, 126.91245], // Hapjeongok
        [37.55727, 126.92382]  // Hongdae AREX
      ]
    }
  };

  const DAYS = [
    {
      day: "1",
      dateLabel: "Day 1 · 12 月 30 日（周三）",
      title: "晚间落地仁川 → 麻浦入住 → 弘大深夜暖胃热食",
      logic: "20:30 落地后出关进城约 22:15 到民宿，当天不排景点购物，仅用 9 座接机专车安顿行李后，错峰去弘大吃一顿零油烟暖胃夜宵（猪蹄 / 土豆汤 / 汤饭）。",
      image: "assets/hero-seoul-winter.svg",
      districtZoom: "hongdae",
      slots: [
        {
          time: "20:30–22:15",
          transit: "1 辆 9 座商务接机专车（装 5 人+5 箱，约 50 分钟直达楼下）",
          title: "仁川机场接机 → Verdi Stay 办理入住",
          text: "因为 5 人同航班且行李箱多（7 座车放不下），去程务必提前预订 1 辆 Hyundai Staria 级别 9 座专车点对点送至麻浦区厅民宿楼下。",
          placeIds: ["verdi-stay"]
        },
        {
          time: "22:30–24:00",
          transit: "叫 1 辆 Kakao T Venti 或 2 辆普通车（2+3人）去弘大约 10 分钟",
          title: "弘大深夜热食（非烤肉，3 选 1）",
          text: "推荐避开烤肉店留到跨年夜！22:30 后错峰吃 Myth 猪脚小姐（送热辣刀削面）、24 小时营业的二代祖马铃薯排骨汤，或有中文平板点餐的保承会馆猪肉汤饭。",
          placeIds: ["myth-jokbal", "idaejo-gamjatang", "boseung-hoegwan"]
        }
      ]
    },
    {
      day: "2",
      dateLabel: "Day 2 · 12 月 31 日（周四·非元旦工作日）",
      title: "弘大剪发/延南早咖啡 → 江南 Goyard → 圣水洞 3h → 汝矣岛日落泡面 → 明洞+跨年烤肉",
      logic: "全部百货与街区店在 12/31 正常营业且有年末折扣。清晨 1+4 双线后直冲江南碰 Goyard 狗牙包，午后连逛圣水 3 小时买齐男女装与 Olive Young N，16:00 赶在 17:15 日落亮灯吃汉江泡面，17:35 明洞免税+灯光秀+M-Plaza DIY，20:00 乙支路唯一烤肉大餐接跨年。",
      image: "assets/seongsu-street.svg",
      districtZoom: "seongsu",
      slots: [
        {
          time: "09:30–10:45",
          transit: "民宿叫 Venti / 2 辆普通车至弘大约 10 分钟",
          title: "【方案 3】1 人弘大剪发 + 4 人延南洞早咖啡 & 先逛 Olive Young",
          dualTrack: [
            { who: "✂️ 剪发 1 人组", what: "提前预约 09:30 开门第一批 JUNO HAIR 弘大入口店（或 NaNalog / AARKIN），带好 3–5 张参考图。" },
            { who: "☕ 另外 4 人组", what: "弘大服装店 11:00 才开，先步行逛延南洞 Travel Maker / Randy's Donuts / Tailor Coffee，10:00 逛 JUNO 旁 Olive Young 弘大 Town 店，10:45 弘大站汇合。" }
          ],
          placeIds: ["juno-hair-hongdae", "nanalog-hongdae", "travel-maker", "randys-donuts", "tailor-coffee", "oliveyoung-hongdae-town"]
        },
        {
          time: "11:15–12:15",
          transit: "5 人叫 1 辆 Venti 或 2 辆普通车走江边北路至江南约 30 分钟",
          title: "江南 Galleria 名品馆 EAST 1F · Goyard 狗牙包",
          text: "明洞百货与现代百货汝矣岛均无 Goyard！首选货最全、可拿色卡挑选的 Galleria EAST 1F，备选新世界江南与现代贸易中心。务必带实体护照原件现场退税（约 6%–7%）。",
          placeIds: ["galleria-east", "shinsegae-gangnam", "hyundai-trade-center"]
        },
        {
          time: "12:30–15:30",
          transit: "过圣水大桥仅 12–15 分钟（约 8,000–10,000₩）",
          title: "圣水洞 3 小时一条线买齐男女装 / 潮框 / Olive Young N",
          text: "沿演武场路顺走不走回头路：Musinsa 大林仓库与基础馆 → EQL → SATUR / COOR / Yeseyesee / Matin Kim / Stand Oil（实店在圣水！）→ Adidas 三叶草 → Blue Elephant 蓝象眼镜 → NYUNYU → Olive Young N 圣水（5 层最大，买齐 1/1 术后修护与护肤品），顺手啃自然岛盐面包。",
          placeIds: ["musinsa-standard-seongsu", "musinsa-daerim", "eql-seongsu", "satur-seongsu", "coor-seongsu", "yeseyesee-seongsu", "matin-kim-seongsu", "stand-oil-seongsu", "adidas-seongsu", "blue-elephant-seongsu", "nyunyu-seongsu", "oliveyoung-n-seongsu", "tamburins-seongsu", "jayeondo-salt-bread"]
        },
        {
          time: "16:00–17:15",
          transit: "圣水叫 Venti 或 2 辆车走奥林匹克大道至汝矣岛约 25–30 分钟",
          title: "汝矣岛汉江公园：日落蓝调 + 亮灯夜景吃自动煮面",
          imageInline: "assets/hangang-ramyeon.svg",
          text: "12 月底首尔 17:15–17:20 就天黑亮灯，16:00 到刚好一次看尽日落与大桥亮灯，且距 20:00 烤肉有近 3 小时不顶胃。",
          warn: "术后前置提醒：明天做皮肤科的 4 人少喝高钠泡面浓汤，晚上多喝温水，避免次日面部水肿。",
          placeIds: ["yeouido-hangang"]
        },
        {
          time: "17:35–19:45",
          transit: "汝矣岛叫车至明洞约 20 分钟；明洞商圈内全步行",
          title: "明洞免税店（20:00闭店）+ 新世界灯光秀 + Adidas M-Plaza DIY",
          imageInline: "assets/myeongdong-nye.svg",
          text: "先看新世界百货巨幕灯光秀！进乐天免税 10F / 新世界免税买全城最便宜的 Gentle Monster，试喷 Le Labo/Byredo/Diptyque 后请当晚直接在 App 下单锁货；并逛乐天 Alo 专柜、Marithé、北面韩国白标与 Adidas 明洞店（명동8길 27 M-Plaza）做 Made For You 首尔徽章定制。",
          warn: "线上免税下单时限提醒：一般须起飞前 48 小时完成下单！1/2 中午 12:30 起飞的 2 人务必在今晚（12/31）结清；仅乐天 Same Day Pickup 商品支持起飞前 3 小时下单。",
          placeIds: ["shinsegae-main", "lotte-main", "adidas-myeongdong", "davich-myeongdong"]
        },
        {
          time: "20:00–22:00",
          transit: "从明洞步行 8–10 分钟至乙支路（去 Obaltan 打车 5 分钟）",
          title: "跨年晚餐：全程唯一一顿【正常韩牛 + 烤牛肠】烤肉大餐",
          text: "一桌同时满足吃肉党与内脏党：40 年胡同老店友一家（우일집）、炭火顶流良味屋 乙支路总店（양미옥，建议 CatchTable 预订），或排烟极好全程代烤的 Obaltan（오발탄）。",
          warn: "重要禁忌：明天 1/1 要做清醒表麻皮肤科的 4 人，今晚放心吃肉吃肠，但尽量不要喝酒，以免降低表麻药效！",
          placeIds: ["woohiljib", "yangmiok-euljiro", "obaltan-chungmuro"]
        },
        {
          time: "22:00–00:30",
          transit: "零点建议步行至光化门/市厅站乘地铁延长班次，或双手机叫 2 辆普通车（2+3）回麻浦",
          title: "跨年倒数：普信阁敲钟 / DDP 光影 / 延南洞暖馆",
          text: "吃完烤肉直接接跨年，少在零下寒风干等；不要熬太晚，1/1 早上务必吃点早餐再出发去皮肤科。",
          placeIds: ["bosingak", "ddp-nye"]
        }
      ]
    },
    {
      day: "3",
      dateLabel: "Day 3 · 1 月 1 日（周五·韩国元旦 신정）",
      title: "10:00 皮肤科 4+1 双线 → 参鸡汤 → 景福宫 → 新罗免税店 → 汉南洞顺坡 → 术后清淡晚餐",
      logic: "全面核实 1/1 营业地点：延世路皮肤科（4 人）与西村北村（1 人）同片区零浪费；⚠️ 4 人皮肤科实际约需 6 小时（至 16:00–18:00），请提前确认能否并行，并根据结束时间灵活调整参鸡汤、景福宫（16:00 截入）与汉南洞顺坡顺序。",
      image: "assets/gyeongbokgung-winter.svg",
      districtZoom: "jongno",
      slots: [
        {
          time: "10:00–16:00/18:00",
          transit: "麻浦出发叫 Venti / 2 辆车约 25 分钟（元旦上午不堵车）",
          title: "【双线并行】4 人延世路皮肤科 + 1 人西村香氛与北村三清洞",
          dualTrack: [
            { who: "💉 皮肤科 4 人组（官方微信 Yonseiro_Clinic）", what: "延世路皮肤科（연세로의료의원，1/1 营业）。1 对 1 面诊 + 清醒表麻 45–50 分钟 + 美版超声刀 2 代 + Potenza 乔雅露蓝瓶 + LDM + 退税单。" },
            { who: "🌿 自由慢逛 1 人", what: "步行逛西村 GRANHAND（免费印名字麻布香包必买）→ 北村韩屋村 → 三清洞暖和咖啡馆；避开排 1 小时的益善洞。" }
          ],
          warn: "重要时间预警：4 人 10:00–14:30 窗口偏紧，实际可能需约 6 小时（至 16:00–18:00）！务必提前加微信 Yonseiro_Clinic（WhatsApp +82-10-9509-7014）确认 4 人能否并行施术，避免大幅挤压午饭与汉南洞行程。",
          placeIds: ["yonseiro-clinic", "granhand-seochon", "bukchon-samcheong"]
        },
        {
          time: "14:30 后视诊所进度",
          transit: "诊所步行或短途打车 5–10 分钟（4 人正好 1 辆普通车）",
          title: "五人汇合：术后友好暖胃午餐（不辣无油烟）",
          text: "首选紧邻景福宫的土俗村参鸡汤（토속촌 삼계탕），或光化门长寿参鸡汤（장수삼계탕）、北村入口米其林大瓦房酱蟹（큰기와집）。若皮肤科至傍晚结束，可与晚餐合并直接去汉南或就近用餐。",
          placeIds: ["tosokchon", "jangsu-samgyetang", "keunkiwajip"]
        },
        {
          time: "15:25–16:05",
          transit: "从土俗村步行 5 分钟即达景福宫入口",
          title: "景福宫中轴线快逛（严格 16:00 停止入场！）",
          warn: "硬性截止线：景福宫冬季 16:00 停止售票入场！走光化门→兴礼门→勤政殿→庆会楼 35 分钟打卡即出；若皮肤科拖过 15:50 则拍光化门外观后直接去新罗免税店。",
          placeIds: ["gyeongbokgung"]
        },
        {
          time: "16:20–17:20",
          transit: "景福宫叫 Venti / 2 辆车至新罗免税店约 12–15 分钟",
          title: "线下逛新罗免税店首尔店（1/1 全年无休至 20:00）",
          text: "位置正好卡在景福宫与汉南洞中间，完全不走回头路！比明洞店宽敞好逛。下出租车前一定要向司机拿纸质小票，进 1F 服务台可兑换代金券！",
          placeIds: ["shilla-duty-free"]
        },
        {
          time: "17:30–19:30",
          transit: "新罗过南山隧道叫车直达 Alo 汉南仅约 8–10 分钟",
          title: "汉南洞顺坡慢逛（已剔除 4 家不存在/闭店品牌，标红 4 家需核实）",
          imageInline: "assets/hannam-boutique.svg",
          text: "从汉江镇站 Alo 汉南（1F+B1 无咖啡）顺坡往下逛：Mardi Mercredi（标红） / Depound / Grove / OPEN YY（标红）→ Brown Yard / ADER ERROR / Recto → EMIS / R&R / Awesome Needs → NONFICTION（标红） / BORNTOSTANDOUT（标红） / TAMBURINS → McCoy's / Unpage。⚠️ Stand Oil、PESADE、CAYL、Wooyoungmi 经核实汉南无店/已闭店，已移至「待核对」。",
          warn: "1/1 元旦闭店风险（已在下方标红）：Mardi Mercredi、OPEN YY、Nonfiction、BORNTOSTANDOUT 出发前务必先在 Naver Map 核对营业状态！",
          placeIds: ["alo-hannam", "nonfiction-hannam", "borntostandout-hannam", "tamburins-hannam", "mardi-hannam", "depound-hannam", "grove-hannam", "open-yy-hannam", "emis-hannam", "rest-recreation-hannam", "awesome-needs-hannam", "brown-yard-hannam", "ader-error-hannam", "recto-hannam", "mccoys-unpage"]
        },
        {
          time: "19:30–20:45",
          transit: "汉南洞商圈步行即达；回民宿坐地铁 6 号线汉江镇站一线直达麻浦区厅站（25 分钟）",
          title: "术后友好收官晚餐：汉南明太鱼干汤 → 6 号线直达回民宿",
          text: "强推汉南明太鱼干汤（한남북엇국），招牌清汤+煎牛肉饼零油烟极暖胃。回民宿后把 >100ml 液体装箱托运，做好 4 人术后修护；线上免税店请记住一般须起飞前 48 小时下单，仅乐天 Same Day Pickup 商品支持起飞前 3 小时下单！",
          placeIds: ["hannam-bugeoguk", "verdi-stay"]
        }
      ]
    },
    {
      day: "4",
      dateLabel: "Day 4 · 1 月 2 日（周六·三批次分批返程）",
      title: "三批次轻松离境：早班直奔机场 · 中午望远市场 · 下午合井弘大补逛",
      logic: "周六全首尔正常营业且三批错峰，不用订 9 座送机车！第 2 批多出 2.5 小时逛家门口望远市场，第 3 批多出 5 小时深度补逛合井 San San Gear 与弘大后坐 AREX 机场快线直达仁川。",
      image: "assets/hero-seoul-winter.svg",
      districtZoom: "hongdae",
      slots: [
        {
          time: "08:30 起陆续出发",
          transit: "6011 机场大巴（麻浦区厅 7 号口）/ 普通出租车 / 弘大 AREX",
          title: "按航班批次退房、存箱、补逛并各自赴仁川机场",
          text: "第 1 批（2 人 12:30 飞）08:30 出发；第 2 批（2 人 15:00 飞）09:00 退房后逛望远市场与望理团路，11:15 出发；第 3 批（1 人 17:50 飞）寄行李于弘大 AREX 柜，逛合井 San San Gear + 弘大 + 吃米其林合井屋牛骨汤，14:15 乘 AREX 机场快线直达航站楼。",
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
      leave: "建议 08:30–08:45 从民宿出发",
      bullets: [
        "07:45 起床洗漱，皮肤科术后涂足修护霜 + 温和防晒，随身带面霜小样应对机舱干燥。",
        "楼下 CU 买早餐后，步行至麻浦区厅站 7 号口乘 6011 路机场大巴（约 55 分，17,000₩/人）或叫 1 辆普通出租车（约 6.5–7.5 万₩）。",
        "⚠️ 线上免税店一般须起飞前 48 小时下单（12/31 中午即截止）！仅乐天 Same Day Pickup 商品支持起飞前 3 小时下单。"
      ],
      focusId: "bus-6011-mapo"
    },
    {
      badge: "第 2 批 · 2 人",
      cls: "b2",
      flight: "15:00 起飞",
      leave: "最晚 11:15–11:30 从民宿出发",
      bullets: [
        "多出 2.5 小时完整早晨（09:00–11:15），就在家门口零折腾！",
        "睡到 09:00 退房并将行李暂存麻浦区厅站或弘大站寄存柜，步行逛望远市场（망원시장）+ 望理团路（망리단길）：吃刀削面、炸鸡丁、鱼饼、可乐饼当早午餐。",
        "11:15 在麻浦区厅站乘 6011 机场大巴或打 1 辆普通车赴仁川（约 55 分钟）；线上免税建议 12/31 晚前全部买齐。"
      ],
      focusId: "mangwon-market"
    },
    {
      badge: "第 3 批 · 1 人",
      cls: "b3",
      flight: "17:50 起飞",
      leave: "最晚 14:00–14:15 从弘大出发",
      bullets: [
        "多出 5 小时黄金半天（09:00–14:00）！先将行李存进弘大入口站 AREX 寄存柜。",
        "10:30–13:45 补逛：去合井 San San Gear（산산기어）旗舰店、弘大 Thisisneverthat、延南洞买手店，中午吃米其林牛骨汤合井屋（합정옥）；也可上午先陪第 2 批逛望远市场。",
        "14:15 在弘大入口站取行李直接换乘 AREX 机场快线直达仁川航站楼（约 50–55 分钟，完全不堵车）。"
      ],
      focusId: "hongdae-arex"
    }
  ];

  const SHOPPING_GUIDE = [
    {
      id: "menswear",
      label: "1. 休闲男装（不正式）",
      intro: "全部围绕街头、山系机能与宽松日常，避开商务正装。（CAYL 与 Wooyoungmi 汉南店经核实不存在/已闭店，已移至待核对。）",
      items: [
        { name: "Thisisneverthat", kr: "디스이즈네버댓", desc: "美式复古街头：宽松 Logo 卫衣、连帽外套、重磅棉裤、水洗老帽。", where: "12/31 圣水/明洞 · 1/2 弘大", focusId: "thisisneverthat-hongdae" },
        { name: "San San Gear", kr: "산산기어", desc: "当红山系机能 Techwear：轻薄防风外套、立体剪裁机能工装裤、斜挎包。", where: "1/2 合井旗舰店（距民宿10分）", focusId: "san-san-gear-hapjeong" },
        { name: "ADER ERROR / Recto / Brown Yard", kr: "아더에러 / 렉토 / 브라운야드", desc: "汉南洞核心仍在营的高质感男装：艺术廓形街头装、极简设计师剪裁与工装休闲。", where: "1/1 汉南洞顺坡路线", focusId: "ader-error-hannam" },
        { name: "SATUR / COOR / Yeseyesee", kr: "세터 / 쿠어 / 예스아이씨", desc: "撞色针织衫、极简剪裁轮廓男装、宽松拼色夹克与阔腿工装裤。", where: "12/31 圣水洞演武场路", focusId: "satur-seongsu" },
        { name: "The North Face White Label", kr: "노스페이스 화이트라벨", desc: "韩国限定白标（国内买不到）：限定羽绒服、抓绒外套、轻便斜挎包。", where: "12/31 明洞乐天百货（可退税）", focusId: "lotte-main" },
        { name: "Musinsa Standard", kr: "무신사 스탠다드", desc: "高性价比基础款：宽松神裤（牛仔/工装/卫裤）、重磅卫衣。", where: "12/31 圣水旗舰店", focusId: "musinsa-standard-seongsu" }
      ]
    },
    {
      id: "womens",
      label: "2. 女装 · 包袋 · Alo · Adidas · Goyard",
      intro: "已更正：Alo 汉南为 1F+B1 无咖啡；Adidas 明洞地址为 명동8길 27 (M-Plaza)；Stand Oil 旗舰店在圣水洞。",
      items: [
        { name: "Goyard（狗牙包）", kr: "고야드", desc: "Saint Louis 托特、Hobo 流浪包、Anjou Mini；特殊色如盲盒。带实体护照退税约 6%–7%。", where: "12/31 江南 Galleria EAST 1F", focusId: "galleria-east" },
        { name: "Alo Yoga（汉南 1F+B1 无咖啡）", kr: "알로 한남", desc: "Airbrush / Airlift 紧身裤、Accolade 卫衣套装、云朵托特包；汉南店为 1F+B1 无咖啡区（4层带咖啡的是岛山店）。", where: "1/1 汉南 · 12/31 乐天", focusId: "alo-hannam" },
        { name: "Adidas 圣水 + 明洞 M-Plaza DIY", kr: "아디다스 브랜드 플래그십 서울", desc: "圣水看 Samba/Gazelle 配色；明洞旗舰店（已更正地址 명동8길 27 M-Plaza）做 Made For You 首尔徽章 DIY 定制。", where: "12/31 圣水 & 明洞 M-Plaza", focusId: "adidas-myeongdong" },
        { name: "Matin Kim / NYUNYU", kr: "마뗑킴 / 뉴뉴", desc: "Matin Kim 金属铁牌抓皱包与针织冷帽；NYUNYU 1–2 万₩平价饰品发夹。", where: "12/31 圣水洞", focusId: "matin-kim-seongsu" },
        { name: "Stand Oil（实店在圣水）", kr: "스탠드오일 성수", desc: "Butter 奶油包、Chubby Bag（已核实汉南无此店，实体旗舰店在圣水演武场 11 街 19）。", where: "12/31 圣水洞演武场11街", focusId: "stand-oil-seongsu" },
        { name: "Mardi / Depound / Grove / OPEN YY", kr: "마르디 / 드파운드 / 오픈와이와이", desc: "⚠️ 其中 Mardi Mercredi 与 OPEN YY 1/1 元旦有闭店风险，出发前务必先在 Naver Map 核实营业。", where: "1/1 汉南洞顺坡路线", focusId: "mardi-hannam" }
      ]
    },
    {
      id: "caps",
      label: "3. 显脸小鸭舌帽 / 棒球帽",
      intro: "按帽深与面型修饰力精选，1/1 皮肤科做完后 4 人可直接戴上物理防晒！",
      items: [
        { name: "EMIS", kr: "이미스", desc: "显脸小断层第一！帽深够深、帽檐向下收拢最遮宽颧骨（水洗做旧款/灯芯绒款；勿机洗）。", where: "1/1 汉南 · 12/31 乐天", focusId: "emis-hannam" },
        { name: "Rest & Recreation (R&R)", kr: "레스트앤레크리에이션", desc: "中性偏深且面料硬挺，最撑高颅顶、男女通吃。", where: "1/1 汉南洞", focusId: "rest-recreation-hannam" },
        { name: "SATUR", kr: "세터", desc: "对大头围与方圆脸最友好，低饱和复古配色极其耐看。", where: "12/31 圣水洞", focusId: "satur-seongsu" },
        { name: "Awesome Needs", kr: "어썸니즈", desc: "韩国专业帽饰品牌，秋冬毛呢与灯芯绒款质感极高。", where: "1/1 汉南洞", focusId: "awesome-needs-hannam" }
      ]
    },
    {
      id: "eyewear",
      label: "4. 眼镜（免税店 + 潮框必试型号）",
      intro: "已去掉老旧的南大门眼镜街，集中去明洞免税买 GM、去圣水买平价潮框。",
      items: [
        { name: "Gentle Monster（明洞/新罗免税）", kr: "젠틀몬스터", desc: "全城最便宜在免税店！必试 HER / HEIZER 大方框、LILIT / FRIDA 微猫眼、Titanium 无框系列。", where: "12/31 乐天10F · 1/1 新罗", focusId: "lotte-main" },
        { name: "Blue Elephant 蓝象", kr: "블루엘리펀트", desc: "约 250–300 元高颜值平替！必试 RANGER（百搭方圆框）、PANA / BRANDON（大墨镜）、ZED。", where: "12/31 圣水旗舰店", focusId: "blue-elephant-seongsu" },
        { name: "Carin", kr: "카린", desc: "极轻小脸鼻梁零压迫神器：推荐 KIRSTEN 细金属通勤框、AUSTIN。", where: "12/31 百货/买手集合店", focusId: "shinsegae-main" },
        { name: "Davich Optical 达美奇", kr: "다비치안경 명동", desc: "如需现场配近视镜片（30–60 分钟可取），记得先确认框+片总价。", where: "12/31 明洞店", focusId: "davich-myeongdong" }
      ]
    },
    {
      id: "oliveyoung",
      label: "5. Olive Young 全维度扫货清单",
      intro: "认准黄标 1+1，满 15,000₩ 带实体护照直接现场免税。主力放在 12/31 圣水 5 层最大旗舰店买齐！",
      items: [
        { name: "术后修护 & 基础护肤", kr: "올리브영N 성수", desc: "S.NATURE 角鲨烷保湿霜、Torriden 5D 玻尿酸、Round Lab 白桦树防晒、Rejuran/Anua PDRN 安瓶、Mediheal 棉片、ilso 黑头液。", where: "12/31 圣水 N（1/1 术后可用）", focusId: "oliveyoung-n-seongsu" },
        { name: "进阶护肤 & 男士专线", desc: "Biodance 胶原过夜果冻面膜、BRING GREEN / BIOHEAL BOH Men 男士清爽水乳；⚠️ VT 微晶精华带回国恢复 2 周后再用。", kr: "올리브영 홍대 타운", where: "12/31 圣水 N / 弘大 Town", focusId: "oliveyoung-hongdae-town" },
        { name: "护唇 / 身体 / 护发", kr: "롱테이크 / 어노브", desc: "Torriden 黄管护唇精华、ILLIYOON 神经酰胺身体乳、Longtake 檀香护发油、UNOVE 发膜、Lador 蓝瓶、LABO-H 男士防脱洗发水。", where: "Olive Young 全门店", focusId: "oliveyoung-n-seongsu" },
        { name: "口腔 / 零食 / 暴走救星", kr: "딜라이트 프로젝트", desc: "VUSSEN 美白牙膏、Euthymol 牙膏、Garglin 口喷、Delight Project 贝果脆片、grn+ 南瓜汁、CENSIAN 小腿压力袜。", where: "Olive Young 全门店", focusId: "oliveyoung-n-seongsu" }
      ]
    },
    {
      id: "perfume",
      label: "6. 香水（大牌省钱 + 本土香氛伴手礼）",
      intro: "⚠️ 线上免税店一般须起飞前 48 小时下单（仅乐天 Same Day Pickup 支持起飞前 3 小时），试香后尽快锁货！汉南 PESADE 已核实不存在/闭店已移除。",
      items: [
        { name: "Le Labo / Byredo / Diptyque", kr: "롯데·신라면세점", desc: "专柜试香后在 App 5–7 折下单（首尔限定 Citron 28 仅专柜原价有售）。1/2 12:30 飞的 2 人务必在 12/31 前下单以免超 48h 时限！", where: "12/31 明洞 · 1/1 新罗", focusId: "shilla-duty-free" },
        { name: "GRANHAND（西村）", kr: "그랑핸드 서촌", desc: "伴手礼性价比第一！必买可免费现场印名字的麻布挂袋香包，推 Marine Orchid、Susie Salmon。", where: "1/1 上午西村（1人代买全团）", focusId: "granhand-seochon" },
        { name: "NONFICTION（汉南 · ⚠️ 元旦标红）", kr: "논픽션 한남", desc: "Gentle Night、Santal Cream 护手霜与沐浴露极体面；⚠️ 1/1 有闭店风险，出发前先查 Naver Map。", where: "1/1 汉南香氛街", focusId: "nonfiction-hannam" },
        { name: "BORNTOSTANDOUT（⚠️ 标红） / TAMBURINS", kr: "본투스탠드아웃 / 탬버린즈", desc: "Dirty Rice 脏米奶木香留香天花板；⚠️ BORNTOSTANDOUT 1/1 有闭店风险需核实；TAMBURINS 圣水与汉南均可选购。", where: "1/1 汉南 · 12/31 圣水", focusId: "borntostandout-hannam" }
      ]
    },
    {
      id: "howto",
      label: "7. 冬季汉江泡面 & 弘大剪发实操",
      intro: "照着以下 4 步做，零下冬季吃汉江泡面与韩式沙龙剪发绝不翻车。",
      items: [
        { name: "汉江泡面 4 步不翻车", kr: "여의도한강공원 CU/GS25", desc: "① 买袋装泡面换专用厚纸碗 + 鸡蛋泡菜饭团；② 调料粉务必撒在面饼上方（别倒碗底会烧焦）；③ 扫条码放加热板按 Start；④ 倒数 1 分钟打蛋。剩汤倒进专用废汤桶（잔류통）。", where: "12/31 16:00 汝矣岛汉江公园", focusId: "yeouido-hangang" },
        { name: "冬季防寒管理", kr: "한강 반실내 방풍텐트", desc: "江边仅半户外防风棚+电暖器，寒流会透风。穿羽绒服戴帽子手套带暖宝宝，17:15 看完亮灯即撤。", where: "12/31 汝矣岛汉江公园", focusId: "yeouido-hangang" },
        { name: "弘大剪发预约与沟通", kr: "준오헤어 / 나나로그", desc: "最省心是在 Klook/KKday 搜 JUNO HAIR 中文约 12/31 09:30，或 IG DM 约 NaNalog。带 3–5 张正侧面发型图 + 用 Papago 写明细节（如勿打太薄/保留空气感）。", where: "12/31 09:30 弘大", focusId: "juno-hair-hongdae" }
      ]
    }
  ];

  const CHECKLIST = [
    {
      title: "出发前立刻预订与 App（5 件事）",
      items: [
        { id: "pre-1", text: "加官方微信 Yonseiro_Clinic（非 Yonseiro，WhatsApp +82-10-9509-7014）约 1/1 10:00 四人皮肤科，并确认能否并行施术（实际可能需约 6 小时至 16:00–18:00）" },
        { id: "pre-2", text: "Klook/KKday 或 IG DM 预约 12/31 09:30 弘大 JUNO HAIR / NaNalog（1 人剪发）" },
        { id: "pre-3", text: "预订 12/30 晚仁川接机 1 辆 9 座商务专车（5 人+5 箱直达 Verdi Stay）" },
        { id: "pre-4", text: "CatchTable Global 预订 12/31 20:00 良味屋/Obaltan 5 人跨年烤肉桌" },
        { id: "pre-5", text: "装好 Naver Map、Papago、CatchTable、免税店 App，且至少 2 部手机装好绑定好 Uber/Kakao T" }
      ]
    },
    {
      title: "每天证件、退税与 48h 免税截止",
      items: [
        { id: "tax-1", text: "实体护照原件每天随身带（Goyard / 百货 / Olive Young 满 15,000₩ 现场免税）" },
        { id: "tax-2", text: "1/1 去新罗免税店下出租车前向司机要纸质小票（去 1F 服务台换代金券）" },
        { id: "tax-3", text: "⚠️ 线上免税一般须起飞前 48h 下单！1/2 12:30 起飞的 2 人务必在 12/31 前结清（仅乐天 Same Day Pickup 支持起飞前 3h 下单）" },
        { id: "tax-4", text: "市内/汉南买的 >100ml 香水与大瓶洗护 1/1 晚全部装入托运行李" },
        { id: "tax-5", text: "1/1 出发前务必在 Naver Map 核对 4 家标红店（Mardi/OPEN YY/Nonfiction/BORNTOSTANDOUT）及灰色图钉具体门牌" }
      ]
    },
    {
      title: "4 人皮肤科术前术后 24 小时护理",
      items: [
        { id: "skin-1", text: "12/31 吃汉江泡面少喝浓汤、多喝温水，避免 1/1 早面部水肿影响面诊" },
        { id: "skin-2", text: "12/31 晚烤肉大餐放心吃肉吃肠，但 4 人尽量不饮酒（避免降低 1/1 清醒表麻药效）" },
        { id: "skin-3", text: "1/1 早上吃饱早餐后再进皮肤科，避免空腹低血糖放大痛感" },
        { id: "skin-4", text: "1/1 晚清水轻拍洁面 → 医用无菌面膜 15 分钟 → 厚涂 S.NATURE / 适乐肤等神经酰胺修护霜" },
        { id: "skin-5", text: "术后当晚禁汗蒸/热水澡/辛辣/酒/酸类/VT 微晶精华；1/2 戴帽口罩物理防晒并随身带面霜小样登机" }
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
