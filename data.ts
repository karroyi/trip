import { ActivityType, DayPlan } from './types';

export const ITINERARY_DATA: DayPlan[] = [
  {
    day: 1,
    date: "2.18",
    title: "深圳 → 韶关",
    description: "丹霞奇景 · 阳元石 · 锦江游船",
    icon: "🚗",
    items: [
      {
        id: "d1-1",
        time: "07:30-07:45",
        activity: "深圳出发，加满油",
        type: ActivityType.Travel,
        parking: "自家车位",
        location: { lat: 22.5431, lng: 114.0579 },
        locationName: "深圳",
        note: "走广深高速转京港澳高速，导航丹霞山景区南门。丹霞山门票48小时有效。"
      },
      {
        id: "d1-2",
        time: "11:30-12:00",
        activity: "抵达丹霞山南门，办理入住",
        type: ActivityType.Hotel,
        parking: "丹霞山南门停车场（免费）",
        location: { lat: 25.0125, lng: 113.7335 },
        locationName: "丹霞山南门",
        parkingLocation: { lat: 25.0125, lng: 113.7335 },
        note: "民宿步行5分钟到景区入口。建议先去游客中心取地图。"
      },
      {
        id: "d1-3",
        time: "12:00-13:00",
        activity: "午餐：丹霞农家菜（南门总店）",
        type: ActivityType.Food,
        parking: "丹霞山南门停车场（免费）",
        location: { lat: 25.0128, lng: 113.7338 },
        locationName: "丹霞农家菜",
        note: "点酿豆腐、山坑鱼（免辣）。人均40元，儿童送蒸蛋。"
      },
      {
        id: "d1-4",
        time: "13:30-15:00",
        activity: "游玩：阳元石景区",
        type: ActivityType.Sightseeing,
        parking: "景区内观光车换乘点（免费）",
        backup: "韶关市博物馆",
        location: { lat: 25.0232, lng: 113.7226 },
        locationName: "阳元石观景台",
        note: "步行至观景台，讲解丹霞地貌。台阶平缓，全程1.5km。"
      },
      {
        id: "d1-5",
        time: "15:30-17:00",
        activity: "体验：锦江游船",
        type: ActivityType.Activity,
        parking: "游船码头停车场（免费）",
        backup: "丹霞山地质博物馆",
        location: { lat: 25.0160, lng: 113.7380 },
        locationName: "锦江游船码头",
        note: "15:30班次（需提前预约）。船上风大，给孩子穿外套。"
      },
      {
        id: "d1-6",
        time: "17:30-18:30",
        activity: "晚餐：湘妹子菜馆（丹霞山店）",
        type: ActivityType.Food,
        note: "晚上早点休息，避免孩子疲劳。"
      }
    ]
  },
  {
    day: 2,
    date: "2.19",
    title: "韶关 → 郴州",
    description: "仙境湖光 · 龙景峡谷 · 白廊骑行",
    icon: "🌫️",
    items: [
      {
        id: "d2-1",
        time: "08:00-08:15",
        activity: "出发前往东江湖",
        type: ActivityType.Travel,
        note: "导航东江湖游客中心。全程180km/2.5h，走武深高速。"
      },
      {
        id: "d2-2",
        time: "10:30-11:00",
        activity: "抵达游客中心，寄存行李",
        type: ActivityType.Rest,
        parking: "东江湖游客中心停车场（收费10元/天）",
        location: { lat: 25.8821, lng: 113.3130 },
        locationName: "东江湖游客中心",
        parkingLocation: { lat: 25.8825, lng: 113.3135 },
        note: "先玩景区，下午再去酒店（资兴市）。注意：雾漫小东江最佳时间是清晨（次日如早起可看）。"
      },
      {
        id: "d2-3",
        time: "11:00-12:30",
        activity: "游玩：龙景峡谷",
        type: ActivityType.Sightseeing,
        parking: "景区内停车场（免费换乘）",
        backup: "白廊景区环湖骑行",
        location: { lat: 25.8650, lng: 113.3000 },
        locationName: "龙景峡谷",
        note: "徒步看9级瀑布，走亲水步道。全程1.5km，平缓无陡坡。"
      },
      {
        id: "d2-4",
        time: "12:30-13:30",
        activity: "午餐：华兰家柴火鱼",
        type: ActivityType.Food,
        parking: "游客中心停车场",
        location: { lat: 25.8810, lng: 113.3140 },
        locationName: "华兰家柴火鱼",
        note: "吃柴火鱼（微辣）。人均25元，鱼粉可做不辣版。"
      },
      {
        id: "d2-5",
        time: "14:00-15:30",
        activity: "游玩：白廊景区骑行",
        type: ActivityType.Activity,
        parking: "白廊景区停车场（免费）",
        backup: "东江文化博览馆",
        location: { lat: 25.8236, lng: 113.3089 },
        locationName: "白廊景区",
        note: "租亲子自行车环湖骑行。骑行1小时即可，避免孩子累。"
      },
      {
        id: "d2-6",
        time: "16:00-17:30",
        activity: "前往资兴市酒店办理入住",
        type: ActivityType.Hotel,
        parking: "酒店停车场（免费）",
        location: { lat: 25.9678, lng: 113.2355 },
        locationName: "资兴市区",
        note: "酒店选资兴市区，方便晚餐。"
      },
      {
        id: "d2-7",
        time: "18:00-19:00",
        activity: "晚餐：醉美东江·三文鱼",
        type: ActivityType.Food,
        note: "一鱼三吃。给孩子吃清蒸部分，刺少。"
      }
    ]
  },
  {
    day: 3,
    date: "2.20",
    title: "郴州 → 衡山",
    description: "南岳祈福 · 航天体验",
    icon: "🙏",
    items: [
      {
        id: "d3-1",
        time: "08:30-08:45",
        activity: "出发前往南岳大庙",
        type: ActivityType.Travel,
        note: "导航南岳大庙正门。全程230km/3h，走京港澳高速。"
      },
      {
        id: "d3-2",
        time: "11:30-12:00",
        activity: "办理酒店入住（大庙附近）",
        type: ActivityType.Hotel,
        parking: "酒店停车场（免费）",
        location: { lat: 27.2470, lng: 112.7230 },
        locationName: "南岳大庙附近酒店",
        note: "步行10分钟到南岳大庙。建议住古镇内，方便逛街。"
      },
      {
        id: "d3-3",
        time: "12:00-13:00",
        activity: "午餐：善缘素食",
        type: ActivityType.Food,
        location: { lat: 27.2475, lng: 112.7240 },
        locationName: "善缘素食",
        note: "点豆腐圆子、斋菜煲。人均30元，清淡适合儿童。"
      },
      {
        id: "d3-4",
        time: "14:00-15:30",
        activity: "游玩：南岳大庙",
        type: ActivityType.Sightseeing,
        parking: "南岳大庙正门停车场（收费10元/天）",
        backup: "南岳民俗博物馆",
        location: { lat: 27.2486, lng: 112.7237 },
        locationName: "南岳大庙",
        note: "逛古建筑群，讲解传统文化。大庙内禁止大声喧哗。"
      },
      {
        id: "d3-5",
        time: "16:00-17:30",
        activity: "游玩：祝融探火太空体验馆",
        type: ActivityType.Activity,
        parking: "体验馆停车场（免费）",
        backup: "南岳古镇逛街",
        location: { lat: 27.2411, lng: 112.7188 },
        locationName: "祝融探火太空体验馆",
        note: "太空舱模拟、火星车体验。门票120元/人，儿童半价。"
      },
      {
        id: "d3-6",
        time: "18:00-19:00",
        activity: "晚餐：丽君饭店（庙西店）",
        type: ActivityType.Food,
        note: "配青菜解腻。腊肉微咸，给孩子单独盛清汤。"
      }
    ]
  },
  {
    day: 4,
    date: "2.21",
    title: "衡山深度游",
    description: "祝融之巅 · 古镇漫步",
    icon: "🏔️",
    items: [
      {
        id: "d4-1",
        time: "08:00-08:30",
        activity: "前往游客中心",
        type: ActivityType.Travel,
        parking: "衡山游客中心停车场（收费20元/天）",
        location: { lat: 27.2435, lng: 112.7099 },
        locationName: "衡山游客中心",
        parkingLocation: { lat: 27.2430, lng: 112.7100 },
        note: "买环保车+索道票（提前预约）。联票110元/人，儿童半价。"
      },
      {
        id: "d4-2",
        time: "08:30-09:00",
        activity: "乘环保车至南天门",
        type: ActivityType.Travel,
        location: { lat: 27.2880, lng: 112.6970 },
        locationName: "南天门",
        note: "车程30分钟，山路弯道极多，务必给孩子贴晕车贴。"
      },
      {
        id: "d4-3",
        time: "09:00-11:00",
        activity: "徒步至祝融峰",
        type: ActivityType.Sightseeing,
        parking: "南天门停车场（免费）",
        backup: "南天门观景台休息",
        location: { lat: 27.2934, lng: 112.6953 },
        locationName: "祝融峰",
        note: "看衡山全景，打卡祝融殿。全程1.5km，走1.5小时。"
      },
      {
        id: "d4-4",
        time: "11:30-12:30",
        activity: "午餐：祝融峰山顶餐厅",
        type: ActivityType.Food,
        location: { lat: 27.2920, lng: 112.6960 },
        locationName: "山顶餐厅",
        note: "简餐（盒饭/面条）。人均40元，可自带零食。"
      },
      {
        id: "d4-5",
        time: "13:00-15:00",
        activity: "前往半山亭 (乘车)",
        type: ActivityType.Sightseeing,
        parking: "半山亭停车场（免费）",
        location: { lat: 27.2700, lng: 112.7000 },
        locationName: "半山亭",
        note: "建议：原路返回南天门，乘环保车/索道下至半山亭。徒步下山伤膝盖且耗时，带娃不推荐。"
      },
      {
        id: "d4-6",
        time: "15:30-17:00",
        activity: "逛南岳古镇",
        type: ActivityType.Rest,
        parking: "古镇停车场（免费）",
        backup: "酒店休息",
        location: { lat: 27.2500, lng: 112.7250 },
        locationName: "南岳古镇",
        note: "买衡山腐乳、云雾茶特产。特产可试吃。"
      },
      {
        id: "d4-7",
        time: "18:00-19:00",
        activity: "晚餐：左邻右舍・衡东土菜",
        type: ActivityType.Food,
        note: "晚上早点休息，为次日长途驾驶养精蓄锐。"
      }
    ]
  },
  {
    day: 5,
    date: "2.22",
    title: "衡山 → 英德",
    description: "溶洞探险 · 天鹅湖",
    icon: "🌌",
    items: [
      {
        id: "d5-1",
        time: "08:00-08:15",
        activity: "出发前往宝晶宫溶洞",
        type: ActivityType.Travel,
        note: "导航宝晶宫溶洞景区。全程350km，预计耗时4.5小时。中途务必在服务区休息2次。"
      },
      {
        id: "d5-2",
        time: "12:30-13:00",
        activity: "抵达英德，办理入住",
        type: ActivityType.Hotel,
        parking: "酒店停车场（免费）",
        location: { lat: 24.1850, lng: 113.4150 },
        locationName: "英德市区",
        note: "酒店选英德市区，方便后续行程。稍作休整。"
      },
      {
        id: "d5-3",
        time: "13:00-14:00",
        activity: "午餐：英德红茶宴餐厅",
        type: ActivityType.Food,
        note: "点红茶排骨、九龙豆腐。人均50元，孩子爱吃。"
      },
      {
        id: "d5-4",
        time: "14:30-16:30",
        activity: "游玩：宝晶宫溶洞",
        type: ActivityType.Sightseeing,
        parking: "宝晶宫景区停车场（收费15元/天）",
        backup: "英德市博物馆",
        location: { lat: 24.1568, lng: 113.3855 },
        locationName: "宝晶宫",
        note: "逛溶洞，参观恐龙化石馆。溶洞恒温18℃，穿薄外套。"
      },
      {
        id: "d5-5",
        time: "16:45-17:45",
        activity: "体验：天鹅湖游船",
        type: ActivityType.Activity,
        parking: "天鹅湖码头停车场（免费）",
        backup: "酒店附近公园散步",
        location: { lat: 24.1550, lng: 113.3860 },
        locationName: "天鹅湖",
        note: "游船看黑天鹅、白天鹅，可自带面包屑喂食。"
      },
      {
        id: "d5-6",
        time: "18:15-19:15",
        activity: "晚餐：清远鸡煲王",
        type: ActivityType.Food,
        note: "配青菜、腐竹。鸡肉鲜嫩，给孩子剔骨吃。"
      }
    ]
  },
  {
    day: 6,
    date: "2.23",
    title: "英德深度游",
    description: "巧克力王国 · 浈阳峡",
    icon: "🍫",
    items: [
      {
        id: "d6-1",
        time: "09:30-10:00",
        activity: "前往奥园英德巧克力王国",
        type: ActivityType.Travel,
        note: "导航景区正门，车程20分钟。"
      },
      {
        id: "d6-2",
        time: "10:00-12:00",
        activity: "游玩：巧克力王国",
        type: ActivityType.Activity,
        parking: "巧克力王国停车场（收费20元/天）",
        backup: "英德红茶文化园",
        location: { lat: 24.2342, lng: 113.4012 },
        locationName: "巧克力王国",
        parkingLocation: { lat: 24.2350, lng: 113.4020 },
        note: "10:30场次巧克力工厂DIY（预约）。玩旋转木马、小火车。"
      },
      {
        id: "d6-3",
        time: "12:30-13:30",
        activity: "午餐：景区内主题餐厅",
        type: ActivityType.Food,
        parking: "景区停车场",
        location: { lat: 24.2345, lng: 113.4015 },
        locationName: "巧克力主题餐厅",
        note: "吃巧克力主题儿童套餐。人均60元。"
      },
      {
        id: "d6-4",
        time: "14:00-16:00",
        activity: "游玩：浈阳峡风景区",
        type: ActivityType.Sightseeing,
        parking: "浈阳峡停车场（免费）",
        backup: "英德溶洞温泉（室内池）",
        location: { lat: 24.0815, lng: 113.3524 },
        locationName: "浈阳峡风景区",
        note: "乘游船游北江，参观古老火车头。讲解粤汉铁路历史。"
      },
      {
        id: "d6-5",
        time: "16:30-17:30",
        activity: "逛浈阳峡火车头文创园",
        type: ActivityType.Rest,
        parking: "文创园停车场（免费）",
        location: { lat: 24.0820, lng: 113.3530 },
        locationName: "火车头文创园",
        note: "拍照打卡。小火车体验10元/人，儿童免费。"
      },
      {
        id: "d6-6",
        time: "18:00-19:00",
        activity: "晚餐：北江河鲜馆",
        type: ActivityType.Food,
        note: "点清蒸河鱼、炒河虾。河鱼刺少，适合孩子。"
      }
    ]
  },
  {
    day: 7,
    date: "2.24",
    title: "英德 → 河源",
    description: "万绿湖光 · 镜花缘",
    icon: "🌊",
    items: [
      {
        id: "d7-1",
        time: "08:30-08:45",
        activity: "出发前往万绿湖",
        type: ActivityType.Travel,
        note: "导航万绿湖游客中心。全程280km/3.5h，走大广高速。"
      },
      {
        id: "d7-2",
        time: "12:00-12:30",
        activity: "抵达河源市区，办理入住",
        type: ActivityType.Hotel,
        parking: "酒店停车场（免费）",
        location: { lat: 23.7500, lng: 114.6900 },
        locationName: "河源市区酒店",
        note: "酒店选万绿湖附近，方便次日行程。"
      },
      {
        id: "d7-3",
        time: "12:30-13:30",
        activity: "午餐：龙福楼（万绿湖店）",
        type: ActivityType.Food,
        location: { lat: 23.7250, lng: 114.6470 },
        locationName: "龙福楼",
        note: "点清蒸湖鱼、客家酿三宝。人均50元，湖鱼新鲜无腥味。"
      },
      {
        id: "d7-4",
        time: "14:00-16:00",
        activity: "游玩：万绿湖游船",
        type: ActivityType.Activity,
        parking: "万绿湖游客中心停车场（收费10元/天）",
        backup: "河源市科技馆",
        location: { lat: 23.7240, lng: 114.6465 },
        locationName: "万绿湖游客中心",
        parkingLocation: { lat: 23.7235, lng: 114.6470 },
        note: "14:00班次发船准时，请提前20分钟取票。游镜花缘岛、水月湾岛。"
      },
      {
        id: "d7-5",
        time: "16:30-18:00",
        activity: "游玩：镜花缘景区",
        type: ActivityType.Sightseeing,
        parking: "镜花缘景区停车场（免费）",
        backup: "酒店游泳（若有泳池）",
        location: { lat: 23.7200, lng: 114.6400 },
        locationName: "镜花缘景区",
        note: "看花仙子表演（17:00），玩儿童游乐区。"
      },
      {
        id: "d7-6",
        time: "18:30-19:30",
        activity: "晚餐：稻香人家客家菜",
        type: ActivityType.Food,
        note: "配客家娘酒煮蛋（儿童吃无酒版）。人均40元。"
      },
      {
        id: "d7-7",
        time: "20:00",
        activity: "观看亚洲第一高喷泉",
        type: ActivityType.Sightseeing,
        parking: "喷泉广场停车场（免费）",
        location: { lat: 23.7460, lng: 114.6975 },
        locationName: "亚洲第一高喷泉",
        note: "免费。喷泉时长30分钟，灯光+音乐，孩子超喜欢。"
      }
    ]
  },
  {
    day: 8,
    date: "2.25",
    title: "河源 → 深圳",
    description: "巴伐利亚庄园 · 温馨返程",
    icon: "🏡",
    items: [
      {
        id: "d8-1",
        time: "09:00-12:00",
        activity: "游玩：巴伐利亚庄园",
        type: ActivityType.Activity,
        parking: "巴伐利亚停车场（均收费15元/天）",
        backup: "河源恐龙博物馆",
        location: { lat: 23.6650, lng: 114.6540 },
        locationName: "巴伐利亚庄园",
        parkingLocation: { lat: 23.6640, lng: 114.6530 },
        note: "黑森林乐园、萌宠互动。"
      },
      {
        id: "d8-2",
        time: "12:00-13:00",
        activity: "午餐：五指毛桃炖鸡",
        type: ActivityType.Food,
        note: "汤鲜味美。人均50元，鸡汤泡饭孩子能吃2碗。"
      },
      {
        id: "d8-3",
        time: "14:00-14:15",
        activity: "出发返回深圳",
        type: ActivityType.Travel,
        note: "全程180km/2h，走长深高速，傍晚到家。"
      },
      {
        id: "d8-4",
        time: "16:00",
        activity: "抵达深圳",
        type: ActivityType.Rest,
        parking: "自家车位",
        location: { lat: 22.5431, lng: 114.0579 },
        locationName: "深圳家中",
        note: "晚上在家做顿大餐，结束愉快旅程。"
      }
    ]
  }
];