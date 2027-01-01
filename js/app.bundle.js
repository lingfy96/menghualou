(function() {
'use strict';
const __M = {};

__M['config'] = (function() {
const GAME_CONFIG = {
  maxDays: 3,
  dayDurationSec: 110,
  nextGuestGapSec: 2.6,
  miracleDurationSec: 22,
  miracleTipMultiplier: 2,
  initialSilver: 50,
  initialReputation: 100,
  bankruptSilver: -50,
  spawnWeights: { libai: 0.24, wife: 0.24 },
  normal: { maxPatienceSec: 45, smashPenaltySilver: 15, smashPenaltyRep: 10 },
  libai: { needWineCount: 2, maxPatienceSec: 55, patienceExtendPerWine: 12, smashPenaltySilver: 20, smashPenaltyRep: 10 },
  wife: { maxPatienceSec: 48, choice1: { silver: 100, rep: -10, wenxin: 0 }, choice2: { silver: 0, rep: 10, wenxin: 10 }, smashPenaltySilver: 20, smashPenaltyRep: 12 }
};

const DISH_KEYS = ['osmanthus_cake', 'meat', 'plum_wine', 'wine'];

const BOARD_RECIPES = {
  osmanthus_cake: {
    name: '桂花糕',
    semanticSteps: ['筛粉', '涂蜜', '撒桂', '出品'],
    img: './assets/dishes/osmanthus_cake.webp',
    price: 34,
    props: [
      { id: 'flour', img: './assets/props/flour.webp', label: '青瓷糯米粉碗', x: 16, y: 26 },
      { id: 'honey', img: './assets/props/honey.webp', label: '琥珀桂花蜜罐', x: 84, y: 26 },
      { id: 'petal', img: './assets/props/petal.webp', label: '淡紫金桂碟', x: 16, y: 74 },
      { id: 'knife', img: './assets/props/knife.webp', label: '木柄青银菜刀', x: 84, y: 74 }
    ],
    steps: [
{ stageIndex: 0, type: 'tap', propId: 'flour', tag: '第一步 · 筛粉', icon: '👆', hint: '轻点下方高亮的【青瓷糯米粉碗】，将糯米粉筛上木案', poetic: '细腻蓬松的糯米粉落上温润木案，泛起浅蓝柔光。' },
      { stageIndex: 0, type: 'circle', tag: '第二步 · 揉团', icon: '🔄', hint: '在面粉堆上【画圈揉捏】，揉成晶莹素白糕坯', poetic: '指腹缓缓转圈揉捏，水汽散开，蜕变为温润玉白糕坯。' },
      { stageIndex: 1, type: 'tap', propId: 'honey', tag: '第三步 · 执蜜勺', icon: '👆', hint: '轻点下方高亮的【琥珀桂花蜜罐】，蘸取透亮花蜜', poetic: '提起木蜜勺，琥珀色金桂花蜜晶莹欲滴。' },
      { stageIndex: 1, type: 'paint', mode: 'honey', tag: '第四步 · 涂抹蜜汁', icon: '🖌️', hint: '手指按住糕坯【来回涂抹】，亲手刷满琥珀桂花蜜', poetic: '指尖划过之处，温润蜜汁层层铺满素白糕面。' },
      { stageIndex: 2, type: 'tap', propId: 'petal', tag: '第五步 · 取金桂', icon: '👆', hint: '轻点下方高亮的【淡紫金桂碟】，准备点缀碎金桂花', poetic: '指尖轻捻一撮秋日金桂，清香扑鼻。' },
      { stageIndex: 2, type: 'scatter', mode: 'osmanthus', tag: '第六步 · 指哪落哪撒桂', icon: '🌼', hint: '在糕面上【自由点击或轻扫】，指哪落哪撒满金桂', poetic: '碎金桂花随指尖落于蜜面，如秋月洒满玉盘。' },
      { stageIndex: 2, type: 'tap', propId: 'knife', tag: '第七步 · 执刀', icon: '🔪', hint: '轻点下方高亮的【木柄青银菜刀】，准备切块分离', poetic: '执起青银菜刀，准备将糕体切作方正小块。' },
      { stageIndex: 3, type: 'slice', tag: '第八步 · 划刀切块', icon: '↔️', hint: '在糕体上【滑动切过】，切开糕块并装入青花瓷盘', poetic: '银刃轻划，糕块整齐切开分离，盛入淡蓝瓷盘大功告成！' }
    ]
  },
  meat: {
    name: '炙羊肉',
    semanticSteps: ['摆串', '刷油', '撒料', '出品'],
    img: './assets/dishes/meat.webp',
    price: 40,
    props: [
      { id: 'raw_meat', img: './assets/props/raw_meat.webp', label: '鲜羊排盘', x: 16, y: 26 },
      { id: 'brush', img: './assets/props/brush.webp', label: '竹柄油刷', x: 84, y: 26 },
      { id: 'spice', img: './assets/props/spice.webp', label: '香草孜然碟', x: 16, y: 74 },
      { id: 'tongs', img: './assets/props/tongs.webp', label: '竹夹素木盘', x: 84, y: 74 }
    ],
    steps: [
{ stageIndex: 0, type: 'tap', propId: 'raw_meat', tag: '第一步 · 摆串', icon: '👆', hint: '轻点下方高亮的【鲜羊排盘】，将三串粉嫩羊排铺上木案', poetic: '鲜嫩粉润的羊排串排开在木案上，纹理清晰。' },
      { stageIndex: 1, type: 'tap', propId: 'brush', tag: '第二步 · 执油刷', icon: '👆', hint: '轻点下方高亮的【竹柄油刷】，蘸取清亮胡麻香油', poetic: '竹刷饱蘸胡麻香油，刷毛泛起温润金光。' },
      { stageIndex: 1, type: 'paint', mode: 'oil', tag: '第三步 · 刷油炙烤', icon: '🖌️', hint: '手指在羊排上【来回刷油】，指尖划过处渐变焦香金黄', poetic: '油刷所过之处，生肉渐渐转为焦香油亮的琥珀炙羊！' },
      { stageIndex: 2, type: 'tap', propId: 'spice', tag: '第四步 · 取香草孜然', icon: '👆', hint: '轻点下方高亮的【香草孜然碟】，准备点缀提香', poetic: '翠绿香草叶与金黄孜然粒已备好。' },
      { stageIndex: 2, type: 'scatter', mode: 'herbs', tag: '第五步 · 自由撒料', icon: '🌿', hint: '在肉串上【点击或轻扫】，指哪撒哪点缀香草与孜然', poetic: '翠叶与孜然均匀落满炙羊表面，香气四溢。' },
      { stageIndex: 3, type: 'tap', propId: 'tongs', tag: '第六步 · 夹起装盘', icon: '🥢', hint: '轻点下方高亮的【竹夹素木盘】，将炙羊肉盛入陶盘', poetic: '竹夹轻拢，油亮焦香的汴京炙羊肉已盛盘备妥！' }
    ]
  },
  plum_wine: {
    name: '青梅酿',
    semanticSteps: ['投梅', '注酒', '搅匀', '出品'],
    img: './assets/dishes/plum_wine.webp',
    price: 34,
    props: [
      { id: 'plums', img: './assets/props/plums.webp', label: '鲜青梅碟', x: 16, y: 26 },
      { id: 'plum_jug', img: './assets/props/plum_jug.webp', label: '琥珀酒壶', x: 84, y: 26 },
      { id: 'sugar', img: './assets/props/sugar.webp', label: '晶莹冰糖碟', x: 16, y: 74 },
      { id: 'spoon', img: './assets/props/spoon.webp', label: '长柄木匙', x: 84, y: 74 }
    ],
    steps: [
{ stageIndex: 0, type: 'tap', propId: 'plums', tag: '第一步 · 取青梅', icon: '👆', hint: '轻点下方高亮的【鲜青梅碟】，准备将青梅投入琉璃坛', poetic: '带着晨露的脆嫩青梅已备妥，琉璃坛泛起欧泊柔光。' },
      { stageIndex: 0, type: 'scatter', mode: 'plums', tag: '第二步 · 投梅入坛', icon: '🟢', hint: '在琉璃坛内【自由点击投放】，一颗颗放入脆嫩青梅', poetic: '青梅颗颗落入剔透琉璃坛，清翠动人。' },
      { stageIndex: 1, type: 'tap', propId: 'plum_jug', tag: '第三步 · 执琥珀壶', icon: '👆', hint: '轻点下方高亮的【琥珀酒壶】，准备缓注陈年酒液', poetic: '提起琥珀琉璃酒壶，酒香清冽柔和。' },
      { stageIndex: 1, type: 'hold', tag: '第四步 · 长按注酒', icon: '⏳', hint: '【长按琉璃坛】，让琥珀酒液自下而上漫过青梅', poetic: '酒液潺潺上升漫过翠梅，酸甜清香在坛中荡漾。' },
      { stageIndex: 2, type: 'tap', propId: 'sugar', tag: '第五步 · 投晶莹冰糖', icon: '👆', hint: '轻点下方高亮的【晶莹冰糖碟】，投入冰糖调和酸甜', poetic: '晶莹冰糖沉入坛底，静待融化人间离愁。' },
      { stageIndex: 2, type: 'tap', propId: 'spoon', tag: '第六步 · 执木匙', icon: '👆', hint: '轻点下方高亮的【长柄木匙】，准备轻搅融合梅香', poetic: '执起温润木匙，轻轻探入琥珀酒液之中。' },
      { stageIndex: 3, type: 'circle', tag: '第七步 · 画圈搅匀', icon: '🔄', hint: '在坛口【画圈搅拌】，令梅香与蜜意交融成酿', poetic: '酒面漾开温柔漩涡，一坛青梅酿已然大成！' }
    ]
  },
  wine: {
    name: '温酒',
    semanticSteps: ['注酒', '拨炭', '扇风', '出品'],
    img: './assets/dishes/wine.webp',
    price: 30,
    props: [
      { id: 'wine_jar', img: './assets/props/wine_jar.webp', label: '清酒坛', x: 16, y: 26 },
      { id: 'stove', img: './assets/props/stove.webp', label: '小泥炉', x: 84, y: 26 },
      { id: 'fan', img: './assets/props/fan.webp', label: '竹编蒲扇', x: 66, y: 80 },
      { id: 'cup', img: './assets/props/cup.webp', label: '温酒瓷杯', x: 84, y: 80 }
    ],
    steps: [
{ stageIndex: 0, type: 'tap', propId: 'wine_jar', tag: '第一步 · 启清酒坛', icon: '👆', hint: '轻点下方高亮的【清酒坛】，准备将清酒注入青瓷壶', poetic: '启封珊瑚布封口的清酒坛，醇厚米香扑面而来。' },
      { stageIndex: 0, type: 'hold', tag: '第二步 · 长按注酒', icon: '⏳', hint: '【长按青瓷壶】，缓缓注满琥珀清酒', poetic: '清酒顺壶口流淌，叮咚如山间清泉。' },
      { stageIndex: 1, type: 'tap', propId: 'stove', tag: '第三步 · 拨炭生火', icon: '👆', hint: '轻点下方高亮的【小泥炉】，点亮炉中红炭准备温酒', poetic: '红泥小火炉微微发亮，青瓷壶安稳落座。' },
      { stageIndex: 1, type: 'tap', propId: 'fan', tag: '第四步 · 执蒲扇', icon: '👆', hint: '轻点下方高亮的【竹编蒲扇】，准备轻扇控温', poetic: '执起竹编蒲扇，火候讲求不急不躁、恰到好处。' },
      { stageIndex: 2, type: 'rub', tag: '第五步 · 扇风温酒', icon: '↕️', hint: '在泥炉旁【上下轻滑扇风】，见红炭渐旺、白汽袅袅升起', poetic: '微风拂过红炭，壶口渐渐升起一缕珠光白汽！' },
      { stageIndex: 3, type: 'tap', propId: 'cup', tag: '第六步 · 滤渣斟杯', icon: '👆', hint: '轻点下方高亮的【温酒瓷杯】，斟酒装盘敬予客官', poetic: '一盏暖意融融的温酒斟满，正待知音品鉴。' }
    ]
  }
};

const UPGRADES = [
  { id: 'gold_sign', name: '御街金字招牌', desc: '全店菜品售价 +20%，客官耐心 +8秒', baseCost: 75, maxLevel: 3 },
  { id: 'tea_service', name: '雅座奉茶礼', desc: '每次上菜额外获得 +2 文心与 +2 商誉', baseCost: 90, maxLevel: 2 }
];

const OPENING_SCENES = [
  { tag: '卷首 · 汴梁夜色', text: '汴京灯火彻夜明，半城诗酒半城金。文人墨客求一醉，市井商贾算千银。' },
  { tag: '入肆 · 梦华开市', text: '一盏青灯照文心，两袖算盘定商道。推门便是梦华楼——今夜，掌柜开市。' }
];

const GUEST_POOL = [
  {
    id: 'scholar', name: '落榜书生', profile: { identity: '江南寒门举子', origin: '赴京科考落第，暂居御街客栈卖字维生', preference: '偏好清酒与素雅细点，重礼节轻浮华', hiddenNeed: '渴望得人敬重体面，若获资助购墨，次夜必有厚报' }, badge: '书生', img: './assets/portraits/scholar.webp',
    lines: ['借酒消愁，劳烦掌柜亲手备一份。', '夜市灯火暖人，来份细点配酒。'],
    postServe: {
      text: '掌柜好手艺！只是在下今科落第，囊中羞涩，不知掌柜可愿听我吟诗一首，聊作谢礼？',
      choices: [
        {
          title: '赠茶结缘 · 免半价请君赋诗', tag: '儒雅文商',
          effects: [{ type: 'wenxin', delta: 8 }, { type: 'rep', delta: 6 }],
          silver: 0, rep: 6, wenxin: 8, codex: 'market_humanity'
        },
        {
          title: '顺势推销 · 再荐招牌桂花糕', tag: '落袋为安',
          effects: [{ type: 'silver', delta: 22 }, { type: 'rep', delta: -2 }],
          silver: 22, rep: -2, wenxin: 0
        }
      ]
    }
  },
  {
    id: 'foodie', name: '御街食客', profile: { identity: '汴京老饕坊主', origin: '熟稔樊楼与御街各家酒肆掌故，常携友寻味', preference: '钟爱炙羊肉与桂花糕，讲究火候与卖相', hiddenNeed: '诚心切磋手艺可换取满街口碑相传' }, badge: '食客', img: './assets/portraits/foodie.webp',
    lines: ['闻着梦华楼的香味来的，请掌柜费心！', '听说掌柜手作最是讲究，来一份！'],
    postServe: {
      text: '妙哉妙哉！这滋味竟比樊楼还要清爽几分！掌柜这手艺，可愿透露几分秘诀？',
      choices: [
        {
          title: '畅谈火候匠心 · 邀其常来', tag: '以诚待客',
          effects: [{ type: 'rep', delta: 8 }, { type: 'wenxin', delta: 4 }],
          silver: 0, rep: 8, wenxin: 4, codex: 'market_humanity'
        },
        {
          title: '笑称秘方金贵 · 爽快收赏', tag: '商贾机敏',
          effects: [{ type: 'silver', delta: 28 }],
          silver: 28, rep: 0, wenxin: 0
        }
      ]
    }
  },
  {
    id: 'constable', name: '夜巡捕快', profile: { identity: '开封府御街巡夜差役', origin: '每夜巡行州桥至御街，最知夜市冷暖与客流风向', preference: '爱吃热乎顶饱的炙羊肉与温酒', hiddenNeed: '奉茶相敬可增商誉，闲谈亦能探得御街商情' }, badge: '捕快', img: './assets/portraits/constable.webp',
    lines: ['汴梁夜深露重，整口热乎的垫垫肚子。', '不急不急，掌柜慢慢做。'],
    postServe: {
      text: '多谢掌柜！近来御街夜市人潮汹涌，我巡夜路过此处，见你家灯火最是安稳有序。',
      choices: [
        {
          title: '再奉热茶 · 谢其守护御街', tag: '口碑相传',
          effects: [{ type: 'rep', delta: 10 }, { type: 'wenxin', delta: 4 }],
          silver: 0, rep: 10, wenxin: 4, codex: 'market_humanity'
        },
        {
          title: '打听御街商情与贵客动向', tag: '商情敏锐',
          effects: [{ type: 'silver', delta: 20 }, { type: 'rep', delta: 2 }, { type: 'wenxin', delta: 2 }],
          silver: 20, rep: 2, wenxin: 2, codex: 'market_intel'
        }
      ]
    }
  },
  {
    id: 'painter', name: '汴京画师', profile: { identity: '市井风俗画师', origin: '立志绘成《汴梁夜市图》，常在运河柳岸写生', preference: '喜青梅酿与桂花糕，痴迷清透器物光影', hiddenNeed: '资助采买石青金粉，第3夜成画后必带重金与满城盛誉归来' }, badge: '画师', img: './assets/portraits/painter.webp',
    lines: ['刚画完御街灯火，来梦华楼歇歇脚。', '劳烦掌柜备一味清雅吃食。'],
    postServe: {
      text: '掌柜案板上的光影与配色实在清透！我正欲画一幅《汴梁夜市图》，可否将梦华楼画入卷中？',
      choices: [
        {
          title: '欣然应允 · 赠青梅酿一盏', tag: '风雅名扬',
          effects: [{ type: 'wenxin', delta: 10 }, { type: 'rep', delta: 6 }],
          silver: 0, rep: 6, wenxin: 10, codex: 'market_humanity'
        },
        {
          title: '请画师顺手题绘招牌灯笼', tag: '门面生辉',
          effects: [{ type: 'silver', delta: 24 }, { type: 'rep', delta: 4 }, { type: 'wenxin', delta: 2 }],
          silver: 24, rep: 4, wenxin: 2
        }
      ]
    }
  },
  {
    id: 'heroine', name: '江湖女侠', profile: { identity: '行侠南北的剑客', origin: '路过汴京歇脚，最看重掌柜是否重义轻利', preference: '大口吃炙羊肉、痛饮温酒，爽快给赏', hiddenNeed: '谈及义利之辨时，坚守“以义制利”最得其敬重' }, badge: '侠客', img: './assets/portraits/heroine.webp',
    lines: ['好酒好肉尽管端来，赏银少不了你的！', '掌柜手艺名不虚传，请吧。'],
    postServe: {
      text: '痛快！走南闯北这么些年，头一回在酒楼里吃得这般松弛惬意。掌柜，你开店图的是利，还是义？',
      choices: [
        {
          title: '“以义制利，方能长久。”', tag: '侠商风骨',
          effects: [{ type: 'wenxin', delta: 8 }, { type: 'rep', delta: 8 }],
          silver: 0, rep: 8, wenxin: 8, codex: 'righteous_merchant'
        },
        {
          title: '“明码标价，童叟无欺。”', tag: '诚信生财',
          effects: [{ type: 'silver', delta: 30 }, { type: 'rep', delta: 4 }],
          silver: 30, rep: 4, wenxin: 0
        }
      ]
    }
  }
];

const CODEX_ENTRIES = [
  {
    id: 'menghualu_tavern', title: '汴京酒楼与夜市商道', source: '《东京梦华录》',
    quote: '“凡京师酒店，门首皆缚彩楼欢门……夜市直至三更尽，才五更又复开张。”',
    note: '商道解读：宋代打破唐代坊市与宵禁制度，商业时间延伸至深夜。酒楼通过迎客礼仪与沉浸式服务吸引客流，奠定了古代餐饮服务业的雏形。',
    unlockHint: '开市营业即可解锁'
  },
  {
    id: 'menghualu_food', title: '烟火市井与手作匠心', source: '《东京梦华录》',
    quote: '“酒楼下有炙羊肉、梅花酒、细点茶果，各具风味。”',
    note: '商道解读：汴京餐饮高度专业化，揉粉、刷油、浸梅、温酒皆有法度，体现了宋代商业的“差异化产品矩阵与匠心品质”。',
    unlockHint: '在木案板亲手完成任意一道菜品解锁'
  },
  {
    id: 'changganxing_libai', title: '太白遗墨与文化招牌', source: '李白《长干行》',
    quote: '“郎骑竹马来，绕床弄青梅。同居长干里，两小无嫌猜。”',
    note: '文学与商道：宋人读唐诗如今天人读经典。梦华楼珍藏前朝太白题壁，文人慕名而来，一面诗墙即“文化招牌”。借古人之笔添今日之誉，是最早的品牌资产经营。',
    unlockHint: '款待太白遗风醉客并触发双立绘剧情解锁'
  },
  {
    id: 'jiangxiaxing_wife', title: '远行商旅与商妇情思', source: '李白《江夏行》',
    quote: '“忆昔娇小姿，春心亦自持……嫁作商人妇，长年守空闺。”',
    note: '文学与商道：唐宋水路贸易繁荣，“重利轻别离”成为时代缩影。酒楼不仅是交易之所，更是承载人间离愁与共情的公共空间。宋人常借唐诗理解当世商妇之苦，文学是时代的镜子。',
    unlockHint: '触发江夏商妇对话剧情解锁'
  },
  {
    id: 'righteous_merchant', title: '义利之辨 · 儒商格局', source: '传统商道思想',
    quote: '“君子爱财，取之有道；以义制利，商誉长青。”',
    note: '商道解读：面对失意客官，兜售高价烈酒虽能赚取一时暴利，却损及商誉；以青梅酿温言安抚，赢得文心与口碑，正是“逐利贾商”与“儒雅文商”的分水岭。',
    unlockHint: '在商妇抉择中选择青梅酿（或文心 ≥ 20）解锁'
  },
  {
    id: 'ledger_reinvest', title: '打烊盘点与资本再投入', source: '《东京梦华录》商肆制度',
    quote: '“日暮结账，核算本利，修葺炉灶，以待来朝。”',
    note: '商道解读：宋代商铺已形成完善的日清月结账房制度。将当日盈余投入招牌与奉茶礼，提升客单价与美誉度，是商业持续扩张的核心逻辑。',
    unlockHint: '完成第一夜打烊账本结算解锁'
  },
  {
    id: 'market_intel', title: '御街商情与信息套利', source: '《东京梦华录》市井商道',
    quote: '“凡市井行商，先察时令好尚，而后备货定价，百战不殆。”',
    note: '商道解读：推门出街打听今夜热销菜品、提前采买上等原料，正是古代商人的“市场调研与供应链管理”，以信息差提升利润率。',
    unlockHint: '在门外御街打听行情或采买原料解锁'
  },
  {
    id: 'market_humanity', title: '市井人情与长效商誉', source: '宋代酒楼文化',
    quote: '“酒楼非独沽酒之所，乃文人雅集、市井交心之地也。”',
    note: '文学与商道：与书生、画师、捕快、侠客以茶结缘、以诗应和，把一次性交易转化为长期口碑，体现中国传统商业中“和气生财”的深层智慧。',
    unlockHint: '在客官对话或门外奇遇中以情义结缘解锁'
  }
];

const POEM_EYES = {
  libai: {
    poem: { source: '李白《长干行》', line: '郎骑竹马来，绕床弄青梅。' },
    insights: [
      { text: '借前朝旧墨写当世心事，一面诗墙即百年文脉招牌', correct: true, path: 'wen', wenxinDelta: 3, log: '读懂醉客补壁之心，守住梦华楼前朝文脉' },
      { text: '醉客只是借诗免单，留墨可作明日涨价噱头', correct: false, path: 'trade', wenxinDelta: 0, log: '将墙上太白遗墨视作招徕涨价的商机' },
      { text: '他怀念的是少年故交，温酒足矣不必多言', correct: false, path: 'heart', wenxinDelta: 1, log: '体察醉客思旧之情，静默奉酒相陪' }
    ]
  },
  wife: {
    poem: { source: '李白《江夏行》', line: '嫁作商人妇，长年守空闺。' },
    insights: [
      { text: '她缺的不是酒，是有人听她说话', correct: true, path: 'heart', wenxinDelta: 3, log: '读懂江夏商妇离愁，明白她所求乃倾听而非烈酒' },
      { text: '她恨丈夫，需要烈酒浇愁', correct: false, path: 'trade', wenxinDelta: 0, log: '以为商妇借酒浇愁，顺势推销烈酒' },
      { text: '她在试探这家店值不值得信任', correct: false, path: 'trade', wenxinDelta: 1, log: '将商妇问询视作对酒楼成色的试探' }
    ]
  },
  scholar: {
    poem: { source: '李白《将进酒》', line: '天生我材必有用，千金散尽还复来。' },
    insights: [
      { text: '他落第却未折腰，一壶热茶比施舍更能护住体面', correct: true, path: 'wen', wenxinDelta: 3, log: '读懂落榜书生傲骨，以诗茶相待护其体面' },
      { text: '既无盘缠便该顺势推销细点，商肆本分在营利', correct: false, path: 'trade', wenxinDelta: 0, log: '对落榜书生依商肆本分推销细点' },
      { text: '科场失意最怕冷落，听他吟完半首诗便是慰藉', correct: false, path: 'heart', wenxinDelta: 1, log: '耐心倾听落榜书生吟诗排遣愁绪' }
    ]
  },
  painter: {
    poem: { source: '孟元老《东京梦华录》', line: '夜市直至三更尽，才五更又复开张。' },
    insights: [
      { text: '他画的不是亭台楼阁，是汴梁夜市不灭的人间烟火', correct: true, path: 'wen', wenxinDelta: 3, log: '读懂汴京画师笔下烟火意境，引为雅集知音' },
      { text: '入画可成全城口碑广告，趁机请他题绘灯笼最划算', correct: false, path: 'trade', wenxinDelta: 1, log: '借画师入画之机为梦华楼扩大招牌声势' },
      { text: '彻夜作画最耗心神，一盏清雅青梅酿胜过客套', correct: false, path: 'heart', wenxinDelta: 0, log: '体恤画师彻夜作画辛劳，赠酒相慰' }
    ]
  }
};

const SPECIAL_GUEST_PROFILES = {
  libai: {
    identity: '追慕太白遗风的汴梁醉客',
    origin: '遍读唐诗三十年，慕名梦华楼粉墙前朝太白题墨而来',
    preference: '唯爱亲手慢温的两壶清酒',
    hiddenNeed: '读懂其补壁诗眼，可触发「诗壁生辉」，令文人墨客纷至沓来'
  },
  wife: {
    identity: '候夫归来的江夏商人妇',
    origin: '夫君行商扬州半年音讯杳然，夜深独坐御街解愁',
    preference: '点一盏青梅酿，实则盼人静听心事',
    hiddenNeed: '若以烈酒逐利虽得百两却损口碑；以青梅温言相慰则得文心与长久人情'
  }
};

return { GAME_CONFIG, DISH_KEYS, BOARD_RECIPES, UPGRADES, OPENING_SCENES, GUEST_POOL, CODEX_ENTRIES, POEM_EYES, SPECIAL_GUEST_PROFILES };
})();

__M['state'] = (function() {
const { GAME_CONFIG } = __M['config'];
const state = {
  day: 1, dayElapsedSec: 0, dayEarnedSilver: 0, dayServedCount: 0,
  silver: GAME_CONFIG.initialSilver, reputation: GAME_CONFIG.initialReputation,
  wenxin: 0, totalServedCount: 0, libaiCount: 0,
  comboCount: 0,
  currentGuest: null,
  preparedDish: null,
  nextGuestTimer: 1.4,
  hotDish: null,
  fineMaterial: false,
  investments: { scholar: false, painter: false },
  affection: { scholar: 0, foodie: 0, constable: 0, painter: 0, heroine: 0 },
  encounters: { scholar: 0, foodie: 0, constable: 0, painter: 0, heroine: 0, libai: 0, wife: 0 },
  upgrades: { gold_sign: 0, tea_service: 0 },
  unlockedCodex: new Set(['menghualu_tavern']),
  paths: { wen: 0, trade: 0, heart: 0 },
  choiceLog: [],
  dayChoiceLog: [],
  poemSolved: new Set(),
  rumor: { text: '御街初开市', tone: 'neutral', bias: null },
  rumorLog: [],
  wifeChoseLiquor: false,
  miracleRemaining: 0,
  viewMode: 'counter',
  paused: true,
  modalOpen: true,
  gameOver: false
};

function recordChoice(summary, pathKey = null, weight = 1) {
  if (pathKey && state.paths[pathKey] !== undefined) {
    state.paths[pathKey] += weight;
  }
  if (summary) {
    state.choiceLog.push(summary);
    state.dayChoiceLog.push(summary);
  }
}

function resetFullGame() {
  state.day = 1; state.dayElapsedSec = 0; state.dayEarnedSilver = 0; state.dayServedCount = 0;
  state.silver = GAME_CONFIG.initialSilver; state.reputation = GAME_CONFIG.initialReputation;
  state.wenxin = 0; state.totalServedCount = 0; state.libaiCount = 0;
  state.comboCount = 0;
  state.currentGuest = null; state.preparedDish = null; state.nextGuestTimer = 1.2;
  state.hotDish = null; state.fineMaterial = false;
  state.investments = { scholar: false, painter: false };
  state.affection = { scholar: 0, foodie: 0, constable: 0, painter: 0, heroine: 0 };
  state.encounters = { scholar: 0, foodie: 0, constable: 0, painter: 0, heroine: 0, libai: 0, wife: 0 };
  state.upgrades = { gold_sign: 0, tea_service: 0 };
  state.unlockedCodex = new Set(['menghualu_tavern']);
  state.paths = { wen: 0, trade: 0, heart: 0 };
  state.choiceLog = [];
  state.dayChoiceLog = [];
  state.poemSolved = new Set();
  state.rumor = { text: '御街初开市', tone: 'neutral', bias: null };
  state.rumorLog = [];
  state.wifeChoseLiquor = false;
  state.miracleRemaining = 0; state.viewMode = 'counter';
  state.paused = false; state.modalOpen = false; state.gameOver = false;
}

function startNextDayState() {
  state.day += 1; state.dayElapsedSec = 0; state.dayEarnedSilver = 0; state.dayServedCount = 0;
  state.currentGuest = null; state.preparedDish = null; state.nextGuestTimer = 1.2;
  state.hotDish = null; state.fineMaterial = false;
  state.dayChoiceLog = [];
  state.miracleRemaining = 0; state.viewMode = 'counter';
  state.paused = false; state.modalOpen = false;
}

return { state, recordChoice, resetFullGame, startNextDayState };
})();

__M['audio'] = (function() {
let ctx = null, muted = false;
function getCtx() {
  if (muted) return null;
  if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
  const ac = getCtx(); if (!ac) return;
  const t = ac.currentTime + delay, osc = ac.createOscillator(), gain = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t); gain.gain.exponentialRampToValueAtTime(vol, t + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain); gain.connect(ac.destination); osc.start(t); osc.stop(t + dur + 0.02);
}
const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
const SoundFX = {
  toggleMute() { muted = !muted; return muted; },
  tapProp(idx = 0) { tone(NOTES[idx % NOTES.length], 0.16, 'sine', 0.08, 0); },
  gestureTick() { tone(587.33 + Math.random() * 140, 0.07, 'sine', 0.035, 0); },
  sliceCut() { tone(880, 0.08, 'triangle', 0.08, 0); tone(1174.6, 0.12, 'sine', 0.06, 0.04); },
  cookDone() { tone(587.33, 0.14, 'triangle', 0.08, 0); tone(783.99, 0.18, 'sine', 0.08, 0.07); tone(1046.5, 0.28, 'sine', 0.07, 0.14); },
  serveOk() { tone(587.33, 0.12, 'triangle', 0.08, 0); tone(783.99, 0.16, 'sine', 0.08, 0.06); },
  wrong() { tone(196, 0.12, 'triangle', 0.05, 0); },
  smash() { tone(110, 0.22, 'sawtooth', 0.1, 0); },
  miracle() { [392, 440, 523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.35, 'sine', 0.07, i * 0.06)); }
};

return { SoundFX };
})();

__M['ui'] = (function() {
const { BOARD_RECIPES, CODEX_ENTRIES, GAME_CONFIG, GUEST_POOL, SPECIAL_GUEST_PROFILES, UPGRADES } = __M['config'];
const { state, recordChoice } = __M['state'];
const dom = {
  appFrame: document.getElementById('app-frame'),
  shell: document.getElementById('game-shell'),
  counterView: document.getElementById('counter-view'),
  boardView: document.getElementById('board-view'),
  outdoorView: document.getElementById('outdoor-view'),
  btnGoOutdoor: document.getElementById('btn-go-outdoor'),
  btnDemoOutdoor: document.getElementById('btn-demo-outdoor'),
  statDay: document.getElementById('stat-day'),
  statSilver: document.getElementById('stat-silver'),
  statRep: document.getElementById('stat-rep'),
  statWenxin: document.getElementById('stat-wenxin'),
  popSilver: document.getElementById('pop-silver'),
  popRep: document.getElementById('pop-rep'),
  popWenxin: document.getElementById('pop-wenxin'),
  tallyCounterText: document.getElementById('tally-counter-text'),
  settlementPanel: document.getElementById('settlement-panel'),
  settlementSeal: document.getElementById('settlement-seal'),
  settlementTitle: document.getElementById('settlement-title'),
  settlementMult: document.getElementById('settlement-mult'),
  settlementChips: document.getElementById('settlement-chips'),
  nightProgressFill: document.getElementById('night-progress-fill'),
  btnCodex: document.getElementById('btn-codex'),
  codexCount: document.getElementById('codex-count'),
  btnSettings: document.getElementById('btn-settings'),
  hudSettingsMenu: document.getElementById('hud-settings-menu'),
  menuPause: document.getElementById('menu-pause'),
  menuPauseState: document.getElementById('menu-pause-state'),
  menuMute: document.getElementById('menu-mute'),
  menuMuteState: document.getElementById('menu-mute-state'),
  menuLayout: document.getElementById('menu-layout'),
  menuLayoutState: document.getElementById('menu-layout-state'),
  pauseBanner: document.getElementById('pause-banner'),
  btnResumeBanner: document.getElementById('btn-resume-banner'),
  miracleBanner: document.getElementById('miracle-banner'),
  miracleTimer: document.getElementById('miracle-timer'),
  journalToast: document.getElementById('journal-toast'),
  // 前厅面对面元素
  guestActor: document.getElementById('guest-actor'),
  guestPortrait: document.getElementById('guest-portrait-img'),
  orderBubble: document.getElementById('order-bubble'),
  orderGuestName: document.getElementById('order-guest-name'),
  orderGuestBadge: document.getElementById('order-guest-badge'),
  orderGuestLine: document.getElementById('order-guest-line'),
  orderDishImg: document.getElementById('order-dish-img'),
  orderDishName: document.getElementById('order-dish-name'),
  orderDishCount: document.getElementById('order-dish-count'),
  orderYieldPreview: document.getElementById('order-yield-preview'),
  orderPatienceFill: document.getElementById('order-patience-fill'),
  orderPatienceLabel: document.getElementById('order-patience-label'),
  counterFxLayer: document.getElementById('counter-fx-layer'),
  sealFxAnchor: document.getElementById('seal-fx-anchor'),
  riddlePlaceholder: document.getElementById('riddle-placeholder'),
  preparedReadyPill: document.getElementById('prepared-ready-pill'),
  preparedReadyText: document.getElementById('prepared-ready-text'),
  bottomDishShelf: document.querySelector('.bottom-dish-shelf'),
  sealCharTop: document.getElementById('seal-char-top'),
  sealCharBot: document.getElementById('seal-char-bot'),
  orderDishRow: document.getElementById('order-dish-row'),
  btnRiddleHint: document.getElementById('btn-riddle-hint'),
  comboPill: document.getElementById('combo-pill'),
  btnServeDish: document.getElementById('btn-serve-dish'),
  // AVG
  avgOverlay: document.getElementById('avg-overlay'),
  avgBackdrop: document.getElementById('avg-backdrop'),
  avgStage: document.getElementById('avg-stage'),
  avgPetalLayer: document.getElementById('avg-petal-layer'),
  avgPortrait: document.getElementById('avg-portrait-img'),
  avgPoemCard: document.getElementById('avg-poem-card'),
  avgPoemEyeQuote: document.getElementById('avg-poem-eye-quote'),
  poemEyeSrc: document.getElementById('poem-eye-src'),
  poemEyeLine: document.getElementById('poem-eye-line'),
  avgChoices: document.getElementById('avg-choices'),
  avgPanel: document.getElementById('avg-dialogue-panel'),
  avgSpeakerName: document.getElementById('avg-speaker-name'),
  avgSpeakerSub: document.getElementById('avg-speaker-sub'),
  avgText: document.getElementById('avg-dialogue-text'),
  avgNextTri: document.getElementById('avg-next-tri'),
  btnAvgCollapse: document.getElementById('btn-avg-collapse'),
  avgPortraitWrap: document.querySelector('.avg-portrait-wrap'),
  // 账本 / 典故 / 结局
  ledgerModal: document.getElementById('ledger-modal'),
  ledgerTitle: document.getElementById('ledger-title'),
  ledgerReview: document.getElementById('ledger-review'),
  ledgerEarned: document.getElementById('ledger-earned'),
  ledgerServed: document.getElementById('ledger-served'),
  ledgerRep: document.getElementById('ledger-rep'),
  ledgerWenxin: document.getElementById('ledger-wenxin'),
  upgradeList: document.getElementById('upgrade-list'),
  btnNextDay: document.getElementById('btn-next-day'),
  codexModal: document.getElementById('codex-modal'),
  codexList: document.getElementById('codex-list'),
  btnCloseCodex: document.getElementById('btn-close-codex'),
  btnDemoCook: document.getElementById('btn-demo-cook'),
  btnDemoCodex: document.getElementById('btn-demo-codex'),
  btnDemoLibai: document.getElementById('btn-demo-libai'),
  btnDemoWife: document.getElementById('btn-demo-wife'),
  btnDemoEndWen: document.getElementById('btn-demo-end-wen'),
  btnDemoEndTrade: document.getElementById('btn-demo-end-trade'),
  btnDemoEndHeart: document.getElementById('btn-demo-end-heart'),
  endingPathsBar: document.getElementById('ending-paths-bar'),
  endingNotes: document.getElementById('ending-notes'),
  endingModal: document.getElementById('ending-modal'),
  endingSeal: document.getElementById('ending-seal'),
  endingEmblemImg: document.getElementById('ending-emblem-img'),
  endingTitle: document.getElementById('ending-title'),
  endingDesc: document.getElementById('ending-desc'),
  endSilver: document.getElementById('end-silver'),
  endServed: document.getElementById('end-served'),
  endWenxin: document.getElementById('end-wenxin'),
  endCodex: document.getElementById('end-codex'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnGuestProfile: document.getElementById('btn-guest-profile'),
  guestProfileModal: document.getElementById('guest-profile-modal'),
  btnCloseProfile: document.getElementById('btn-close-profile'),
  profileGuestName: document.getElementById('profile-guest-name'),
  profileGuestImg: document.getElementById('profile-guest-img'),
  profileGuestBadge: document.getElementById('profile-guest-badge'),
  profileEncounterCount: document.getElementById('profile-encounter-count'),
  profileRows: document.getElementById('profile-rows'),
  ledgerNarrative: document.getElementById('ledger-narrative'),
  rumorLaneA: document.getElementById('rumor-lane-a'),
  rumorLaneB: document.getElementById('rumor-lane-b'),
  outdoorWorkbench: document.getElementById('outdoor-workbench'),
  workbenchBtn: document.getElementById('btn-workbench'),
  workbenchPanel: document.getElementById('workbench-panel'),
  wbFineMat: document.getElementById('wb-fine-mat'),
  wbHotDish: document.getElementById('wb-hot-dish'),
  wbRumorList: document.getElementById('wb-rumor-list'),
  workbenchTime: document.getElementById('workbench-time')
};

// ================= 1. 人物立绘预加载与防破图安全加载 =================
const ALL_PORTRAITS = [
  './assets/portraits/scholar.webp',
  './assets/portraits/foodie.webp',
  './assets/portraits/constable.webp',
  './assets/portraits/painter.webp',
  './assets/portraits/heroine.webp',
  './assets/portraits/libai.webp',
  './assets/portraits/libai_face.webp',
  './assets/portraits/wife.webp',
  './assets/portraits/peddler_v2.webp',
  './assets/ui/lantern_celadon.webp',
  './assets/ui/lantern_coral.webp',
  './assets/ui/lantern_amber.webp',
  './assets/ui/lotus_fan_deco.webp',
  './assets/ui/boat_plum_deco.webp',
  './assets/ui/brush_cta_coral.webp',
  './assets/ui/cloud_nav_guide.webp',
  './assets/ui/memo_book_amber_v2.webp',
  './assets/ui/silk_dialogue_stroke.webp',
  './assets/ui/silk_choice_stroke.webp',
  './assets/ui/silk_nameplate_stroke.webp'
];
const portraitCache = new Map();

function preloadAllPortraits() {
  let idx = 0;
  function loadBatch() {
    const end = Math.min(idx + 2, ALL_PORTRAITS.length);
    for (; idx < end; idx++) {
      const src = ALL_PORTRAITS[idx];
      if (portraitCache.has(src)) continue;
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      portraitCache.set(src, img);
    }
    if (idx < ALL_PORTRAITS.length) {
      setTimeout(loadBatch, 260);
    }
  }
  loadBatch();
}
function hydrateDeferredImages(container) {
  if (!container) return;
  const isDesktop = dom.appFrame && dom.appFrame.classList.contains('desktop-mode');
  const imgs = container.querySelectorAll('img[data-src]');
  for (let i = 0; i < imgs.length; i++) {
    const img = imgs[i];
    if (img.classList.contains('outdoor-bg-desktop') && !isDesktop) continue;
    if (img.classList.contains('outdoor-bg-mobile') && isDesktop) continue;
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  }
}

function setPortraitSafely(imgEl, src) {
  if (!imgEl || !src) return;
  const fallback = './assets/portraits/scholar.webp';
  imgEl.onerror = () => {
    if (imgEl.dataset.retried !== src) {
      imgEl.dataset.retried = src;
      imgEl.src = src;
    } else if (!imgEl.src.endsWith('scholar.webp')) {
      imgEl.onerror = null;
      imgEl.src = fallback;
    }
  };
  imgEl.style.visibility = 'visible';
  imgEl.style.opacity = '';
  if (imgEl.getAttribute('src') !== src) {
    imgEl.setAttribute('src', src);
  }
  // v28 #1 逐角色底部补偿（基于各立绘 PNG 透明通道实测，把人物真实衣摆压入文本框）
  const actor = imgEl.parentElement;
  if (actor && actor.classList.contains('guest-actor')) {
    const key = (src || '').split('/').pop();
    const lift = {
      'scholar.webp': 26, 'libai.webp': 22, 'libai_face.webp': 22,
      'foodie.webp': 18, 'peddler_v2.webp': 14, 'constable.webp': 10,
      'wife.webp': 2, 'painter.webp': 0, 'heroine.webp': 0
    }[key] ?? 6;
    actor.style.setProperty('--portrait-lift', `${lift}px`);
  }
}

// ================= 2. 弹窗安全展开/收卷（杜绝快速切换时的定时器竞态） =================
function syncScrollFadeHint(modalEl) {
  const sheet = modalEl ? modalEl.querySelector('.book-sheet') : null;
  if (!sheet) return;
  const update = () => {
    const canScrollMore = (sheet.scrollHeight - sheet.clientHeight - sheet.scrollTop) > 8;
    sheet.classList.toggle('is-scrollable', canScrollMore);
  };
  if (!sheet._scrollFadeBound) {
    sheet._scrollFadeBound = true;
    sheet.addEventListener('scroll', update, { passive: true });
  }
  requestAnimationFrame(update);
}

function openModalSafely(el) {
  if (!el) return;
  if (el._closeTimer) {
    clearTimeout(el._closeTimer);
    el._closeTimer = null;
  }
  el.classList.remove('closing');
  el.classList.add('open');
  syncScrollFadeHint(el);
}

function closeModalWithMotion(el) {
  if (!el || !el.classList.contains('open')) return;
  if (el._closeTimer) clearTimeout(el._closeTimer);
  const wasChoosing = el.classList.contains('choosing');
  el.classList.remove('open');
  el.classList.add('closing');
  el._closeTimer = setTimeout(() => {
    el.classList.remove('closing');
    if (wasChoosing) el.classList.remove('choosing');
    el._closeTimer = null;
  }, 220);
}

// 全局按钮水墨晕染涟漪动效
document.addEventListener('pointerdown', (e) => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled || btn.classList.contains('board-prop-btn') || btn.classList.contains('art-hotspot')) return;
  const pos = getComputedStyle(btn).position;
  if (pos === 'static') return;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 0.95;
  const ripple = document.createElement('span');
  ripple.className = 'ink-ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 380);
});

const SHICHEN = ['戌时', '亥时', '子时', '丑时'];
const ATTR_META = {
  silver: { img: './assets/ui/sycee.webp', label: '银两', unit: '两' },
  rep: { img: './assets/ui/seal.webp', label: '商誉', unit: '' },
  wenxin: { img: './assets/ui/scroll.webp', label: '文心', unit: '' }
};

function renderAttrChipHTML(ef) {
  if (ef.type === 'custom') {
    return `<span class="attr-chip ${ef.tone || 'gold'}">${ef.text}</span>`;
  }
  const meta = ATTR_META[ef.type];
  if (!meta) return '';
  const sign = ef.delta > 0 ? '+' : '';
  const cls = ef.delta > 0 ? (ef.type === 'silver' ? 'gold' : 'pos') : (ef.delta < 0 ? 'neg' : 'cost');
  return `<span class="attr-chip ${cls}" title="${meta.label}"><img src="${meta.img}" alt="${meta.label}" />${sign}${ef.delta}${meta.unit}</span>`;
}

// ================= 3. 全局收益结算面板 + HUD 变动飘字 + 手作印章飘条 =================
let settlementTimer = null;
let prevStats = { silver: state.silver, rep: state.reputation, wenxin: state.wenxin };

function triggerHudDelta(popEl, delta) {
  if (!popEl || !delta) return;
  const box = popEl.parentElement;
  popEl.textContent = `${delta > 0 ? '+' : ''}${delta}`;
  popEl.className = 'hud-delta-pop';
  void popEl.offsetWidth;
  popEl.classList.add(delta > 0 ? 'show-pos' : 'show-neg');
  if (box) {
    box.classList.add('bump');
    setTimeout(() => box.classList.remove('bump'), 220);
  }
}

function showSettlementBanner({ seal = '结算', title = '', multText = '', consumedDish = null, effects = [] }) {
  dom.settlementSeal.textContent = seal;
  dom.settlementTitle.textContent = title;
  dom.settlementMult.textContent = multText;

  const chips = [];
  if (consumedDish && BOARD_RECIPES[consumedDish]) {
    const r = BOARD_RECIPES[consumedDish];
    chips.push(`<span class="attr-chip cost"><img src="${r.img}" alt="${r.name}" />消耗${r.name}×1</span>`);
  }
  for (const ef of effects) {
    if (ef.type === 'custom' || ef.delta !== 0) chips.push(renderAttrChipHTML(ef));
  }
  dom.settlementChips.innerHTML = chips.join('');
  dom.settlementPanel.classList.add('visible');
  if (dom.journalToast.classList.contains('visible')) {
    dom.journalToast.classList.add('below-settlement');
  }

  clearTimeout(settlementTimer);
  settlementTimer = setTimeout(() => {
    dom.settlementPanel.classList.remove('visible');
    dom.journalToast.classList.remove('below-settlement');
  }, 3200);
}

dom.settlementPanel.addEventListener('click', () => {
  clearTimeout(settlementTimer);
  dom.settlementPanel.classList.remove('visible');
  dom.journalToast.classList.remove('below-settlement');
});

function spawnSealActionFloat(htmlContent) {
  if (!dom.sealFxAnchor) return;
  const el = document.createElement('div');
  el.className = 'seal-float-pill';
  el.innerHTML = htmlContent;
  dom.sealFxAnchor.appendChild(el);
  setTimeout(() => el.remove(), 1900);
}

let toastTimer = null;
function showToast(text, cls = '') {
  if (!text) return;
  const below = dom.settlementPanel.classList.contains('visible') ? 'below-settlement' : '';
  dom.journalToast.textContent = text;
  dom.journalToast.className = `journal-toast visible ${below} ${cls}`.trim();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.journalToast.classList.remove('visible', 'below-settlement'), 2600);
}
function shakeTavern() { dom.shell.classList.remove('shake-screen'); void dom.shell.offsetWidth; dom.shell.classList.add('shake-screen'); }
function triggerGoldenBurst() { dom.shell.classList.remove('golden-burst'); void dom.shell.offsetWidth; dom.shell.classList.add('golden-burst'); }

function spawnCounterFloat(text, isBad = false) {
  const el = document.createElement('div');
  el.className = `counter-float-text ${isBad ? 'bad' : ''}`;
  el.textContent = text;
  dom.counterFxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

function switchView(mode) {
  state.viewMode = mode;
  dom.counterView.classList.toggle('active', mode === 'counter');
  dom.boardView.classList.toggle('active', mode === 'board');
  dom.outdoorView.classList.toggle('active', mode === 'outdoor');
  if (mode === 'counter') hydrateDeferredImages(dom.counterView);
  else if (mode === 'board') hydrateDeferredImages(dom.boardView);
  else if (mode === 'outdoor') { hydrateDeferredImages(dom.outdoorView); playRumorDanmu(); }
  if (mode !== 'outdoor') toggleWorkbench(true);
}

function unlockCodex(id) {
  if (state.unlockedCodex.has(id)) return false;
  state.unlockedCodex.add(id);
  state.reputation = Math.min(120, state.reputation + 2);
  const entry = CODEX_ENTRIES.find((c) => c.id === id);
  if (entry) showToast(`解锁典故：《${entry.title}》（商誉 +2）`, 'gold');
  renderHUD();
  return true;
}

function estimateGuestSilver(g) {
  if (!g) return 0;
  if (g.type === 'libai') return 0;
  if (g.type === 'wife') return 0;
  const basePrice = BOARD_RECIPES[g.needItem].price;
  const hotMult = state.hotDish === g.needItem ? 2 : 1;
  const miracleMult = state.miracleRemaining > 0 ? GAME_CONFIG.miracleTipMultiplier : 1;
  const riddleMult = (g.isRiddle && !g.riddleRevealed) ? 1.5 : 1;
  const nextCombo = state.comboCount + 1;
  const comboMult = nextCombo >= 3 ? 1.3 : (nextCombo === 2 ? 1.15 : 1);
  return Math.round(basePrice * (1 + state.upgrades.gold_sign * 0.2) * hotMult * miracleMult * riddleMult * comboMult);
}

function renderCounterGuest() {
  const g = state.currentGuest;
  document.querySelectorAll('.pick-dish-mini').forEach((b) => {
    b.classList.remove('active-need', 'is-prepared', 'dimmed-while-prepared', 'is-idle');
    if (!g) b.classList.add('is-idle');
  });

  if (!g) {
    if (dom.btnGoOutdoor) dom.btnGoOutdoor.classList.add('is-inviting');
    if (dom.btnGuestProfile) dom.btnGuestProfile.style.display = 'none';
    dom.guestActor.classList.remove('visible');
    dom.orderBubble.classList.remove('visible');
    dom.orderDishRow.style.display = 'flex';
    dom.riddlePlaceholder.style.display = 'none';
    if (dom.preparedReadyPill) dom.preparedReadyPill.style.display = 'none';
    dom.orderDishName.textContent = '静候客官';
    dom.orderDishCount.textContent = '轻点右侧窗边【出街】探索御街';
    dom.orderYieldPreview.innerHTML = '';
    dom.orderPatienceFill.style.width = '0%';
    if (dom.orderPatienceLabel) { dom.orderPatienceLabel.textContent = ''; dom.orderPatienceLabel.classList.remove('is-urgent'); }
    dom.btnServeDish.disabled = true;
    dom.btnServeDish.classList.remove('ready-pulse', 'riddle-mode');
    dom.sealCharTop.textContent = '静';
    dom.sealCharBot.textContent = '候';
    return;
  }

  if (dom.btnGoOutdoor) dom.btnGoOutdoor.classList.remove('is-inviting');
  if (dom.btnGuestProfile) dom.btnGuestProfile.style.display = 'inline-flex';
  dom.guestActor.classList.add('visible');
  dom.orderBubble.classList.add('visible');

  setPortraitSafely(dom.guestPortrait, g.img);
  dom.orderGuestName.textContent = g.name;
  dom.orderGuestBadge.textContent = g.badge;
  dom.orderGuestLine.textContent = `“${g.line}”`;

  const recipe = BOARD_RECIPES[g.needItem];
  dom.orderDishImg.src = recipe.img;

  if (g.isRiddle && !g.riddleRevealed) {
    dom.orderDishRow.style.display = 'none';
    dom.riddlePlaceholder.style.display = 'block';
    dom.btnRiddleHint.style.display = 'inline-block';
  } else {
    dom.orderDishRow.style.display = 'flex';
    dom.riddlePlaceholder.style.display = 'none';
    dom.btnRiddleHint.style.display = 'none';
    const tile = document.querySelector(`.pick-dish-mini[data-pick="${g.needItem}"]`);
    if (tile) tile.classList.add('active-need');
  }

  dom.orderDishName.textContent = recipe.name;
  dom.orderDishCount.textContent = g.remaining > 1 ? `所需 ${g.remaining} 壶` : '所需 1 份';

  if (g.type === 'libai') {
    dom.orderYieldPreview.innerHTML = '赠酒 · 触发诗壁生辉 2×';
  } else if (g.type === 'wife') {
    dom.orderYieldPreview.innerHTML = '倾听 · 触发义利抉择';
  } else {
    const est = estimateGuestSilver(g);
    const hotTag = state.hotDish === g.needItem ? '热销2× ' : '';
    const extraWen = (state.upgrades.tea_service * 2) + (state.fineMaterial ? 3 : 0);
    const extraRep = state.upgrades.tea_service * 2;
    const extraParts = [];
    if (extraWen > 0) extraParts.push(`+${extraWen}文心`);
    if (extraRep > 0) extraParts.push(`+${extraRep}商誉`);
    const extraStr = extraParts.length ? ` · ${extraParts.join(' ')}` : '';
    dom.orderYieldPreview.innerHTML = `<img src="./assets/ui/sycee.webp" alt="银" />${hotTag}+${est}两${extraStr}`;
  }

  if (state.preparedDish) {
    const prepName = BOARD_RECIPES[state.preparedDish]?.name || '菜品';
    if (dom.preparedReadyPill) {
      dom.preparedReadyPill.style.display = 'inline-flex';
      dom.preparedReadyText.textContent = `已备好【${prepName}】· 轻触右印呈上`;
    }
    document.querySelectorAll('.pick-dish-mini').forEach((b) => {
      if (b.dataset.pick === state.preparedDish) b.classList.add('is-prepared');
      else b.classList.add('dimmed-while-prepared');
    });
    dom.btnServeDish.disabled = false;
    dom.btnServeDish.classList.remove('riddle-mode');
    dom.btnServeDish.classList.add('ready-pulse');
    dom.sealCharTop.textContent = '上';
    dom.sealCharBot.textContent = (state.preparedDish === 'wine' || state.preparedDish === 'plum_wine') ? '酒' : '菜';
  } else {
    if (dom.preparedReadyPill) dom.preparedReadyPill.style.display = 'none';
    const isUnrevealedRiddle = Boolean(g.isRiddle && !g.riddleRevealed);
    dom.btnServeDish.disabled = isUnrevealedRiddle;
    dom.btnServeDish.classList.remove('ready-pulse');
    dom.btnServeDish.classList.toggle('riddle-mode', isUnrevealedRiddle);
    dom.sealCharTop.textContent = isUnrevealedRiddle ? '选' : '手';
    dom.sealCharBot.textContent = isUnrevealedRiddle ? '菜' : '作';
  }
}

function updateGuestPatienceBar() {
  const g = state.currentGuest;
  if (!g) return;
  const ratio = Math.max(0, Math.min(1, 1 - g.waitedSec / g.maxPatienceSec));
  dom.orderPatienceFill.style.width = `${(ratio * 100).toFixed(1)}%`;
  dom.orderPatienceFill.style.backgroundColor = ratio < 0.25 ? '#a83226' : (ratio < 0.5 ? '#c4923a' : '#5c9184');
  if (dom.orderPatienceLabel) {
    const remSec = Math.max(0, Math.ceil(g.maxPatienceSec - g.waitedSec));
    const urgent = ratio < 0.25;
    dom.orderPatienceLabel.classList.toggle('is-urgent', urgent);
    dom.orderPatienceLabel.textContent = urgent ? `将离 · 剩${remSec}秒` : `耐心 ${remSec}秒`;
  }
}

let hudSnap = {};
function renderHUD() {
  const ratio = Math.min(1, state.dayElapsedSec / GAME_CONFIG.dayDurationSec);
  const shichenIdx = Math.min(SHICHEN.length - 1, Math.floor(ratio * SHICHEN.length));
  const dayStr = `第${state.day}夜 · ${SHICHEN[shichenIdx]}`;
  const pctStr = `${(ratio * 100).toFixed(1)}%`;
  const lateNight = shichenIdx >= 2;
  if (hudSnap.dayStr !== dayStr) {
    hudSnap.dayStr = dayStr;
    dom.statDay.textContent = dayStr;
  }
  if (hudSnap.lateNight !== lateNight) {
    hudSnap.lateNight = lateNight;
    if (dom.outdoorView) dom.outdoorView.classList.toggle('is-late-night', lateNight);
  }
  if (hudSnap.pctStr !== pctStr) {
    hudSnap.pctStr = pctStr;
    dom.nightProgressFill.style.width = pctStr;
  }

  // 检测数值变化并弹出实时增减飘字
  if (state.silver !== prevStats.silver) triggerHudDelta(dom.popSilver, state.silver - prevStats.silver);
  if (state.reputation !== prevStats.rep) triggerHudDelta(dom.popRep, state.reputation - prevStats.rep);
  if (state.wenxin !== prevStats.wenxin) triggerHudDelta(dom.popWenxin, state.wenxin - prevStats.wenxin);
  prevStats = { silver: state.silver, rep: state.reputation, wenxin: state.wenxin };

  dom.statSilver.textContent = state.silver;
  dom.statRep.textContent = state.reputation;
  dom.statWenxin.textContent = state.wenxin;
  const silverBox = dom.statSilver.parentElement;
  const repBox = dom.statRep.parentElement;
  const wenxinBox = dom.statWenxin.parentElement;
  silverBox.classList.toggle('is-zero', state.silver === 0);
  silverBox.classList.toggle('is-danger', state.silver < 30);
  silverBox.classList.toggle('is-critical', state.silver < 0);
  repBox.classList.toggle('is-zero', state.reputation === 0);
  repBox.classList.toggle('is-danger', state.reputation < 30);
  wenxinBox.classList.toggle('is-zero', state.wenxin === 0);
  wenxinBox.classList.toggle('is-good', state.wenxin >= 15);

  const tallyStr = `今夜 +${state.dayEarnedSilver}两 · ${state.dayServedCount}位`;
  if (dom.tallyCounterText) {
    if (hudSnap.tallyStr !== tallyStr) {
      hudSnap.tallyStr = tallyStr;
      dom.tallyCounterText.textContent = tallyStr;
      const chip = dom.tallyCounterText.parentElement;
      if (chip) chip.classList.toggle('is-zero', state.dayEarnedSilver === 0 && state.dayServedCount === 0);
    }
  }

  if (state.comboCount >= 2) {
    dom.comboPill.classList.add('active');
    dom.comboPill.textContent = state.comboCount >= 4 ? `满堂彩 ${state.comboCount}连击` : `绝品 ${state.comboCount}连击`;
  } else {
    dom.comboPill.classList.remove('active');
  }
  dom.codexCount.textContent = `${state.unlockedCodex.size}/${CODEX_ENTRIES.length}`;
  if (dom.menuPause) {
    const canPause = state.viewMode === 'counter' && !state.modalOpen && !state.gameOver;
    dom.menuPause.disabled = !canPause;
    if (dom.menuPauseState) {
      dom.menuPauseState.textContent = !canPause ? '已暂歇' : (state.paused ? '已暂停' : '播放中');
    }
  }

  if (dom.pauseBanner) {
    dom.pauseBanner.classList.toggle('active', state.paused && !state.modalOpen && !state.gameOver && state.viewMode === 'counter');
  }
  if (state.miracleRemaining > 0) {
    dom.miracleBanner.classList.add('active');
    dom.miracleTimer.textContent = `${state.miracleRemaining.toFixed(1)}秒`;
  } else dom.miracleBanner.classList.remove('active');
  if (dom.workbenchPanel?.classList.contains('open') && dom.workbenchTime) {
    dom.workbenchTime.textContent = dom.statDay.textContent;
  }
}

const TONE_LABEL = { neutral: '街谈', pos: '佳话', warn: '警语' };

function setRumor(text, tone = 'neutral', bias = null) {
  state.rumor = { text, tone, bias };
  state.rumorLog.push({ text, tone });
  if (state.rumorLog.length > 6) state.rumorLog.shift();
  if (state.viewMode === 'outdoor') playRumorDanmu();
}

function playRumorDanmu() {
  if (!dom.rumorLaneA || !dom.rumorLaneB) return;
  const { text, tone } = state.rumor;
  dom.rumorLaneA.replaceChildren();
  dom.rumorLaneB.replaceChildren();

  // v45：取消同句重复回声，主笺单条舒缓飘过水面；仅存在另一条不同历史风闻时才错峰 5.5 秒飘出第二条
  const main = document.createElement('div');
  main.className = `rumor-slip tone-${tone}`;
  main.textContent = `${TONE_LABEL[tone] || '街谈'} · ${text}`;
  dom.rumorLaneA.appendChild(main);
  main.addEventListener('animationend', () => main.remove(), { once: true });

  const prevOther = [...(state.rumorLog || [])].reverse().find((it) => it && it.text && it.text !== text);
  let second = null;
  if (prevOther) {
    second = document.createElement('div');
    second.className = `rumor-slip tone-${prevOther.tone || 'neutral'} is-echo`;
    second.textContent = `${TONE_LABEL[prevOther.tone] || '街谈'} · ${prevOther.text}`;
    dom.rumorLaneB.appendChild(second);
    second.addEventListener('animationend', () => second.remove(), { once: true });
  }

  setTimeout(() => {
    main.remove();
    if (second) second.remove();
  }, 24000);
}

function toggleWorkbench(forceClose = false) {
  const btn = dom.workbenchBtn;
  const panel = dom.workbenchPanel;
  if (!btn || !panel) return;
  const isOpen = panel.classList.contains('open');
  const willOpen = !forceClose && !isOpen;
  // v46 B4：备忘手账只能在门外御街视角主动打开，严禁在柜台/案板视角被误触弹出
  if (willOpen && state.viewMode !== 'outdoor') return;

  if (!willOpen) {
    if (isOpen) {
      closeModalWithMotion(panel);
      state.modalOpen = false;
      state.paused = false;
      renderHUD();
    }
    if (dom.outdoorWorkbench) dom.outdoorWorkbench.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    return;
  }

  state.paused = true;
  state.modalOpen = true;
  renderHUD();
  if (dom.outdoorWorkbench) dom.outdoorWorkbench.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-expanded', 'true');

  if (dom.wbFineMat) dom.wbFineMat.textContent = state.fineMaterial ? '已备好鲜料' : '尚未采买';
  if (dom.wbHotDish) dom.wbHotDish.textContent = state.hotDish ? `${BOARD_RECIPES[state.hotDish].name} 2×` : '尚未打听';
  const cellMat = document.getElementById('wb-cell-mat');
  const cellHot = document.getElementById('wb-cell-hot');
  if (cellMat) cellMat.classList.toggle('is-ready', Boolean(state.fineMaterial));
  if (cellHot) cellHot.classList.toggle('is-ready', Boolean(state.hotDish));
  if (dom.workbenchTime) dom.workbenchTime.textContent = dom.statDay.textContent;

  if (dom.wbRumorList) {
    dom.wbRumorList.replaceChildren();
    const items = state.rumorLog.slice(-4).reverse();
    if (!items.length) {
      const li = document.createElement('li');
      li.textContent = state.rumor.text || '街上是静的，尚无风闻';
      dom.wbRumorList.appendChild(li);
    } else {
      for (const { text, tone } of items) {
        const li = document.createElement('li');
        li.className = tone === 'warn' ? 'tone-warn' : (tone === 'pos' ? 'tone-pos' : '');
        const lbl = TONE_LABEL[tone] || '街谈';
        li.textContent = `${lbl} · ${text}`;
        dom.wbRumorList.appendChild(li);
      }
    }
  }

  openModalSafely(panel);
}

function openGuestProfileModal(g) {
  if (!g) return;
  state.paused = true; state.modalOpen = true; renderHUD();
  const key = g.type === 'normal' ? g.id : g.type;
  const tpl = GUEST_POOL.find((x) => x.id === key);
  const prof = tpl ? tpl.profile : SPECIAL_GUEST_PROFILES[key];
  const cnt = Math.max(1, state.encounters[key] || 1);
  hydrateDeferredImages(dom.guestProfileModal);
  dom.profileGuestName.textContent = g.name;
  dom.profileGuestBadge.textContent = g.badge;
  dom.profileEncounterCount.textContent = `已相遇 ${cnt} 次`;
  setPortraitSafely(dom.profileGuestImg, g.img);

  const items = [
    { label: '身份', text: prof ? prof.identity : '汴梁过客', need: 1 },
    { label: '来历', text: prof ? prof.origin : '夜游御街', need: 1 },
    { label: '偏好', text: prof ? prof.preference : '偏好手作吃食', need: 2 },
    { label: '隐藏需求', text: prof ? prof.hiddenNeed : '以诚相待即可结缘', need: 3 }
  ];
  dom.profileRows.innerHTML = items.map((it) => {
    const unlocked = cnt >= it.need;
    return `<div class="profile-row ${unlocked ? '' : 'locked'}"><strong>${it.label}</strong><p>${unlocked ? it.text : `再遇 ${it.need - cnt} 次即可知晓`}</p></div>`;
  }).join('');
  openModalSafely(dom.guestProfileModal);
}

function closeGuestProfileModal() {
  closeModalWithMotion(dom.guestProfileModal);
  state.modalOpen = false; state.paused = false; renderHUD();
}

function openCodexModal() {
  state.paused = true; state.modalOpen = true; renderHUD();
  dom.codexList.innerHTML = CODEX_ENTRIES.map((item) => {
    if (!state.unlockedCodex.has(item.id)) {
      return `<article class="codex-card locked"><div class="codex-card-head"><span class="codex-card-title">未解锁 · ${item.title}</span><span class="codex-source">${item.source}</span></div><p class="codex-note">解锁条件：${item.unlockHint}</p></article>`;
    }
    return `<article class="codex-card"><div class="codex-card-head"><span class="codex-card-title">${item.title}</span><span class="codex-source">${item.source}</span></div><blockquote class="codex-quote">${item.quote}</blockquote><p class="codex-note">${item.note}</p></article>`;
  }).join('');
  openModalSafely(dom.codexModal);
}

function closeCodexModal() {
  closeModalWithMotion(dom.codexModal); state.modalOpen = false; state.paused = false; renderHUD();
}

function openLedgerModal(onBuyUpgrade, onNextDay) {
  state.paused = true; state.modalOpen = true; unlockCodex('ledger_reinvest');
  dom.ledgerTitle.textContent = `第${state.day}夜 · 梦华账本`;
  dom.ledgerEarned.textContent = `+${state.dayEarnedSilver}两`;
  dom.ledgerServed.textContent = `${state.dayServedCount}位`;
  dom.ledgerRep.textContent = state.reputation;
  dom.ledgerWenxin.textContent = `${state.wenxin}点`;
  if (dom.ledgerNarrative) {
    const recent = state.dayChoiceLog.slice(-3);
    const itemsHtml = recent.length
      ? recent.map((t) => `<li>${t}</li>`).join('')
      : `<li>今夜安稳守铺，亲手招待了 ${state.dayServedCount} 位过客。</li>`;
    const warnCls = state.rumor.tone === 'warn' ? 'warn' : (state.rumor.tone === 'pos' ? 'pos' : '');
    dom.ledgerNarrative.innerHTML = `<div class="ledger-narrative-head">今夜你做了这几件事：</div><ul>${itemsHtml}</ul><div class="ledger-rumor-line ${warnCls}">街上开始有人说：${state.rumor.text}</div>`;
  }

  if (state.wenxin >= 12) dom.ledgerReview.textContent = '《梦华录》评语：以诗会友、义利兼顾，满城皆称“儒雅文商”！';
  else if (state.dayEarnedSilver >= 120) dom.ledgerReview.textContent = '《梦华录》评语：灯火彻夜、日进斗金，颇有汴京大贾之风！';
  else dom.ledgerReview.textContent = '《梦华录》评语：细水长流、手作匠心，明日可添置招牌广纳客源。';

  function renderUpgrades() {
    dom.upgradeList.innerHTML = '';
    for (const up of UPGRADES) {
      const lv = state.upgrades[up.id], isMax = lv >= up.maxLevel, cost = up.baseCost + lv * 50;
      const row = document.createElement('div');
      row.className = 'upgrade-row';
      row.innerHTML = `<div class="upgrade-info"><strong>${up.name} (Lv.${lv}/${up.maxLevel})</strong><span>${up.desc}</span></div><button type="button" class="seal-btn upgrade-buy-btn" ${isMax || state.silver < cost ? 'disabled' : ''}>${isMax ? '已满级' : `${cost}两`}</button>`;
      row.querySelector('button').addEventListener('click', () => { if (onBuyUpgrade(up.id, cost)) { renderUpgrades(); renderHUD(); } });
      dom.upgradeList.appendChild(row);
    }
  }
  renderUpgrades();
  dom.btnNextDay.disabled = false;
  dom.btnNextDay.textContent = `开启第${state.day + 1}夜`;
  dom.btnNextDay.onclick = () => {
    if (dom.btnNextDay.disabled) return;
    dom.btnNextDay.disabled = true;
    closeModalWithMotion(dom.ledgerModal);
    setTimeout(onNextDay, 210);
  };
  openModalSafely(dom.ledgerModal);
  renderHUD();
}

// ================= 4. 重构 AVG 两段式抉择心流（读完台词 → 点击暗化 + 落花展开图标选项） =================
let avgTypeTimer = null, avgFullText = '', avgOnPanelClick = null;
let avgHasChoices = false, avgChoicesRevealed = false;
let avgPendingStoryChoices = [], avgPendingOnDismiss = null;

function spawnAvgPetals() {
  if (!dom.avgPetalLayer) return;
  dom.avgPetalLayer.innerHTML = '';
  // v41 景深轻盈粒子：6枚不规则透明飘瓣(3D慢速翻落) + 6枚微光琉璃光尘，静谧透气不抢字
  const petalTones = [
    ['#fff7f0', '#f7cfc0'],
    ['#f2fffb', '#b8ece0'],
    ['#fffbe8', '#f5dfa0']
  ];
  for (let i = 0; i < 6; i++) {
    const p = document.createElement('span');
    const isFar = i % 2 === 1;
    p.className = `avg-petal ${isFar ? 'is-far' : 'is-near'}`;
    const [c1, c2] = petalTones[i % petalTones.length];
    const size = isFar ? (11 + Math.random() * 4) : (15 + Math.random() * 5);
    p.style.left = `${6 + i * 16 + Math.random() * 8}%`;
    p.style.width = `${size.toFixed(1)}px`;
    p.style.height = `${(size * 0.72).toFixed(1)}px`;
    p.style.setProperty('--dur', `${(9.5 + Math.random() * 5.0).toFixed(2)}s`);
    p.style.setProperty('--delay', `${(-Math.random() * 8.0).toFixed(2)}s`);
    p.style.setProperty('--sway', `${(28 + Math.random() * 34).toFixed(0)}px`);
    p.innerHTML = `<svg viewBox="0 0 24 18" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="ptg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}" stop-opacity="0.9"/><stop offset="100%" stop-color="${c2}" stop-opacity="0.65"/></linearGradient></defs><path d="M2,11 C4,3 14,1 22,5 C20,13 12,17 4,15 C2.5,14.5 1.8,13 2,11 Z" fill="url(#ptg${i})"/></svg>`;
    dom.avgPetalLayer.appendChild(p);
  }
  for (let j = 0; j < 6; j++) {
    const m = document.createElement('span');
    m.className = `avg-mote ${j % 2 === 0 ? 'is-gold' : 'is-aqua'}`;
    const sz = 4 + Math.random() * 5;
    m.style.left = `${10 + j * 15 + Math.random() * 8}%`;
    m.style.bottom = `${8 + Math.random() * 48}%`;
    m.style.width = `${sz.toFixed(1)}px`;
    m.style.height = `${sz.toFixed(1)}px`;
    m.style.setProperty('--dur', `${(10 + Math.random() * 6).toFixed(2)}s`);
    m.style.setProperty('--delay', `${(-Math.random() * 6).toFixed(2)}s`);
    dom.avgPetalLayer.appendChild(m);
  }
}

function revealAvgChoices() {
  if (!avgHasChoices || avgChoicesRevealed) return;
  avgChoicesRevealed = true;
  dom.avgOverlay.classList.add('choosing');
  dom.avgChoices.classList.add('revealed');
  dom.avgNextTri.style.display = 'none';
  if (dom.btnAvgCollapse) dom.btnAvgCollapse.style.display = 'inline-block';
  spawnAvgPetals();
}

function collapseAvgChoices() {
  if (!avgHasChoices || !avgChoicesRevealed) return;
  avgChoicesRevealed = false;
  hydrateDeferredImages(dom.avgOverlay);
  dom.avgOverlay.classList.remove('choosing');
  dom.avgChoices.classList.remove('revealed');
  if (dom.btnAvgCollapse) dom.btnAvgCollapse.style.display = 'none';
  dom.avgNextTri.style.display = 'inline';
  const isPoemStep = Boolean(dom.avgChoices.querySelector('.poem-eye'));
  dom.avgNextTri.textContent = isPoemStep ? '▾ 轻触读诗眼' : '▾ 轻触抉择';
}

if (dom.btnAvgCollapse) {
  dom.btnAvgCollapse.addEventListener('click', (e) => {
    e.stopPropagation();
    collapseAvgChoices();
  });
}
if (dom.avgPortraitWrap) {
  dom.avgPortraitWrap.addEventListener('click', (e) => {
    if (avgChoicesRevealed) {
      e.stopPropagation();
      collapseAvgChoices();
    }
  });
}

function startAvgTypewriter(text) {
  clearInterval(avgTypeTimer);
  avgFullText = text;
  dom.avgText.textContent = '';
  let i = 0;
  avgTypeTimer = setInterval(() => {
    i += 1;
    dom.avgText.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(avgTypeTimer);
      avgTypeTimer = null;
    }
  }, 28);
}

function handleAvgAdvanceClick(e) {
  if (e.target.closest('.avg-choice-btn, #btn-avg-collapse')) return;
  if (avgTypeTimer) {
    clearInterval(avgTypeTimer);
    avgTypeTimer = null;
    dom.avgText.textContent = avgFullText;
    return;
  }
  if (avgHasChoices && !avgChoicesRevealed) {
    revealAvgChoices();
    return;
  }
  if (!avgHasChoices && avgOnPanelClick) {
    avgOnPanelClick();
  }
}

dom.avgStage.addEventListener('click', handleAvgAdvanceClick);
dom.avgBackdrop.addEventListener('click', handleAvgAdvanceClick);

function parseChoiceRows(ch) {
  const costs = [];
  const gains = [];
  let delayed = ch.delayed || '';
  const unitMap = { silver: '两', rep: '商誉', wenxin: '文心' };

  for (const ef of (ch.effects || [])) {
    if (ef.type === 'custom') {
      if (/第\d夜回报/.test(ef.text)) {
        delayed = ef.text;
      } else {
        gains.push(ef.text);
      }
    } else if (ef.delta < 0) {
      costs.push(`${ef.delta}${unitMap[ef.type] || ''}`);
    } else if (ef.delta > 0) {
      gains.push(`+${ef.delta}${unitMap[ef.type] || ''}`);
    }
  }
  return {
    costText: costs.join(' · '),
    gainText: gains.join(' · ') || ch.desc || '',
    delayedText: delayed
  };
}

function renderStoryChoicesList(choices) {
  dom.avgChoices.innerHTML = '';
  const parsed = choices.map((ch) => ({ ch, ...parseChoiceRows(ch) }));
  const groupHasDelayed = parsed.some((p) => Boolean(p.delayedText));

  for (const item of parsed) {
    const { ch, costText, gainText, delayedText } = item;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'avg-choice-btn';
    if (ch.disabled) {
      btn.disabled = true;
      btn.dataset.disabledReason = ch.disabledReason || '暂不可选';
    }
    const tagText = ch.subtitle || ch.tag || '';
    const tagHtml = tagText ? `<em class="choice-tag">${tagText}</em>` : '';
    const gainCls = (!costText && /^(返回|保留|立刻)/.test(gainText)) ? 'choice-gain is-neutral' : 'choice-gain';
    const row2 = (costText || gainText)
      ? `<span class="choice-row-2"><span class="choice-cost">${costText || '&nbsp;'}</span><span class="${gainCls}">${gainText || '&nbsp;'}</span></span>`
      : '';
    const row3 = groupHasDelayed
      ? `<span class="choice-row-3 ${delayedText ? '' : 'is-none'}">${delayedText || '无后续回报'}</span>`
      : '';

    btn.innerHTML = `<span class="choice-row-1"><strong>${ch.title}</strong>${tagHtml}</span>${row2}${row3}`;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (ch.disabled || btn.disabled) return;
      btn.disabled = true;
      clearInterval(avgTypeTimer);
      avgTypeTimer = null;
      ch.onSelect();
    });
    dom.avgChoices.appendChild(btn);
  }
}

function openAvgDialogue({ portrait, speaker, sub, text, showPoem = false, poem = null, insights = [], poemKey = null, choices = [], onDismiss = null, isOutdoorEncounter = false }) {
  state.paused = true;
  state.modalOpen = true;
  renderHUD();

  const hasInsights = Boolean(poem && insights && insights.length > 0);
  avgHasChoices = hasInsights || choices.length > 0;
  avgChoicesRevealed = false;
  avgPendingStoryChoices = choices;
  avgPendingOnDismiss = onDismiss;
  dom.avgOverlay.classList.remove('choosing');
  dom.avgOverlay.classList.toggle('is-outdoor-encounter', Boolean(isOutdoorEncounter));
  dom.avgChoices.classList.remove('revealed');
  if (dom.btnAvgCollapse) dom.btnAvgCollapse.style.display = 'none';
  if (dom.avgPetalLayer) dom.avgPetalLayer.innerHTML = '';

  dom.avgPortrait.style.animation = 'none';
  void dom.avgPortrait.offsetWidth;
  dom.avgPortrait.style.animation = '';
  setPortraitSafely(dom.avgPortrait, portrait);

  dom.avgSpeakerName.textContent = speaker;
  dom.avgSpeakerSub.textContent = sub ? `· ${sub}` : '';
  dom.avgPoemCard.classList.toggle('visible', showPoem);

  if (dom.avgPoemEyeQuote) {
    if (hasInsights && !showPoem) {
      dom.poemEyeSrc.textContent = `诗眼 · ${poem.source}`;
      dom.poemEyeLine.textContent = `“${poem.line}”`;
      dom.avgPoemEyeQuote.style.display = 'block';
    } else {
      dom.avgPoemEyeQuote.style.display = 'none';
    }
  }

  dom.avgChoices.innerHTML = '';
  dom.avgNextTri.style.display = 'inline';
  dom.avgNextTri.textContent = hasInsights ? '▾ 轻触读诗眼' : (choices.length > 0 ? '▾ 轻触抉择' : '▾');
  avgOnPanelClick = avgHasChoices ? null : onDismiss;

  if (hasInsights) {
    for (const ins of insights) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avg-choice-btn poem-eye';
      btn.innerHTML = `<span class="choice-row-1"><strong>${ins.text}</strong><em class="choice-tag">诗眼解读</em></span>`;
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (btn.disabled) return;
        dom.avgChoices.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        clearInterval(avgTypeTimer);
        avgTypeTimer = null;
        if (ins.wenxinDelta) state.wenxin += ins.wenxinDelta;
        if (ins.correct && poemKey) state.poemSolved.add(poemKey);
        recordChoice(ins.log || `解读「${poem.source}」：${ins.text}`, ins.path || 'wen', 1);
        renderHUD();
        if (ins.correct) {
          showToast(`【诗眼通透】读懂诗意，文心 +${ins.wenxinDelta}点`, 'gold');
        } else if (ins.wenxinDelta > 0) {
          showToast(`【略有体悟】文心 +${ins.wenxinDelta}点`);
        } else {
          showToast('【浮光掠影】未尽得诗中深意，仍可继续应对');
        }
        if (avgPendingStoryChoices.length > 0) {
          renderStoryChoicesList(avgPendingStoryChoices);
        } else {
          dom.avgChoices.innerHTML = '';
          dom.avgChoices.classList.remove('revealed');
          avgHasChoices = false;
          avgOnPanelClick = avgPendingOnDismiss;
          dom.avgNextTri.style.display = 'inline';
          dom.avgNextTri.textContent = '▾ 轻触继续';
        }
      });
      dom.avgChoices.appendChild(btn);
    }
  } else {
    renderStoryChoicesList(choices);
  }

  openModalSafely(dom.avgOverlay);
  startAvgTypewriter(text);
}

function closeAvgDialogue() {
  clearInterval(avgTypeTimer);
  avgTypeTimer = null;
  avgOnPanelClick = null;
  avgHasChoices = false;
  avgChoicesRevealed = false;
  if (dom.avgPetalLayer) dom.avgPetalLayer.innerHTML = '';
  if (dom.btnAvgCollapse) dom.btnAvgCollapse.style.display = 'none';
  dom.avgOverlay.classList.remove('is-outdoor-encounter');
  closeModalWithMotion(dom.avgOverlay);
}

function renderEndingMeta() {
  if (dom.endingPathsBar) {
    const mkDots = (v) => {
      const filled = Math.max(0, Math.min(4, Math.round(v / 2.2)));
      return '●'.repeat(filled) + '○'.repeat(4 - filled);
    };
    dom.endingPathsBar.innerHTML = [
      `<span class="path-meter wen">文脉 <span class="path-dots">${mkDots(state.paths.wen)}</span></span>`,
      `<span class="path-meter trade">商道 <span class="path-dots">${mkDots(state.paths.trade)}</span></span>`,
      `<span class="path-meter heart">人情 <span class="path-dots">${mkDots(state.paths.heart)}</span></span>`
    ].join('');
  }
  if (dom.endingNotes) {
    const notes = state.choiceLog.slice(-3);
    const listHtml = notes.length
      ? notes.map((n) => `<li>${n}</li>`).join('')
      : '<li>三夜灯火无波，安稳守住了御街这一方酒肆。</li>';
    dom.endingNotes.innerHTML = `<div class="ending-notes-title">商道手记：</div><ul>${listHtml}</ul>`;
  }
  dom.endSilver.textContent = `${state.silver}两`;
  dom.endServed.textContent = `${state.totalServedCount}位`;
  dom.endWenxin.textContent = `${state.wenxin}点`;
  dom.endCodex.textContent = `${state.unlockedCodex.size}/${CODEX_ENTRIES.length}`;
}

function openThreeNightEnding() {
  state.gameOver = true; state.paused = true; state.modalOpen = true;
  hydrateDeferredImages(dom.endingModal);
  dom.endingSeal.textContent = '三夜商道总评';

  const { wen, trade, heart } = state.paths;
  const maxP = Math.max(wen, trade, heart);
  const minP = Math.min(wen, trade, heart);

  let title = '', desc = '', emblem = null;

  // 1. 失败优先
  if (state.reputation <= 0) {
    title = '《众叛亲离》';
    desc = '你推烈酒让商妇哭了一夜，把书生的诗当噱头，把画师的颜料算进成本。第三夜没人再进门。孟元老路过只写一句：「有楼焉，灯亮而座空。」';
  } else if (state.silver <= GAME_CONFIG.bankruptSilver) {
    title = '《账房跑路》';
    desc = '账上的窟窿再也填不上。那晚你摘下最后一对红灯笼，从后门走了。御街的灯照常亮着，只是少了一盏写着「梦」字的。';
  }
  // 2. 隐藏结局《三不朽》
  else if (maxP - minP <= 1 && state.wenxin >= 12 && state.silver >= 180 && state.totalServedCount >= 25) {
    title = '《三不朽》';
    desc = '孟元老在书里写下了你——不是为了诗，不是为了钱，也不是为了人情，而是你居然三样都做到了。古人云立德、立功、立言，你在一间小酒楼里，把这三件事做了一遍。';
    emblem = './assets/ui/ending_scholar.webp';
  }
  // 3. 三大路线判定
  else if (wen >= trade && wen >= heart) {
    if (state.wenxin >= 12) {
      title = '《一代儒商》';
      desc = '三夜灯火，你以义制利、以诗会友。孟元老写：「御街有梦华楼，壁有太白旧题，座有君子。」百年后人们记得的不是酒价，是那面墙。';
      emblem = './assets/ui/ending_scholar.webp';
    } else if (state.wenxin <= 3 && !state.investments.scholar && !state.investments.painter && state.wifeChoseLiquor) {
      title = '《饥寒书生》';
      desc = '你把书生的墨宝换了三十两，把灯谜卖给了隔壁。第三夜他没再来。画师临走前把石青撒进汴河：丹青不遇知音，不如喂鱼。';
    } else {
      title = '《青灯书肆》';
      desc = '梦华楼没成为最赚钱的酒楼，却成了汴梁文人的据点。夜里常有穷书生来蹭一盏灯，你从来不赶。账薄了些，但墙上快挂满字了。';
      emblem = './assets/ui/ending_scholar.webp';
    }
  } else if (trade >= wen && trade >= heart) {
    if (state.silver >= 180) {
      title = '《汴京大贾》';
      desc = '你算无遗策，商情、灯市、引流，每一两银子都生出了下一两。三年后梦华楼成了御街首富，账房先生姓孟——对，就是写《东京梦华录》的那位。';
      emblem = './assets/ui/ending_merchant.webp';
    } else {
      title = '《御街灯市》';
      desc = '你没成为首富，但你点的那排灯成了御街一景。往来客商都认得「梦华楼的红灯」，说那光里有股人情味。';
      emblem = './assets/ui/ending_merchant.webp';
    }
  } else {
    if (state.totalServedCount >= 25) {
      title = '《诗酒名楼》';
      desc = '你记得每位客人的酒。商妇再来时你没多问，只是默默温了一盏青梅酿。三年后她说：「整条御街，只有梦华楼记得我丈夫出门那年，我穿的是什么颜色的衣裳。」';
      emblem = './assets/ui/ending_tavern.webp';
    } else {
      title = '《解愁一盏》';
      desc = '生意清淡，但总有人来。失意的人在这里坐一晚上，走时眼里松快些。你没赚到什么钱，只是那盏解愁暖灯，从没熄过。';
      emblem = './assets/ui/ending_tavern.webp';
    }
  }

  dom.endingTitle.textContent = title;
  dom.endingDesc.textContent = desc;
  if (dom.endingEmblemImg) {
    if (emblem) {
      dom.endingEmblemImg.src = emblem;
      dom.endingEmblemImg.style.display = 'block';
    } else {
      dom.endingEmblemImg.style.display = 'none';
    }
  }
  renderEndingMeta();
  openModalSafely(dom.endingModal);
  renderHUD();
}

function checkGameOver() {
  if (state.reputation <= 0 || state.silver <= GAME_CONFIG.bankruptSilver) {
    openThreeNightEnding();
  }
}

return { dom, preloadAllPortraits, hydrateDeferredImages, setPortraitSafely, showSettlementBanner, spawnSealActionFloat, showToast, shakeTavern, triggerGoldenBurst, spawnCounterFloat, switchView, unlockCodex, estimateGuestSilver, renderCounterGuest, updateGuestPatienceBar, renderHUD, setRumor, playRumorDanmu, toggleWorkbench, openGuestProfileModal, closeGuestProfileModal, openCodexModal, closeCodexModal, openLedgerModal, openAvgDialogue, closeAvgDialogue, openThreeNightEnding, checkGameOver };
})();

__M['outdoor'] = (function() {
const { BOARD_RECIPES, DISH_KEYS } = __M['config'];
const { state, recordChoice } = __M['state'];
const { SoundFX } = __M['audio'];
const {
  openAvgDialogue, closeAvgDialogue, renderHUD,
  showToast, unlockCodex, showSettlementBanner, checkGameOver, setRumor
} = __M['ui'];
// v35 一景一器：檐下三灯 & 青荷折扇 专属DOM
const lanternOverlay = document.getElementById('lantern-stage-overlay');
const lanternBackdrop = document.getElementById('lantern-stage-backdrop');
const lanternNote = document.getElementById('lantern-stage-note');
const btnLanternCancel = document.getElementById('btn-lantern-cancel');
const lanternBtns = lanternOverlay ? Array.from(lanternOverlay.querySelectorAll('.lantern-hang-btn')) : [];

const intelOverlay = document.getElementById('intel-fan-overlay');
const intelBackdrop = document.getElementById('intel-fan-backdrop');
const intelSilverPill = document.getElementById('intel-silver-pill');
const btnIntelHot = document.getElementById('btn-intel-hot');
const intelHotSeal = document.getElementById('intel-hot-seal');
const intelHotDesc = document.getElementById('intel-hot-desc');
const intelHotPrice = document.getElementById('intel-hot-price');
const btnIntelMat = document.getElementById('btn-intel-mat');
const intelMatSeal = document.getElementById('intel-mat-seal');
const intelMatDesc = document.getElementById('intel-mat-desc');
const intelMatPrice = document.getElementById('intel-mat-price');
const btnIntelCancel = document.getElementById('btn-intel-cancel');

let pendingSummonCallback = null;
let diegeticBound = false;

function openDiegeticOverlay(el) {
  if (!el) return;
  hydrateDeferredImages(el);
  el.classList.remove('closing');
  el.classList.add('open');
  state.paused = true;
  state.modalOpen = true;
  renderHUD();
}

function closeDiegeticOverlay(el, restoreState = true) {
  if (!el || !el.classList.contains('open')) return;
  el.classList.add('closing');
  window.setTimeout(() => {
    el.classList.remove('open', 'closing');
  }, 210);
  if (restoreState) {
    state.modalOpen = false;
    state.paused = false;
    renderHUD();
  }
}

function bindDiegeticEventsOnce() {
  if (diegeticBound) return;
  diegeticBound = true;

  // 檐下三灯：点任意一盏宫灯即选
  for (const btn of lanternBtns) {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.lantern || 'normal';
      SoundFX.tapProp(3);
      const cb = pendingSummonCallback;
      pendingSummonCallback = null;
      closeDiegeticOverlay(lanternOverlay, false);
      state.modalOpen = false;
      state.paused = false;
      if (typeof cb === 'function') cb(kind);
    });
  }

  const dismissLantern = () => {
    pendingSummonCallback = null;
    closeDiegeticOverlay(lanternOverlay, true);
  };
  if (btnLanternCancel) btnLanternCancel.addEventListener('click', dismissLantern);
  if (lanternBackdrop) lanternBackdrop.addEventListener('click', dismissLantern);

  // 青荷折扇：商情采买双契
  if (btnIntelHot) {
    btnIntelHot.addEventListener('click', () => {
      if (state.hotDish) return;
      if (state.silver >= 15) {
        state.silver -= 15;
        state.hotDish = DISH_KEYS[Math.floor(Math.random() * DISH_KEYS.length)];
        unlockCodex('market_intel');
        SoundFX.serveOk();
        const dishName = BOARD_RECIPES[state.hotDish].name;
        closeDiegeticOverlay(intelOverlay, true);
        renderOutdoorStatus();
        renderHUD();
        showSettlementBanner({
          seal: '商情',
          title: `锁定热销【${dishName}】`,
          multText: '今夜 2×',
          effects: [{ type: 'silver', delta: -15 }, { type: 'custom', text: `${dishName} 售价翻倍`, tone: 'gold' }]
        });
      } else {
        SoundFX.wrong();
        showToast('银两不足15两，暂无法打听商情。', 'warn');
      }
    });
  }

  if (btnIntelMat) {
    btnIntelMat.addEventListener('click', () => {
      if (state.fineMaterial) return;
      if (state.silver >= 20) {
        state.silver -= 20;
        state.fineMaterial = true;
        unlockCodex('market_intel');
        SoundFX.serveOk();
        closeDiegeticOverlay(intelOverlay, true);
        renderOutdoorStatus();
        renderHUD();
        showSettlementBanner({
          seal: '采买',
          title: '已购上等鲜料入库',
          effects: [{ type: 'silver', delta: -20 }, { type: 'custom', text: '今夜每单文心 +3', tone: 'pos' }]
        });
      } else {
        SoundFX.wrong();
        showToast('银两不足20两，暂无法采买上等原料。', 'warn');
      }
    });
  }

  const dismissIntel = () => closeDiegeticOverlay(intelOverlay, true);
  if (btnIntelCancel) btnIntelCancel.addEventListener('click', dismissIntel);
  if (intelBackdrop) intelBackdrop.addEventListener('click', dismissIntel);

  // Esc 快捷退出两处出街特化界面
  window.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    if (lanternOverlay && lanternOverlay.classList.contains('open')) {
      dismissLantern();
    } else if (intelOverlay && intelOverlay.classList.contains('open')) {
      dismissIntel();
    }
  });
}

const OUTDOOR_ENCOUNTERS = [
  {
    portrait: './assets/portraits/scholar.webp',
    speaker: '落榜书生', sub: '御街长桥',
    text: '掌柜的，你也出来透气？方才我在桥头卖字画无人问津，连回乡的盘缠都快凑不齐了……',
    choices: [
      {
        title: '买下墨宝挂进梦华楼', tag: '长线垫付', minSilver: 20,
        effects: [{ type: 'silver', delta: -20 }, { type: 'wenxin', delta: 12 }, { type: 'rep', delta: 10 }, { type: 'custom', text: '第2夜回报 +80两/+10点文心', tone: 'gold' }],
        apply() {
          if (state.silver < 20) {
            return { blocked: true, reply: '（摸了摸袖袋，银两不足20两……）掌柜手头紧，先改用别法相助吧。' };
          }
          state.silver -= 20; state.investments.scholar = true; state.wenxin += 12; state.reputation = Math.min(120, state.reputation + 10);
          recordChoice('在桥头买下书生墨宝挂进梦华楼', 'wen', 2);
          setRumor('掌柜识才惜才', 'pos', 'wen');
          unlockCodex('market_humanity');
          return {
            reply: '书生热泪盈眶：“掌柜大义！他日若得高中，必亲题金匾相赠！”',
            banner: { seal: '奇遇', title: '买下书生墨宝 · 跨夜伏笔已埋', effects: [{ type: 'silver', delta: -20 }, { type: 'wenxin', delta: 12 }, { type: 'rep', delta: 10 }] }
          };
        }
      },
      {
        title: '教他改写为夜市灯谜售卖', tag: '即时分润',
        effects: [{ type: 'silver', delta: 15 }, { type: 'wenxin', delta: 6 }],
        apply() {
          state.silver += 15; state.dayEarnedSilver += 15; state.wenxin += 6;
          recordChoice('教书生将诗作改写为夜市灯谜售卖', 'trade', 1);
          setRumor('善以文墨生财', 'neutral', 'trade');
          unlockCodex('market_intel');
          return {
            reply: '书生恍然大悟：“妙啊！原来文学也能与市井商道相融！”',
            banner: { seal: '润笔', title: '指点灯谜商道 · 书生分润', effects: [{ type: 'silver', delta: 15 }, { type: 'wenxin', delta: 6 }] }
          };
        }
      }
    ]
  },
  {
    portrait: './assets/portraits/painter.webp',
    speaker: '汴京画师', sub: '运河柳岸',
    text: '掌柜快看这运河水色，碧蓝里浮着金柳倒影！我正愁颜料不够，没法把这清透景致画全。',
    choices: [
      {
        title: '资助画师采买石青金粉', tag: '长线资助', minSilver: 15,
        effects: [{ type: 'silver', delta: -15 }, { type: 'wenxin', delta: 10 }, { type: 'rep', delta: 8 }, { type: 'custom', text: '第3夜回报 +100两/+15商誉', tone: 'gold' }],
        apply() {
          if (state.silver < 15) {
            return { blocked: true, reply: '（盘点账房银两不足15两……）画师笑道：无妨，请我喝盏青梅酿便好！' };
          }
          state.silver -= 15; state.investments.painter = true; state.wenxin += 10; state.reputation = Math.min(120, state.reputation + 8);
          recordChoice('资助画师采买石青金粉', 'wen', 2);
          setRumor('资助画师绘夜市', 'pos', 'wen');
          unlockCodex('market_humanity');
          return {
            reply: '画师欣喜作揖：“多谢掌柜成全！我必把梦华楼画成御街最亮眼的一景！”',
            banner: { seal: '奇遇', title: '资助画师采买颜料 · 跨夜伏笔', effects: [{ type: 'silver', delta: -15 }, { type: 'wenxin', delta: 10 }, { type: 'rep', delta: 8 }] }
          };
        }
      },
      {
        title: '请画师回店免费喝盏青梅酿', tag: '即时结缘',
        effects: [{ type: 'wenxin', delta: 6 }, { type: 'rep', delta: 5 }],
        apply() {
          state.wenxin += 6; state.reputation = Math.min(120, state.reputation + 5);
          recordChoice('邀汴京画师回店免费品盏青梅酿', 'heart', 1);
          setRumor('待人宽厚不计利', 'pos', 'heart');
          return {
            reply: '画师笑道：“掌柜真懂风雅，待我收好画卷便登门拜访！”',
            banner: { seal: '结缘', title: '邀画师品青梅酿', effects: [{ type: 'wenxin', delta: 6 }, { type: 'rep', delta: 5 }] }
          };
        }
      }
    ]
  },
  {
    portrait: './assets/portraits/peddler_v2.webp',
    speaker: '御街货郎', sub: '夜市摊头',
    text: '掌柜出来转悠啦？今夜汴京城里都在传，有几位贵客专门奔着清爽手作的吃食来的！',
    choices: [
      {
        title: '顺嘴寒暄 · 打听客群偏好', tag: '广结人缘',
        effects: [{ type: 'silver', delta: 10 }, { type: 'rep', delta: 5 }],
        apply() {
          state.silver += 10; state.dayEarnedSilver += 10; state.reputation = Math.min(120, state.reputation + 5);
          unlockCodex('market_intel');
          return {
            reply: '货郎压低声音：“记好了，客官们最爱看掌柜在案板上慢工细作！”',
            banner: { seal: '商情', title: '货郎引荐熟客', effects: [{ type: 'silver', delta: 10 }, { type: 'rep', delta: 5 }] }
          };
        }
      },
      {
        title: '邀货郎互相引流揽客', tag: '双赢商道',
        effects: [{ type: 'silver', delta: 25 }, { type: 'rep', delta: 4 }],
        apply() {
          state.silver += 25; state.dayEarnedSilver += 25; state.reputation = Math.min(120, state.reputation + 4);
          recordChoice('与御街货郎互推引流揽客', 'trade', 2);
          setRumor('善与街坊联营', 'neutral', 'trade');
          unlockCodex('market_intel');
          return {
            reply: '货郎哈哈大笑：“掌柜真是做生意的奇才，一言为定！”',
            banner: { seal: '联营', title: '御街互推引流结算', effects: [{ type: 'silver', delta: 25 }, { type: 'rep', delta: 4 }] }
          };
        }
      }
    ]
  }
];

let encounterCursor = 0;

function renderOutdoorStatus() {
  const wbFine = document.getElementById('wb-fine-mat');
  const wbHot = document.getElementById('wb-hot-dish');
  if (wbFine) wbFine.textContent = state.fineMaterial ? '已备好鲜料' : '尚未采买';
  if (wbHot) wbHot.textContent = state.hotDish ? `${BOARD_RECIPES[state.hotDish].name} 2×` : '尚未打听';

  // v36 同步右下角书册状态点与四大热点挂签状态
  const dotMat = document.getElementById('memo-dot-mat');
  const dotHot = document.getElementById('memo-dot-hot');
  if (dotMat) dotMat.classList.toggle('is-ready', Boolean(state.fineMaterial));
  if (dotHot) dotHot.classList.toggle('is-ready', Boolean(state.hotDish));

  const hsIntel = document.getElementById('hotspot-intel');
  const intelTag = document.getElementById('hotspot-intel-tag');
  const intelDoneSeal = document.getElementById('hotspot-intel-done');
  const allBought = Boolean(state.fineMaterial && state.hotDish);
  if (hsIntel) hsIntel.classList.toggle('is-done', allBought);
  if (intelTag) intelTag.textContent = allBought ? '商情备妥' : '商情采买';
  if (intelDoneSeal) intelDoneSeal.classList.toggle('visible', allBought);

  const hsLanternBusy = document.getElementById('hotspot-lantern-busy');
  if (hsLanternBusy) hsLanternBusy.classList.toggle('visible', Boolean(state.currentGuest));
}

function triggerOutdoorEncounter() {
  const enc = OUTDOOR_ENCOUNTERS[encounterCursor % OUTDOOR_ENCOUNTERS.length];
  encounterCursor += 1;
  SoundFX.tapProp(1);

  openAvgDialogue({
    portrait: enc.portrait,
    speaker: enc.speaker,
    sub: enc.sub,
    text: enc.text,
    isOutdoorEncounter: true,
    choices: enc.choices.map((c) => ({
      title: c.title,
      tag: c.tag,
      effects: c.effects,
      disabled: Boolean(c.minSilver && state.silver < c.minSilver),
      disabledReason: (c.minSilver && state.silver < c.minSilver) ? '银两不足' : '',
      onSelect: () => {
        const res = c.apply();
        if (res.blocked) SoundFX.wrong();
        else SoundFX.serveOk();
        renderHUD();
        renderOutdoorStatus();
        checkGameOver();
        openAvgDialogue({
          portrait: enc.portrait,
          speaker: enc.speaker,
          sub: res.blocked ? '银两不足' : '回礼',
          text: res.reply,
          isOutdoorEncounter: true,
          onDismiss: () => {
            closeAvgDialogue();
            state.modalOpen = false;
            state.paused = false;
            renderHUD();
            if (res.banner) showSettlementBanner(res.banner);
          }
        });
      }
    }))
  });
}

function triggerOutdoorIntel() {
  bindDiegeticEventsOnce();
  SoundFX.tapProp(2);

  if (intelSilverPill) {
    intelSilverPill.textContent = `囊中银两：${state.silver}两`;
  }

  // 刷新「热销商情」契约状态
  if (btnIntelHot) {
    const owned = Boolean(state.hotDish);
    const short = !owned && state.silver < 15;
    btnIntelHot.classList.toggle('is-owned', owned);
    btnIntelHot.classList.toggle('is-short', short);
    btnIntelHot.disabled = owned || short;
    if (intelHotSeal) {
      intelHotSeal.textContent = owned ? '已定' : (short ? '银两不足' : '商情');
    }
    if (intelHotDesc) {
      intelHotDesc.textContent = owned
        ? `已锁定【${BOARD_RECIPES[state.hotDish].name}】今夜售价 2×`
        : '随机锁定 1 道菜品今夜售价 2×';
    }
    if (intelHotPrice) {
      intelHotPrice.textContent = owned ? '今夜生效' : '-15两';
    }
  }

  // 刷新「上等鲜料」契约状态
  if (btnIntelMat) {
    const owned = Boolean(state.fineMaterial);
    const short = !owned && state.silver < 20;
    btnIntelMat.classList.toggle('is-owned', owned);
    btnIntelMat.classList.toggle('is-short', short);
    btnIntelMat.disabled = owned || short;
    if (intelMatSeal) {
      intelMatSeal.textContent = owned ? '已备' : (short ? '银两不足' : '鲜料');
    }
    if (intelMatDesc) {
      intelMatDesc.textContent = owned
        ? '已入库：今夜每单额外文心 +3'
        : '上等金桂与鲜青梅，今夜每单文心 +3';
    }
    if (intelMatPrice) {
      intelMatPrice.textContent = owned ? '今夜生效' : '-20两';
    }
  }

  openDiegeticOverlay(intelOverlay);
}

function triggerOutdoorLantern(onSummonGuest) {
  bindDiegeticEventsOnce();
  SoundFX.tapProp(3);
  pendingSummonCallback = onSummonGuest;

  const lanternNoteBox = document.getElementById('lantern-note-box');
  if (lanternNote) {
    if (state.currentGuest) {
      const dishHint = state.preparedDish ? `（已备【${BOARD_RECIPES[state.preparedDish].name}】）` : '';
      lanternNote.innerHTML = `前厅尚有<strong class="warn-guest-em">「${state.currentGuest.name}」</strong>候座${dishHint}，另邀新客将请其离席并撤下已备菜品`;
      lanternNote.classList.add('is-warning');
      if (lanternNoteBox) lanternNoteBox.classList.add('is-warning');
    } else {
      lanternNote.textContent = '暮色漫过运河，轻触一盏宫灯，诚邀有缘客官入座';
      lanternNote.classList.remove('is-warning');
      if (lanternNoteBox) lanternNoteBox.classList.remove('is-warning');
    }
  }

  openDiegeticOverlay(lanternOverlay);
}

return { renderOutdoorStatus, triggerOutdoorEncounter, triggerOutdoorIntel, triggerOutdoorLantern };
})();

__M['cookingBoard'] = (function() {
const { BOARD_RECIPES } = __M['config'];
const { SoundFX } = __M['audio'];
const stageEl = document.getElementById('board-stage');
const canvas = document.getElementById('board-canvas');
const ctx = canvas.getContext('2d');
const propsLayer = document.getElementById('board-props-layer');
const titleEl = document.getElementById('board-dish-title');
const gestureHint = document.getElementById('gesture-hint');
const gestureIconImg = document.getElementById('gesture-icon-img');
const semanticWrap = document.getElementById('board-semantic-steps');
const tipBubble = document.getElementById('board-tip-bubble');
const btnBoardHelp = document.getElementById('btn-board-help');
const btnFinish = document.getElementById('btn-finish-dish');

const loadedImgs = {};
function preloadImg(key, src) {
  const im = new Image();
  im.src = src;
  loadedImgs[key] = im;
}

let boardAssetsPreloaded = false;
function ensureBoardAssetsLoaded() {
  if (boardAssetsPreloaded) return;
  boardAssetsPreloaded = true;
  for (const [k, r] of Object.entries(BOARD_RECIPES)) {
    preloadImg(`dish_${k}`, r.img);
  }
  for (const st of [
    'flour_mound', 'cake_base',
    'raw_skewers', 'roasted_skewers',
    'jar_empty', 'jar_filled',
    'pot_cold', 'pot_hot'
  ]) {
    preloadImg(`state_${st}`, `./assets/states/${st}.webp`);
  }
  for (const tp of ['topping_osmanthus', 'topping_herbs', 'topping_plum', 'rock_sugar']) {
    preloadImg(`prop_${tp}`, `./assets/props/${tp}.webp`);
  }
  for (const g of ['circle', 'paint', 'scatter', 'hold', 'swipe']) {
    preloadImg(`gesture_${g}`, `./assets/ui/gesture_${g}.webp`);
  }
}
// v56: 案板 30+ 素材改为进入案板时按需加载，开场零抢带宽

// Offscreen canvases for real brush painting & bottom-up liquid fill masking
const maskCanvas = document.createElement('canvas');
maskCanvas.width = 360;
maskCanvas.height = 360;
const maskCtx = maskCanvas.getContext('2d');

const compCanvas = document.createElement('canvas');
compCanvas.width = 360;
compCanvas.height = 360;
const compCtx = compCanvas.getContext('2d');

const glazeCanvas = document.createElement('canvas');
glazeCanvas.width = 360;
glazeCanvas.height = 360;
const glazeCtx = glazeCanvas.getContext('2d');

let activeDishKey = null;
let stepIdx = 0;
let finished = false;
let isStepTransitioning = false;
let onDoneCb = null;

let gestureProgress = 0;
let isPointerDown = false;
let lastAngle = null;
let lastPointer = null;
let trail = [];
let particles = [];
let completedProps = new Set();
let placedToppings = [];
let paintedCells = new Set();
let sliceSplitGap = 0;
let boardRaf = null;
let lastFrameTime = 0;
let tickSoundCooldown = 0;

function resetSimulatorLayers() {
  isStepTransitioning = false;
  gestureProgress = 0;
  lastAngle = null;
  lastPointer = null;
  trail = [];
  placedToppings = [];
  paintedCells = new Set();
  sliceSplitGap = 0;
  maskCtx.clearRect(0, 0, 360, 360);
}

function resizeBoardCanvas() {
  const rect = stageEl.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 520 ? 1.75 : 2);
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeBoardCanvas);

function spawnPuffCloud(cx, cy) {
  for (let i = 0; i < 11; i++) {
    const ang = (i / 11) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    particles.push({
      kind: 'puff',
      x: cx + Math.cos(ang) * 18, y: cy + Math.sin(ang) * 14,
      vx: Math.cos(ang) * 46, vy: Math.sin(ang) * 32 - 12,
      life: 0.68, maxLife: 0.68, size: 18 + Math.random() * 14,
      tint: i % 2 === 0 ? 'aqua' : 'warm'
    });
  }
}

function spawnParticles(x, y, kind = 'sparkle', count = 6) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = kind === 'wisp' ? (16 + Math.random() * 28) : (24 + Math.random() * 52);
    particles.push({
      kind,
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: kind === 'wisp' ? (Math.random() - 0.5) * 24 : Math.cos(ang) * spd,
      vy: kind === 'drop' ? (-18 - Math.random() * 26) : (kind === 'wisp' ? (-36 - Math.random() * 34) : Math.sin(ang) * spd - 22),
      life: kind === 'wisp' ? 0.95 : 0.85,
      maxLife: kind === 'wisp' ? 0.95 : 0.85,
      size: kind === 'drop' ? (5 + Math.random() * 3.5) : (7 + Math.random() * 6),
      rot: Math.random() * Math.PI
    });
  }
}

function drawPainterlyParticle(p) {
  const ratio = Math.max(0, p.life / p.maxLife);
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = ratio * (p.kind === 'puff' ? 0.62 : 0.88);

  if (p.kind === 'puff') {
    const r = p.size * (1.35 - ratio * 0.45);
    const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
    if (p.tint === 'aqua') {
      g.addColorStop(0, 'rgba(248, 255, 253, 0.92)');
      g.addColorStop(0.55, 'rgba(168, 237, 228, 0.42)');
      g.addColorStop(1, 'rgba(168, 237, 228, 0)');
    } else {
      g.addColorStop(0, 'rgba(255, 252, 242, 0.92)');
      g.addColorStop(0.55, 'rgba(249, 214, 134, 0.36)');
      g.addColorStop(1, 'rgba(249, 214, 134, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 'drop') {
    const r = p.size;
    const g = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.15);
    g.addColorStop(0, 'rgba(255, 252, 236, 0.95)');
    g.addColorStop(0.55, 'rgba(242, 194, 96, 0.82)');
    g.addColorStop(1, 'rgba(168, 237, 228, 0.25)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.35);
    ctx.quadraticCurveTo(r * 1.05, 0, 0, r * 0.95);
    ctx.quadraticCurveTo(-r * 1.05, 0, 0, -r * 1.35);
    ctx.fill();
  } else if (p.kind === 'wisp') {
    const r = p.size * (1.5 - ratio * 0.5);
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.6);
    g.addColorStop(0, 'rgba(252, 255, 254, 0.78)');
    g.addColorStop(0.6, 'rgba(186, 234, 228, 0.32)');
    g.addColorStop(1, 'rgba(186, 234, 228, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.45, r * 0.85, p.rot || 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 'sparkle': 琉璃四芒星与暖金微光
    const r = p.size * (0.65 + 0.45 * ratio);
    ctx.rotate(p.rot || 0);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.4);
    g.addColorStop(0, 'rgba(255, 252, 230, 0.96)');
    g.addColorStop(0.5, 'rgba(249, 200, 45, 0.62)');
    g.addColorStop(1, 'rgba(249, 200, 45, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 250, 230, 0.95)';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
    ctx.fill();
  }
  ctx.restore();
}

function getStageMetrics() {
  const rect = stageEl.getBoundingClientRect();
  return { w: rect.width, h: rect.height, cx: rect.width / 2, cy: rect.height * 0.43 };
}

function showTipBubble(text) {
  gestureHint.textContent = text;
  tipBubble.classList.remove('faded');
  tipBubble.classList.remove('pulse-hint');
  void tipBubble.offsetWidth;
  tipBubble.classList.add('pulse-hint');
}

if (btnBoardHelp) {
  btnBoardHelp.addEventListener('click', () => {
    if (!activeDishKey) return;
    const recipe = BOARD_RECIPES[activeDishKey];
    const msg = finished ? '制作完成！请轻点右下角【出品】印章' : recipe.steps[stepIdx].hint;
    showTipBubble(msg);
  });
}

function renderPropsUI() {
  const recipe = BOARD_RECIPES[activeDishKey];
  const curStep = finished ? null : recipe.steps[stepIdx];
  propsLayer.innerHTML = '';

  for (const p of recipe.props) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'board-prop-btn';
    const isCurrent = Boolean(curStep && curStep.type === 'tap' && curStep.propId === p.id);
    const isDone = completedProps.has(p.id);

    if (isCurrent) btn.classList.add('highlight');
    else if (isDone) btn.classList.add('used');
    else btn.classList.add('locked');

    btn.innerHTML = `<img src="${p.img}" alt="${p.label}" title="${p.label}" />${isDone ? '<span class="prop-done-check">✓</span>' : ''}`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isCurrent || isStepTransitioning) return;
      isStepTransitioning = true;
      const { cx, cy } = getStageMetrics();
      btn.classList.add('flying');
      SoundFX.tapProp(stepIdx);
      setTimeout(() => {
        btn.classList.remove('flying');
        completedProps.add(p.id);
        spawnPuffCloud(cx, cy);
        advanceStep();
      }, 220);
    });
    propsLayer.appendChild(btn);
  }
}

function renderStepUI() {
  const recipe = BOARD_RECIPES[activeDishKey];
  titleEl.textContent = recipe.name;

  // Map current step index to 4 semantic stages (0, 1, 2, 3)
  const labels = recipe.semanticSteps || ['备料', '加工', '调味', '出品'];
  let activeStage = 3;
  if (!finished) {
    activeStage = recipe.steps[stepIdx].stageIndex ?? 0;
  }

  semanticWrap.innerHTML = labels.map((lbl, i) => {
    const isDone = finished ? (i < 3) : (i < activeStage);
    const isAct = finished ? (i === 3) : (i === activeStage);
    const cls = isDone ? 'sem-step done' : (isAct ? 'sem-step active' : 'sem-step');
    const sep = i < labels.length - 1 ? '<span class="sem-sep">·</span>' : '';
    return `<span class="${cls}" role="listitem">${isDone ? '✓ ' : ''}${lbl}</span>${sep}`;
  }).join('');

  if (finished) {
    if (gestureIconImg) gestureIconImg.style.display = 'none';
    showTipBubble(`${recipe.name}已备妥，请轻点右下角【出品】`);
    btnFinish.disabled = false;
    btnFinish.classList.add('ready');
  } else {
    const step = recipe.steps[stepIdx];
    const gMap = { circle: 'circle', paint: 'paint', scatter: 'scatter', hold: 'hold', slice: 'swipe', rub: 'swipe' };
    const gKey = gMap[step.type];
    if (gestureIconImg) {
      if (gKey) {
        gestureIconImg.src = `./assets/ui/gesture_${gKey}.webp`;
        gestureIconImg.classList.toggle('is-vertical', step.type === 'rub');
        gestureIconImg.style.display = 'block';
      } else {
        gestureIconImg.style.display = 'none';
      }
    }
    showTipBubble(step.hint);
    btnFinish.disabled = true;
    btnFinish.classList.remove('ready');
  }
  renderPropsUI();
}

function advanceStep() {
  isStepTransitioning = false;
  const recipe = BOARD_RECIPES[activeDishKey];
  gestureProgress = 0;
  lastAngle = null;
  lastPointer = null;
  trail = [];

  if (stepIdx + 1 < recipe.steps.length) {
    stepIdx += 1;
    renderStepUI();
  } else {
    finished = true;
    SoundFX.cookDone();
    const { cx, cy } = getStageMetrics();
    spawnParticles(cx, cy, 'sparkle', 12);
    renderStepUI();
  }
}

function drawCenteredImg(targetCtx, img, x, y, maxDim) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const sc = Math.min(maxDim / img.naturalWidth, maxDim / img.naturalHeight);
  const w = img.naturalWidth * sc;
  const h = img.naturalHeight * sc;
  targetCtx.drawImage(img, x - w / 2, y - h / 2, w, h);
}

function paintBrushAt(relX, relY, radius = 34) {
  const mx = 180 + relX;
  const my = 180 + relY;
  const grad = maskCtx.createRadialGradient(mx, my, radius * 0.2, mx, my, radius);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  maskCtx.fillStyle = grad;
  maskCtx.beginPath();
  maskCtx.arc(mx, my, radius, 0, Math.PI * 2);
  maskCtx.fill();

  if (Math.abs(relX) <= 105 && Math.abs(relY) <= 95) {
    const gx = Math.floor((relX + 105) / 30);
    const gy = Math.floor((relY + 95) / 30);
    paintedCells.add(`${gx},${gy}`);
  }
}

function drawPlacedToppings(targetCtx) {
  const mapImg = {
    osmanthus: { im: loadedImgs.prop_topping_osmanthus, size: 22 },
    herbs: { im: loadedImgs.prop_topping_herbs, size: 26 },
    plums: { im: loadedImgs.prop_topping_plum, size: 32 }
  };
  for (const t of placedToppings) {
    targetCtx.save();
    targetCtx.translate(t.x, t.y);
    targetCtx.rotate(t.rot);
    targetCtx.scale(t.scale, t.scale);
    const sprite = mapImg[t.kind];
    if (sprite && sprite.im && sprite.im.complete && sprite.im.naturalWidth) {
      drawCenteredImg(targetCtx, sprite.im, 0, 0, sprite.size);
    } else if (t.kind === 'osmanthus') {
      targetCtx.fillStyle = '#f2a829';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        targetCtx.beginPath();
        targetCtx.ellipse(Math.cos(a) * 4, Math.sin(a) * 4, 4.5, 2.8, a, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.fillStyle = '#fff3b8';
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 2.2, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (t.kind === 'herbs') {
      targetCtx.fillStyle = '#4ea86b';
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, 8, 4.2, 0.3, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = '#e5a93c';
      targetCtx.beginPath();
      targetCtx.arc(7, 4, 2.4, 0, Math.PI * 2);
      targetCtx.arc(-6, 5, 2.1, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (t.kind === 'plums') {
      const g = targetCtx.createRadialGradient(-4, -4, 2, 0, 0, 15);
      g.addColorStop(0, '#a6e896');
      g.addColorStop(0.6, '#5cb568');
      g.addColorStop(1, '#3b8254');
      targetCtx.fillStyle = g;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 15, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = 'rgba(255,255,255,0.65)';
      targetCtx.beginPath();
      targetCtx.ellipse(-5, -5, 4.5, 2.6, -0.5, 0, Math.PI * 2);
      targetCtx.fill();
    }
    targetCtx.restore();
  }
}

function drawFoodOnBoard(cx, cy, nowSec) {
  const recipe = BOARD_RECIPES[activeDishKey];
  ctx.save();
  ctx.translate(cx, cy);

  if (finished) {
    const im = loadedImgs[`dish_${activeDishKey}`];
    ctx.shadowColor = 'rgba(223, 166, 66, 0.28)';
    ctx.shadowBlur = 8;
    drawCenteredImg(ctx, im, 0, 0, 215);
    ctx.restore();
    return;
  }

  // ==================== 1. 桂花糕 ====================
  if (activeDishKey === 'osmanthus_cake') {
    if (stepIdx === 1) {
      const squeeze = 1 - gestureProgress * 0.16;
      const wobble = Math.sin(nowSec * 9) * (1 - gestureProgress) * 4;
      ctx.save();
      ctx.scale(squeeze + wobble * 0.01, squeeze - wobble * 0.01);
      drawCenteredImg(ctx, loadedImgs.state_flour_mound, 0, 0, 220);
      ctx.restore();
    } else if (stepIdx >= 2) {
      compCtx.clearRect(0, 0, 360, 360);
      drawCenteredImg(compCtx, loadedImgs.state_cake_base, 180, 180, 225);

      if (stepIdx >= 3) {
        compCtx.save();
        glazeCtx.globalCompositeOperation = 'source-over';
        glazeCtx.clearRect(0, 0, 360, 360);
        glazeCtx.drawImage(maskCanvas, 0, 0);
        glazeCtx.globalCompositeOperation = 'source-in';
        const honeyGrad = glazeCtx.createLinearGradient(80, 80, 280, 280);
        honeyGrad.addColorStop(0, 'rgba(255, 214, 92, 0.72)');
        honeyGrad.addColorStop(0.5, 'rgba(238, 162, 46, 0.65)');
        honeyGrad.addColorStop(1, 'rgba(255, 226, 128, 0.75)');
        glazeCtx.fillStyle = honeyGrad;
        glazeCtx.fillRect(0, 0, 360, 360);
        compCtx.globalCompositeOperation = 'source-atop';
        compCtx.drawImage(glazeCanvas, 0, 0);
        compCtx.restore();
      }

      compCtx.save();
      compCtx.translate(180, 180);
      drawPlacedToppings(compCtx);
      compCtx.restore();

      if (stepIdx === 7) {
        const gap = sliceSplitGap;
        const quads = [
          { sx: 0, sy: 0, dx: -gap, dy: -gap },
          { sx: 180, sy: 0, dx: gap, dy: -gap },
          { sx: 0, sy: 180, dx: -gap, dy: gap },
          { sx: 180, sy: 180, dx: gap, dy: gap },
        ];
        for (const q of quads) {
          ctx.drawImage(compCanvas, q.sx, q.sy, 180, 180, q.sx - 180 + q.dx, q.sy - 180 + q.dy, 180, 180);
        }
        if (gap === 0) {
          ctx.strokeStyle = 'rgba(185, 54, 40, 0.75)';
          ctx.setLineDash([7, 5]);
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(-88, 0); ctx.lineTo(88, 0); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(0, 76); ctx.stroke();
          ctx.setLineDash([]);
        }
      } else {
        ctx.drawImage(compCanvas, -180, -180);
      }
    }
  }

  // ==================== 2. 炙羊肉 ====================
  else if (activeDishKey === 'meat') {
    if (stepIdx >= 1) {
      drawCenteredImg(ctx, loadedImgs.state_raw_skewers, 0, 0, 245);
      if (stepIdx >= 2) {
        compCtx.clearRect(0, 0, 360, 360);
        drawCenteredImg(compCtx, loadedImgs.state_roasted_skewers, 180, 180, 245);
        compCtx.globalCompositeOperation = 'destination-in';
        compCtx.drawImage(maskCanvas, 0, 0);
        compCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(compCanvas, -180, -180);
      }
      drawPlacedToppings(ctx);
    }
  }

  // ==================== 3. 青梅酿 (100% 手绘琉璃坛 PNG + 自由投梅 + 自下而上注酒显露) ====================
  else if (activeDishKey === 'plum_wine') {
    if (stepIdx >= 1) {
      drawCenteredImg(ctx, loadedImgs.state_jar_empty, 0, 0, 235);
      if (stepIdx <= 3) {
        drawPlacedToppings(ctx);
      }
      // Step 3 (hold to pour): reveal jar_filled.png smoothly from bottom to top!
      if (stepIdx === 3) {
        compCtx.clearRect(0, 0, 360, 360);
        drawCenteredImg(compCtx, loadedImgs.state_jar_filled, 180, 180, 235);
        const clipTop = 295 - gestureProgress * 230;
        compCtx.globalCompositeOperation = 'destination-in';
        compCtx.fillStyle = '#ffffff';
        compCtx.fillRect(0, clipTop, 360, 360 - clipTop);
        compCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(compCanvas, -180, -180);
      } else if (stepIdx >= 4) {
        // Gentle stir rotation during step 6
        ctx.save();
        if (stepIdx === 6) {
          const sway = Math.sin(nowSec * 8) * 0.04;
          ctx.rotate(sway);
        }
        drawCenteredImg(ctx, loadedImgs.state_jar_filled, 0, 0, 235);
        // Watercolor rock sugar inside jar after step 5
        if (stepIdx >= 5) {
          const sugarIm = loadedImgs.prop_rock_sugar;
          if (sugarIm && sugarIm.complete && sugarIm.naturalWidth) {
            ctx.save();
            ctx.globalAlpha = 0.88;
            drawCenteredImg(ctx, sugarIm, -14, 24, 24);
            drawCenteredImg(ctx, sugarIm, 12, 30, 20);
            ctx.restore();
          } else {
            ctx.fillStyle = 'rgba(235, 248, 255, 0.85)';
            ctx.fillRect(-16, 18, 13, 13);
            ctx.fillRect(6, 24, 11, 11);
          }
        }
        ctx.restore();
      }
    }
  }

  // ==================== 4. 温酒：v46 冷壶/热壶同框交叉淡化，禁止叠画重影 ====================
  else if (activeDishKey === 'wine') {
    if (stepIdx >= 1) {
      const drawPot = (img, alpha) => {
        if (!img || !img.complete || !img.naturalWidth || alpha <= 0.001) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, -88.5, -117.5, 177, 235);
        ctx.restore();
      };
      if (stepIdx === 4) {
        const p = Math.max(0, Math.min(1, gestureProgress));
        drawPot(loadedImgs.state_pot_cold, 1 - p);
        drawPot(loadedImgs.state_pot_hot, p);
      } else if (stepIdx >= 5) {
        drawPot(loadedImgs.state_pot_hot, 1);
      } else {
        drawPot(loadedImgs.state_pot_cold, 1);
      }
    }
  }

  const curStep = recipe.steps[stepIdx];
  if (curStep && curStep.type !== 'tap' && !isPointerDown && gestureProgress < 0.05 && sliceSplitGap === 0) {
    const gMap = { circle: 'circle', paint: 'paint', scatter: 'scatter', hold: 'hold', slice: 'swipe', rub: 'swipe' };
    const gIm = loadedImgs[`gesture_${gMap[curStep.type]}`];
    if (gIm && gIm.complete && gIm.naturalWidth) {
      ctx.save();
      ctx.globalAlpha = 0.56 + 0.14 * Math.sin(nowSec * 3.6);
      const pulse = 1 + 0.04 * Math.sin(nowSec * 3.6);
      if (curStep.type === 'rub') ctx.rotate(Math.PI / 2);
      ctx.scale(pulse, pulse);
      drawCenteredImg(ctx, gIm, 0, 0, 74);
      ctx.restore();
    }
  }
  if (curStep && curStep.type !== 'tap' && sliceSplitGap === 0) {
    ctx.strokeStyle = 'rgba(185, 54, 40, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + gestureProgress * Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function renderBoardLoop(now) {
  if (!lastFrameTime) lastFrameTime = now;
  const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
  lastFrameTime = now;
  if (tickSoundCooldown > 0) tickSoundCooldown -= dt;

  const { w, h, cx, cy } = getStageMetrics();
  ctx.clearRect(0, 0, w, h);

  if (activeDishKey) {
    const recipe = BOARD_RECIPES[activeDishKey];
    const curStep = finished ? null : recipe.steps[stepIdx];
    if (isPointerDown && curStep && curStep.type === 'hold') {
      gestureProgress = Math.min(1, gestureProgress + dt * 0.72);
      if (tickSoundCooldown <= 0) {
        SoundFX.gestureTick();
        spawnParticles(cx, cy - 18, 'drop', 1);
        tickSoundCooldown = 0.22;
      }
      if (gestureProgress >= 1) {
        isPointerDown = false;
        spawnPuffCloud(cx, cy);
        advanceStep();
      }
    }

    drawFoodOnBoard(cx, cy, now * 0.001);

    if (trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(185, 54, 40, 0.55)';
      ctx.shadowColor = 'rgba(223, 166, 66, 0.35)';
      ctx.shadowBlur = 4;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) ctx.lineTo(trail[i].x, trail[i].y);
      ctx.stroke();
      ctx.restore();
      if (!isPointerDown) trail.shift();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      drawPainterlyParticle(p);
    }
  }

  boardRaf = requestAnimationFrame(renderBoardLoop);
}

function getLocalPt(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function addToppingAt(relX, relY, kind) {
  const limitX = kind === 'plums' ? 62 : 95;
  const limitY = kind === 'plums' ? 68 : 85;
  if (Math.abs(relX) > limitX || Math.abs(relY) > limitY) return false;
  placedToppings.push({
    x: relX,
    y: kind === 'plums' ? Math.max(-10, relY) : relY,
    rot: Math.random() * Math.PI * 2,
    scale: 0.85 + Math.random() * 0.3,
    kind
  });
  return true;
}

canvas.addEventListener('pointerdown', (e) => {
  if (!activeDishKey || finished || isStepTransitioning) return;
  canvas.setPointerCapture(e.pointerId);
  isPointerDown = true;
  const pt = getLocalPt(e);
  lastPointer = pt;
  trail = [pt];
  const { cx, cy } = getStageMetrics();
  lastAngle = Math.atan2(pt.y - cy, pt.x - cx);

  const recipe = BOARD_RECIPES[activeDishKey];
  const curStep = recipe.steps[stepIdx];
  const relX = pt.x - cx;
  const relY = pt.y - cy;

  if (curStep.type === 'paint') {
    paintBrushAt(relX, relY, 36);
    gestureProgress = Math.min(1, paintedCells.size / 16);
    SoundFX.gestureTick();
  }

  if (curStep.type === 'scatter') {
    const needCount = curStep.mode === 'plums' ? 6 : 8;
    if (addToppingAt(relX, relY, curStep.mode)) {
      SoundFX.tapProp(placedToppings.length);
      gestureProgress = Math.min(1, placedToppings.length / needCount);
      if (gestureProgress >= 1) {
        isPointerDown = false;
        isStepTransitioning = true;
        spawnParticles(cx, cy, 'sparkle', 6);
        setTimeout(() => advanceStep(), 260);
      }
    }
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!isPointerDown || !activeDishKey || finished || isStepTransitioning) return;
  const pt = getLocalPt(e);
  trail.push(pt);
  if (trail.length > 18) trail.shift();

  const recipe = BOARD_RECIPES[activeDishKey];
  const curStep = recipe.steps[stepIdx];
  const { cx, cy } = getStageMetrics();
  const relX = pt.x - cx;
  const relY = pt.y - cy;

  if (curStep.type === 'circle') {
    const ang = Math.atan2(relY, relX);
    let diff = ang - lastAngle;
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    lastAngle = ang;
    gestureProgress = Math.min(1, gestureProgress + Math.abs(diff) / (Math.PI * 2.8));
    if (tickSoundCooldown <= 0 && Math.abs(diff) > 0.08) {
      SoundFX.gestureTick();
      tickSoundCooldown = 0.2;
    }
    if (gestureProgress >= 1) {
      isPointerDown = false;
      spawnPuffCloud(cx, cy);
      advanceStep();
    }
  } else if (curStep.type === 'paint') {
    paintBrushAt(relX, relY, 36);
    gestureProgress = Math.min(1, paintedCells.size / 16);
    if (tickSoundCooldown <= 0) {
      SoundFX.gestureTick();
      spawnParticles(pt.x, pt.y, 'sparkle', 1);
      tickSoundCooldown = 0.18;
    }
    if (gestureProgress >= 1) {
      isPointerDown = false;
      maskCtx.fillStyle = '#ffffff';
      maskCtx.fillRect(0, 0, 360, 360);
      spawnParticles(cx, cy, 'sparkle', 7);
      advanceStep();
    }
  } else if (curStep.type === 'scatter') {
    const needCount = curStep.mode === 'plums' ? 6 : 8;
    const dist = Math.hypot(pt.x - lastPointer.x, pt.y - lastPointer.y);
    if (dist > 28 && addToppingAt(relX, relY, curStep.mode)) {
      SoundFX.gestureTick();
      gestureProgress = Math.min(1, placedToppings.length / needCount);
      if (gestureProgress >= 1) {
        isPointerDown = false;
        isStepTransitioning = true;
        spawnParticles(cx, cy, 'sparkle', 6);
        setTimeout(() => advanceStep(), 260);
      }
    }
  } else if (curStep.type === 'rub') {
    const dist = Math.hypot(pt.x - lastPointer.x, pt.y - lastPointer.y);
    gestureProgress = Math.min(1, gestureProgress + dist / 420);
    if (tickSoundCooldown <= 0 && dist > 6) {
      SoundFX.gestureTick();
      spawnParticles(pt.x, pt.y, 'wisp', 1);
      tickSoundCooldown = 0.18;
    }
    if (gestureProgress >= 1) {
      isPointerDown = false;
      advanceStep();
    }
  } else if (curStep.type === 'slice') {
    const dist = Math.hypot(pt.x - lastPointer.x, pt.y - lastPointer.y);
    gestureProgress = Math.min(1, gestureProgress + dist / 170);
    if (gestureProgress >= 1 && sliceSplitGap === 0) {
      isPointerDown = false;
      isStepTransitioning = true;
      SoundFX.sliceCut();
      sliceSplitGap = 14;
      spawnParticles(cx, cy, 'sparkle', 8);
      setTimeout(() => {
        spawnPuffCloud(cx, cy);
        advanceStep();
      }, 580);
    }
  }
  lastPointer = pt;
});

canvas.addEventListener('pointerup', () => { isPointerDown = false; });
canvas.addEventListener('pointercancel', () => { isPointerDown = false; });

btnFinish.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!finished || !activeDishKey) return;
  btnFinish.classList.add('stamped');
  SoundFX.tapProp(4);
  const doneKey = activeDishKey;
  setTimeout(() => {
    btnFinish.classList.remove('stamped');
    stopCookingBoard();
    if (onDoneCb) onDoneCb(doneKey);
  }, 90);
});

function startCookingBoard(dishKey, onDone) {
  ensureBoardAssetsLoaded();
  activeDishKey = dishKey;
  stepIdx = 0;
  finished = false;
  completedProps = new Set();
  particles = [];
  onDoneCb = onDone;
  resetSimulatorLayers();

  resizeBoardCanvas();
  renderStepUI();

  if (boardRaf) cancelAnimationFrame(boardRaf);
  lastFrameTime = performance.now();
  boardRaf = requestAnimationFrame(renderBoardLoop);
}

function stopCookingBoard() {
  if (boardRaf) cancelAnimationFrame(boardRaf);
  boardRaf = null;
}

function hasBoardProgress() {
  return Boolean(activeDishKey && !finished && (stepIdx > 0 || gestureProgress > 0 || placedToppings.length > 0 || paintedCells.size > 0));
}

return { startCookingBoard, stopCookingBoard, hasBoardProgress };
})();

__M['opening'] = (function() {
const { SoundFX } = __M['audio'];
function initOpeningCutscene(onStartGame) {
  const screen = document.getElementById('opening-screen');
  const slideAlley = document.getElementById('opening-slide-0');
  const slideWindow = document.getElementById('opening-slide-1');
  const poemProj = document.getElementById('alley-poem-projection');
  const tapWhisper = document.getElementById('opening-tap-whisper');
  const ctaBox = document.getElementById('opening-title-cta');
  const btnSkip = document.getElementById('btn-skip-opening');
  const btnReplay = document.getElementById('btn-replay-opening');
  const btnStart = document.getElementById('btn-start-game');

  const reduceMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  let poemTimer = null;
  let autoTimer = null;
  let finishedIntro = false;

  function clearTimers() {
    clearTimeout(poemTimer);
    clearTimeout(autoTimer);
    poemTimer = null;
    autoTimer = null;
  }

  function showWindowCTA() {
    if (finishedIntro) return;
    finishedIntro = true;
    clearTimers();
    if (slideAlley) slideAlley.classList.remove('active');
    if (slideWindow) slideWindow.classList.add('active');
    if (tapWhisper) tapWhisper.classList.add('fade-out');
    if (btnSkip) btnSkip.style.display = 'none';
    if (ctaBox) ctaBox.classList.add('visible');
    document.querySelectorAll('.hud-bar img[data-src], .counter-hall-bg[data-src]').forEach((el) => {
      el.src = el.dataset.src;
      el.removeAttribute('data-src');
    });
  }

  function startAlleySequence() {
    finishedIntro = false;
    clearTimers();
    screen.style.display = '';
    screen.classList.remove('is-entering', 'hidden');
    if (ctaBox) ctaBox.classList.remove('visible');
    if (tapWhisper) tapWhisper.classList.remove('fade-out');
    if (btnSkip) btnSkip.style.display = '';
    if (slideWindow) slideWindow.classList.remove('active');
    const img = slideAlley ? slideAlley.querySelector('.alley-push-in') : null;
    if (poemProj) poemProj.classList.remove('visible');

    let launched = false;
    function launchMotion() {
      if (launched || finishedIntro) return;
      launched = true;
      if (slideAlley) {
        slideAlley.classList.add('active');
        if (img) {
          img.style.animation = 'none';
          void img.offsetWidth;
          img.style.animation = '';
        }
      }
      poemTimer = setTimeout(() => {
        SoundFX.tapProp(2);
        if (poemProj) poemProj.classList.add('visible');
      }, 280);
      autoTimer = setTimeout(() => {
        showWindowCTA();
      }, 2700);
    }

    if (img && !img.complete && typeof img.decode === 'function') {
      const guard = setTimeout(launchMotion, 260);
      img.decode().then(() => { clearTimeout(guard); launchMotion(); }).catch(() => { clearTimeout(guard); launchMotion(); });
    } else {
      launchMotion();
    }
  }

  screen.addEventListener('click', (e) => {
    if (e.target.closest('button') || finishedIntro) return;
    showWindowCTA();
  });

  if (btnSkip) {
    btnSkip.addEventListener('click', (e) => {
      e.stopPropagation();
      showWindowCTA();
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', (e) => {
      e.stopPropagation();
      startAlleySequence();
    });
  }

  if (btnStart) {
    btnStart.addEventListener('click', () => {
      if (screen.classList.contains('is-entering')) return;
      screen.classList.add('is-entering');
      SoundFX.serveOk();
      setTimeout(() => {
        if (ctaBox) ctaBox.classList.remove('visible');
        screen.classList.add('hidden');
        onStartGame();
        setTimeout(() => {
          if (screen.classList.contains('hidden')) screen.style.display = 'none';
        }, 480);
      }, reduceMotion ? 40 : 220);
    });
  }

  if (reduceMotion) {
    showWindowCTA();
  } else {
    startAlleySequence();
  }
}

return { initOpeningCutscene };
})();

__M['main'] = (function() {
const POETIC_RIDDLES = {
  osmanthus_cake: '掌柜，我想寻一盘“秋月落金、绵软清甜”的细点。',
  plum_wine: '掌柜，可有那“翠梅浮琥珀、最解离愁”的一盏？',
  wine: '红泥小火，微醺正好，请掌柜温一壶暖身。',
  meat: '闻得炭火椒盐香飘十里，请掌柜炙一份油亮解馋的！'
};
const { BOARD_RECIPES, CODEX_ENTRIES, DISH_KEYS, GAME_CONFIG, GUEST_POOL, POEM_EYES } = __M['config'];
const { state, resetFullGame, startNextDayState, recordChoice } = __M['state'];
const { SoundFX } = __M['audio'];
const { initOpeningCutscene } = __M['opening'];
const { startCookingBoard, stopCookingBoard, hasBoardProgress } = __M['cookingBoard'];
const { renderOutdoorStatus, triggerOutdoorEncounter, triggerOutdoorIntel, triggerOutdoorLantern } = __M['outdoor'];
const {
  dom, showToast, shakeTavern, triggerGoldenBurst, spawnCounterFloat,
  switchView, unlockCodex, renderCounterGuest, updateGuestPatienceBar,
  renderHUD, openCodexModal, closeCodexModal, openLedgerModal,
  openAvgDialogue, closeAvgDialogue, openThreeNightEnding, checkGameOver, showSettlementBanner, spawnSealActionFloat, setRumor, openGuestProfileModal, closeGuestProfileModal, toggleWorkbench, preloadAllPortraits, hydrateDeferredImages
} = __M['ui'];
let rafId = null, lastTime = 0, hudTickAccum = 0;

function setDesktopMode(isDesktop) {
  dom.appFrame.classList.toggle('desktop-mode', isDesktop);
  if (dom.menuLayoutState) {
    dom.menuLayoutState.textContent = isDesktop ? '宽屏' : '竖屏';
  }
  if (state.viewMode === 'outdoor') hydrateDeferredImages(dom.outdoorView);
}
setDesktopMode(false);

function inviteNextGuest(forceType = null) {
  const extraPatience = state.upgrades.gold_sign * 8;
  const r = Math.random();
  const bias = state.rumor?.bias;
  const wLibai = bias === 'wen' ? 0.34 : (bias === 'trade' ? 0.16 : GAME_CONFIG.spawnWeights.libai);
  const wWife = bias === 'heart' ? 0.34 : (bias === 'trade' ? 0.16 : GAME_CONFIG.spawnWeights.wife);
  let g;

  if (forceType === 'libai' || (!forceType && r < wLibai)) {
    g = {
      type: 'libai', name: '醉吟词客', badge: '太白遗风',
      img: './assets/portraits/libai_face.webp',
      needItem: 'wine', remaining: GAME_CONFIG.libai.needWineCount,
      line: '听闻贵楼粉墙存有前朝太白题墨，请掌柜亲手为我温两壶清酒！',
      waitedSec: 0, maxPatienceSec: GAME_CONFIG.libai.maxPatienceSec + extraPatience
    };
  } else if (forceType === 'wife' || (!forceType && r < wLibai + wWife)) {
    g = {
      type: 'wife', name: '江夏商妇', badge: '商人妇',
      img: './assets/portraits/wife.webp',
      needItem: 'plum_wine', remaining: 1,
      line: '掌柜，给我亲手调一盏青梅酿吧，今夜心里堵得慌。',
      waitedSec: 0, maxPatienceSec: GAME_CONFIG.wife.maxPatienceSec + extraPatience
    };
  } else {
    const tpl = GUEST_POOL[Math.floor(Math.random() * GUEST_POOL.length)];
    const needItem = DISH_KEYS[Math.floor(Math.random() * DISH_KEYS.length)];
    g = {
      id: tpl.id, type: 'normal', name: tpl.name, badge: tpl.badge,
      img: tpl.img, postServe: tpl.postServe,
      needItem, remaining: 1,
      isRiddle: Math.random() < 0.55,
      riddleRevealed: false,
      line: '',
      waitedSec: 0, maxPatienceSec: GAME_CONFIG.normal.maxPatienceSec + extraPatience
    };
    g.line = g.isRiddle ? POETIC_RIDDLES[needItem] : tpl.lines[Math.floor(Math.random() * tpl.lines.length)];
  }

  const encKey = g.type === 'normal' ? g.id : g.type;
  if (state.encounters[encKey] !== undefined) state.encounters[encKey] += 1;
  state.currentGuest = g;
  state.preparedDish = null;
  renderCounterGuest();
  updateGuestPatienceBar();
}

function triggerLibaiStory() {
  SoundFX.miracle();
  triggerGoldenBurst();
  unlockCodex('changganxing_libai');

  openAvgDialogue({
    portrait: './assets/portraits/libai.webp',
    speaker: '醉客', sub: '诵太白诗',
    text: '我读太白《长干行》三十年，今日醉了，竟觉那青梅竹马就在眼前……长安？我没去过。是诗带我去的。',
    showPoem: false,
    onDismiss: () => {
      openAvgDialogue({
        portrait: './assets/portraits/libai_face.webp',
        speaker: '醉客', sub: '续墨题壁',
        text: '墙上太白的旧墨，被我补足了半阙。借古人的笔，写今日的心事——掌柜，这算不算我的题壁？',
        showPoem: true,
        poemKey: 'libai',
        poem: POEM_EYES.libai.poem,
        insights: POEM_EYES.libai.insights,
        onDismiss: () => {
          closeAvgDialogue();
          state.miracleRemaining = GAME_CONFIG.miracleDurationSec;
          state.currentGuest = null;
          state.nextGuestTimer = GAME_CONFIG.nextGuestGapSec;
          state.modalOpen = false; state.paused = false; lastTime = performance.now();
          setRumor('粉墙续了太白墨', 'pos', 'wen');
          showToast('【诗壁生辉】文人慕名而至，小费 2×！', 'gold');
          renderCounterGuest(); renderHUD();
        }
      });
    }
  });
}

function triggerWifeStory() {
  SoundFX.tapProp(2);
  unlockCodex('jiangxiaxing_wife');
  openAvgDialogue({
    portrait: './assets/portraits/wife.webp',
    speaker: '江夏商妇', sub: '商人妇',
    text: '掌柜的，我家那口子行商扬州半年不归。你说，我该怎么过下去？',
    poemKey: 'wife',
    poem: POEM_EYES.wife.poem,
    insights: POEM_EYES.wife.insights,
    choices: [
      {
        title: '烈酒一盏 · 醉里忘忧', tag: '速酒',
        effects: [{ type: 'silver', delta: 100 }, { type: 'rep', delta: -10 }],
        onSelect: () => resolveWifeChoice(1)
      },
      {
        title: '青梅一盏 · 慢慢说来', tag: '温酒',
        effects: [{ type: 'wenxin', delta: 10 }, { type: 'rep', delta: 10 }],
        onSelect: () => resolveWifeChoice(2)
      }
    ]
  });
}

function resolveWifeChoice(num) {
  const cfg = num === 1 ? GAME_CONFIG.wife.choice1 : GAME_CONFIG.wife.choice2;
  state.silver += cfg.silver; state.dayEarnedSilver += cfg.silver;
  state.reputation = Math.max(0, Math.min(120, state.reputation + cfg.rep));
  state.wenxin += cfg.wenxin; state.dayServedCount += 1; state.totalServedCount += 1;
  state.currentGuest = null; state.nextGuestTimer = GAME_CONFIG.nextGuestGapSec;

  closeAvgDialogue(); state.modalOpen = false; state.paused = false; lastTime = performance.now();
  if (num === 1) {
    state.wifeChoseLiquor = true;
    recordChoice('力荐烈酒予江夏商妇，赚得百两却伤了人心', 'trade', 2);
    setRumor('专赚伤心人钱', 'warn', 'trade');
    SoundFX.smash(); shakeTavern();
    showSettlementBanner({
      seal: '抉择', title: '消耗青梅酿×1 · 改荐烈酒',
      consumedDish: 'plum_wine',
      effects: [{ type: 'silver', delta: 100 }, { type: 'rep', delta: -10 }]
    });
  } else {
    recordChoice('劝江夏商妇饮下青梅酿，听她说完扬州的旧事', 'heart', 2);
    setRumor('梦华酒能解心事', 'pos', 'heart');
    SoundFX.serveOk(); unlockCodex('righteous_merchant');
    showSettlementBanner({
      seal: '儒商', title: '消耗青梅酿×1 · 温言解愁',
      consumedDish: 'plum_wine',
      effects: [{ type: 'wenxin', delta: 10 }, { type: 'rep', delta: 10 }]
    });
  }
  if (state.wenxin >= 20) unlockCodex('righteous_merchant');
  renderCounterGuest(); renderHUD(); checkGameOver();
}

function serveCurrentGuest() {
  const g = state.currentGuest;
  if (!g || !state.preparedDish) return;
  const dishKey = state.preparedDish;
  state.preparedDish = null;
  if (dishKey !== g.needItem) {
    SoundFX.wrong();
    state.comboCount = 0;
    spawnCounterFloat(`客官要的是【${BOARD_RECIPES[g.needItem].name}】呀！`, true);
    showToast(`上错菜啦！客官其实想点【${BOARD_RECIPES[g.needItem].name}】，连击归零。`, 'warn');
    g.riddleRevealed = true;
    renderCounterGuest(); renderHUD();
    return;
  }
  state.comboCount += 1;

  if (g.type === 'libai') {
    g.remaining -= 1;
    g.waitedSec = Math.max(0, g.waitedSec - GAME_CONFIG.libai.patienceExtendPerWine);
    if (g.remaining > 0) {
      SoundFX.serveOk();
      spawnSealActionFloat('<span class="sf-cost">消耗温酒×1</span> · <span class="sf-gain">诗仙赞叹（还需1壶）</span>');
      g.line = '痛快！劳烦掌柜再温一壶来！';
      renderCounterGuest(); renderHUD();
      return;
    }
    state.dayServedCount += 1; state.totalServedCount += 1; state.libaiCount += 1;
    renderCounterGuest(); renderHUD();
    triggerLibaiStory();
    return;
  }

  if (g.type === 'wife') {
    renderCounterGuest(); renderHUD();
    triggerWifeStory();
    return;
  }

  // 普通客官：基础结账 + 热销加成 + 专属短对话抉择
  const basePrice = BOARD_RECIPES[dishKey].price;
  const hotMult = state.hotDish === dishKey ? 2 : 1;
  const miracleMult = state.miracleRemaining > 0 ? GAME_CONFIG.miracleTipMultiplier : 1;
  const riddleMult = (g.isRiddle && !g.riddleRevealed) ? 1.5 : 1;
  const comboMult = state.comboCount >= 3 ? 1.3 : (state.comboCount === 2 ? 1.15 : 1);
  const earned = Math.round(basePrice * (1 + state.upgrades.gold_sign * 0.2) * hotMult * miracleMult * riddleMult * comboMult);
  if (state.affection[g.id] !== undefined) state.affection[g.id] += 1;

  const dishName = BOARD_RECIPES[dishKey].name;
  const gainWenxin = (state.upgrades.tea_service > 0 ? state.upgrades.tea_service * 2 : 0) + (state.fineMaterial ? 3 : 0);
  const comboRep = state.comboCount >= 3 ? 1 : 0;
  const gainRep = (state.upgrades.tea_service > 0 ? state.upgrades.tea_service * 2 : 0) + comboRep;

  state.silver += earned; state.dayEarnedSilver += earned; state.dayServedCount += 1; state.totalServedCount += 1;
  state.wenxin += gainWenxin;
  state.reputation = Math.min(120, state.reputation + gainRep);

  SoundFX.serveOk();
  spawnSealActionFloat(`<span class="sf-cost">消耗${dishName}×1</span> · <img src="./assets/ui/sycee.webp" alt="银" /><span class="sf-gold">+${earned}两</span>`);

  const multLabels = [];
  if (hotMult > 1) multLabels.push('热销2×');
  if (miracleMult > 1) multLabels.push('神迹2×');
  if (riddleMult > 1) multLabels.push('知音1.5×');
  if (comboMult > 1) multLabels.push(`连击${state.comboCount}`);

  const serveEffects = [{ type: 'silver', delta: earned }];
  if (gainRep > 0) serveEffects.push({ type: 'rep', delta: gainRep });
  if (gainWenxin > 0) serveEffects.push({ type: 'wenxin', delta: gainWenxin });
  showSettlementBanner({
    seal: '出品',
    title: `敬予${g.name} · 收益结算`,
    multText: multLabels.join(' · '),
    consumedDish: dishKey,
    effects: serveEffects
  });

  if (g.postServe) {
    const eyeCfg = POEM_EYES[g.id] || null;
    openAvgDialogue({
      portrait: g.img,
      speaker: g.name,
      sub: '餐后闲谈',
      text: g.postServe.text,
      poemKey: eyeCfg ? g.id : null,
      poem: eyeCfg ? eyeCfg.poem : null,
      insights: eyeCfg ? eyeCfg.insights : [],
      choices: g.postServe.choices.map((c) => ({
        title: c.title,
        tag: c.tag,
        effects: c.effects,
        onSelect: () => {
          state.silver += c.silver || 0;
          state.dayEarnedSilver += c.silver || 0;
          state.reputation = Math.max(0, Math.min(120, state.reputation + (c.rep || 0)));
          state.wenxin += c.wenxin || 0;
          if (c.codex) unlockCodex(c.codex);
          const pKey = (c.silver > 0 && !(c.wenxin >= 8)) ? 'trade' : (c.wenxin >= 8 ? 'wen' : 'heart');
          recordChoice(`面对${g.name}，你选择「${c.title}」`, pKey, 1);
          if (pKey === 'heart') setRumor(`善待${g.name}有人情`, 'pos', 'heart');
          else if (pKey === 'wen') setRumor('掌柜雅量高致', 'pos', 'wen');
          else setRumor('算盘精明客如云', 'neutral', 'trade');
          SoundFX.serveOk();
          closeAvgDialogue();
          state.currentGuest = null;
          state.nextGuestTimer = GAME_CONFIG.nextGuestGapSec;
          state.modalOpen = false; state.paused = false; lastTime = performance.now();
          renderCounterGuest(); renderHUD(); checkGameOver();
          showSettlementBanner({
            seal: '闲谈',
            title: `${g.name} · ${c.tag || '抉择结算'}`,
            effects: c.effects || []
          });
        }
      }))
    });
  } else {
    state.currentGuest = null; state.nextGuestTimer = GAME_CONFIG.nextGuestGapSec;
    renderCounterGuest(); renderHUD();
  }
}

let counterResumeGuard = 0; // v46：回柜台后的缓冲计时（秒），防止切回瞬间突兀弹出账本卷轴
let boardEntryElapsed = 0;  // v46：记录进入案板时刻，确保烹饪耗时完全不计入夜次时间

function openBoardFor(dishKey) {
  boardEntryElapsed = state.dayElapsedSec;
  switchView('board');
  renderHUD();
  startCookingBoard(dishKey, (finishedKey) => {
    toggleWorkbench(true); // v46 B2：强制立刻关闭备忘手账
    state.dayElapsedSec = boardEntryElapsed; // v46 B3：烹饪耗时不计入夜次
    state.preparedDish = finishedKey;
    unlockCodex('menghualu_food');
    switchView('counter');
    state.paused = false;
    state.modalOpen = false;
    counterResumeGuard = 2.0;
    lastTime = performance.now();
    renderCounterGuest();
    renderHUD();
    const fn = BOARD_RECIPES[finishedKey].name;
    spawnSealActionFloat(`<span class="sf-gain">手作完成【${fn}】×1</span> · 点印章上菜`);
  });
}

function updateGame(dt) {
  // 在俯视案板或门外御街期间，店内时间与客官耐心全部自动暂停！
  if (state.paused || state.modalOpen || state.viewMode !== 'counter' || state.gameOver) return;

  if (counterResumeGuard > 0) {
    counterResumeGuard = Math.max(0, counterResumeGuard - dt);
  }
  state.dayElapsedSec += dt;
  if (counterResumeGuard === 0
      && state.dayElapsedSec >= GAME_CONFIG.dayDurationSec
      && !state.currentGuest
      && !state.preparedDish) {
    SoundFX.miracle();
    if (state.day >= GAME_CONFIG.maxDays) openThreeNightEnding();
    else {
      openLedgerModal(
        (id, cost) => { if (state.silver < cost) return false; state.silver -= cost; state.upgrades[id] += 1; SoundFX.serveOk(); return true; },
        () => {
          startNextDayState(); renderCounterGuest(); renderHUD();
          if (state.day === 2 && state.investments.scholar) {
            state.investments.scholar = false;
            state.silver += 80; state.wenxin += 10;
            openAvgDialogue({
              portrait: './assets/portraits/scholar.webp', speaker: '落榜书生', sub: '跨夜回报',
              text: '掌柜大恩！承蒙昨夜买下墨宝，今日竟被礼部大人赏识！特奉上润笔谢礼80两与文心10点！',
              onDismiss: () => { closeAvgDialogue(); state.modalOpen = false; state.paused = false; renderHUD(); lastTime = performance.now(); }
            });
          } else if (state.day === 3 && state.investments.painter) {
            state.investments.painter = false;
            state.silver += 100; state.reputation = Math.min(120, state.reputation + 15);
            openAvgDialogue({
              portrait: './assets/portraits/painter.webp', speaker: '汴京画师', sub: '跨夜回报',
              text: '掌柜！我用你资助的石青金粉画成《梦华夜市图》，轰动全城！特带赏金100两与满城商誉前来报喜！',
              onDismiss: () => { closeAvgDialogue(); state.modalOpen = false; state.paused = false; renderHUD(); lastTime = performance.now(); }
            });
          } else {
            showToast(`第${state.day}夜开市！静候第一位客官。`, 'gold');
          }
          lastTime = performance.now();
        }
      );
    }
    return;
  }

  if (state.miracleRemaining > 0) state.miracleRemaining = Math.max(0, state.miracleRemaining - dt);

  if (!state.currentGuest) {
    state.nextGuestTimer -= dt;
    if (state.nextGuestTimer <= 0 && state.dayElapsedSec < GAME_CONFIG.dayDurationSec) inviteNextGuest();
  } else {
    state.currentGuest.waitedSec += dt;
    if (state.currentGuest.waitedSec >= state.currentGuest.maxPatienceSec) {
      const g = state.currentGuest;
      const pSilver = g.type === 'libai' ? GAME_CONFIG.libai.smashPenaltySilver : (g.type === 'wife' ? GAME_CONFIG.wife.smashPenaltySilver : GAME_CONFIG.normal.smashPenaltySilver);
      const pRep = g.type === 'libai' ? GAME_CONFIG.libai.smashPenaltyRep : (g.type === 'wife' ? GAME_CONFIG.wife.smashPenaltyRep : GAME_CONFIG.normal.smashPenaltyRep);
      state.silver -= pSilver; state.reputation = Math.max(0, state.reputation - pRep);
      state.currentGuest = null; state.preparedDish = null; state.nextGuestTimer = GAME_CONFIG.nextGuestGapSec;
      SoundFX.smash(); shakeTavern();
      spawnCounterFloat(`久等离去 -${pSilver}两`, true);
      showToast(`${g.name}久等离去（银两 -${pSilver}两，商誉 -${pRep}）`, 'warn');
      renderCounterGuest(); renderHUD(); checkGameOver();
    }
  }
  hudTickAccum += dt;
  if (hudTickAccum >= 0.1) {
    hudTickAccum = 0;
    if (state.currentGuest) updateGuestPatienceBar();
    renderHUD();
  }
}

function loop(now) {
  if (!lastTime) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;
  updateGame(dt);
  rafId = requestAnimationFrame(loop);
}

function startNewRun() {
  if (rafId) cancelAnimationFrame(rafId);
  stopCookingBoard();
  resetFullGame();
  closeAvgDialogue();
  dom.ledgerModal.classList.remove('open');
  dom.codexModal.classList.remove('open');
  dom.endingModal.classList.remove('open');
  if (dom.guestProfileModal) dom.guestProfileModal.classList.remove('open');
  hydrateDeferredImages(document.querySelector('.hud-bar'));
  switchView('counter');
  renderCounterGuest();
  renderHUD();
  if (!window.__mhlPortraitsQueued) {
    window.__mhlPortraitsQueued = true;
    setTimeout(() => preloadAllPortraits(), 900);
  }
  lastTime = performance.now();
  rafId = requestAnimationFrame(loop);
}

// 交互绑定（含已备好菜品防误触保护）
let pendingRemakeDish = null;
let pendingRemakeTimer = null;

document.querySelectorAll('.pick-dish-mini').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!state.currentGuest) {
      SoundFX.tapProp(0);
      showToast('檐下静候中：客官尚未登门，可点右侧窗边【出街】探访御街', 'gold');
      return;
    }
    const pick = btn.dataset.pick;
    if (state.preparedDish) {
      const prepName = BOARD_RECIPES[state.preparedDish].name;
      if (pick === state.preparedDish) {
        SoundFX.tapProp(1);
        showToast(`【${prepName}】已备妥，请轻触右侧【上菜】印章奉客！`, 'gold');
        return;
      }
      if (pendingRemakeDish !== pick) {
        pendingRemakeDish = pick;
        clearTimeout(pendingRemakeTimer);
        pendingRemakeTimer = setTimeout(() => { pendingRemakeDish = null; }, 3200);
        SoundFX.tapProp(0);
        showToast(`手中已端着【${prepName}】，请点右印上菜；若要改做【${BOARD_RECIPES[pick].name}】请再点一次`, 'warn');
        return;
      }
      pendingRemakeDish = null;
      clearTimeout(pendingRemakeTimer);
    }
    openBoardFor(pick);
  });
});
dom.btnRiddleHint.addEventListener('click', () => {
  if (!state.currentGuest) return;
  state.currentGuest.riddleRevealed = true;
  SoundFX.tapProp(0);
  showToast(`客官轻声笑道：“其实就是想吃【${BOARD_RECIPES[state.currentGuest.needItem].name}】啦。”`);
  renderCounterGuest();
});
dom.btnServeDish.addEventListener('click', () => {
  if (!state.currentGuest) return;
  if (state.preparedDish) {
    pendingRemakeDish = null;
    serveCurrentGuest();
  } else if (!state.currentGuest.isRiddle || state.currentGuest.riddleRevealed) {
    openBoardFor(state.currentGuest.needItem);
  } else {
    SoundFX.tapProp(0);
    showToast('诗意点单中：请从下方 4 道菜品里选一道手作猜菜，或点【悄悄询问】', 'gold');
    if (dom.bottomDishShelf) {
      dom.bottomDishShelf.classList.remove('riddle-flash');
      void dom.bottomDishShelf.offsetWidth;
      dom.bottomDishShelf.classList.add('riddle-flash');
      setTimeout(() => dom.bottomDishShelf.classList.remove('riddle-flash'), 1100);
    }
  }
});
let pendingBoardExit = false, pendingBoardExitTimer = null;
const exitBoard = () => {
  if (hasBoardProgress() && !pendingBoardExit) {
    pendingBoardExit = true;
    clearTimeout(pendingBoardExitTimer);
    pendingBoardExitTimer = setTimeout(() => { pendingBoardExit = false; }, 3000);
    SoundFX.tapProp(0);
    const tip = document.getElementById('gesture-hint');
    if (tip) tip.textContent = '尚未出品，3秒内再点一次左下返回键将清空当前进度';
    return;
  }
  pendingBoardExit = false;
  clearTimeout(pendingBoardExitTimer);
  stopCookingBoard();
  state.dayElapsedSec = boardEntryElapsed; // v46 B3：中途退出案板同样不侵蚀夜次时间
  switchView('counter');
  counterResumeGuard = 2.0;
  renderHUD();
  lastTime = performance.now();
};
const btnBoardBackBottom = document.getElementById('btn-board-back-bottom');
if (btnBoardBackBottom) btnBoardBackBottom.addEventListener('click', exitBoard);

// 门外御街交互
dom.btnGoOutdoor.addEventListener('click', () => {
  renderOutdoorStatus();
  switchView('outdoor');
  renderHUD();
});
const handleReturnFromOutdoor = () => {
  switchView('counter');
  counterResumeGuard = 1.2;
  renderHUD();
  lastTime = performance.now();
};
const handleOutdoorLantern = () => {
  triggerOutdoorLantern((who) => {
    switchView('counter');
    counterResumeGuard = 1.2;
    inviteNextGuest(who);
    renderHUD();
    lastTime = performance.now();
  });
};

const outdoorHandlers = {
  intel: triggerOutdoorIntel,
  encounter: triggerOutdoorEncounter,
  lantern: handleOutdoorLantern,
  return: handleReturnFromOutdoor
};

const hsReturn = document.getElementById('hotspot-return');
const hsIntel = document.getElementById('hotspot-intel');
const hsEncounter = document.getElementById('hotspot-encounter');
const hsLantern = document.getElementById('hotspot-lantern');
if (hsReturn) hsReturn.addEventListener('click', outdoorHandlers.return);
if (hsIntel) hsIntel.addEventListener('click', outdoorHandlers.intel);
if (hsEncounter) hsEncounter.addEventListener('click', outdoorHandlers.encounter);
if (hsLantern) hsLantern.addEventListener('click', outdoorHandlers.lantern);



// 顶栏与课堂演示通道
dom.btnCodex.addEventListener('click', () => {
  if (state.gameOver) return;
  if (dom.codexModal.classList.contains('open')) closeCodexModal();
  else openCodexModal();
});
dom.btnCloseCodex.addEventListener('click', closeCodexModal);
if (dom.btnGuestProfile) {
  dom.btnGuestProfile.addEventListener('click', () => {
    if (state.currentGuest && !state.modalOpen && !state.gameOver) openGuestProfileModal(state.currentGuest);
  });
}
if (dom.btnCloseProfile) dom.btnCloseProfile.addEventListener('click', closeGuestProfileModal);
if (dom.workbenchBtn) {
  dom.workbenchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleWorkbench();
  });
}
// v36 方案A：居中卷轴手账的合卷按钮、点遮罩与 Esc 关闭
const btnCloseWb = document.getElementById('btn-close-workbench');
if (btnCloseWb) {
  btnCloseWb.addEventListener('click', () => toggleWorkbench(true));
}
if (dom.workbenchPanel) {
  dom.workbenchPanel.addEventListener('click', (ev) => {
    if (ev.target === dom.workbenchPanel) toggleWorkbench(true);
  });
}
window.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && dom.workbenchPanel?.classList.contains('open')) {
    toggleWorkbench(true);
  }
});
function closeSettingsMenu() {
  if (!dom.hudSettingsMenu || !dom.btnSettings) return;
  dom.hudSettingsMenu.classList.remove('open');
  dom.hudSettingsMenu.setAttribute('aria-hidden', 'true');
  dom.btnSettings.setAttribute('aria-expanded', 'false');
}

function togglePause() {
  if (state.viewMode === 'counter' && !state.modalOpen && !state.gameOver) {
    state.paused = !state.paused;
    if (!state.paused) lastTime = performance.now();
    renderHUD();
  }
}

if (dom.btnSettings && dom.hudSettingsMenu) {
  dom.btnSettings.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !dom.hudSettingsMenu.classList.contains('open');
    dom.hudSettingsMenu.classList.toggle('open', willOpen);
    dom.hudSettingsMenu.setAttribute('aria-hidden', String(!willOpen));
    dom.btnSettings.setAttribute('aria-expanded', String(willOpen));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#hud-settings-menu') && !e.target.closest('#btn-settings')) {
      closeSettingsMenu();
    }
  });
}

if (dom.menuPause) {
  dom.menuPause.addEventListener('click', () => {
    togglePause();
    closeSettingsMenu();
  });
}
if (dom.menuMute) {
  dom.menuMute.addEventListener('click', () => {
    const isMuted = SoundFX.toggleMute();
    if (dom.menuMuteState) dom.menuMuteState.textContent = isMuted ? '关' : '开';
    closeSettingsMenu();
  });
}
if (dom.menuLayout) {
  dom.menuLayout.addEventListener('click', () => {
    setDesktopMode(!dom.appFrame.classList.contains('desktop-mode'));
    closeSettingsMenu();
  });
}

// 暂停快捷方式：双击画面（排除按钮/菜单/案板）与 Space 键
dom.appFrame.addEventListener('dblclick', (e) => {
  if (e.target.closest('button, .hud-settings-menu, #board-canvas, .modal-overlay, .avg-overlay, .opening-screen')) return;
  togglePause();
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat) {
    const opening = document.getElementById('opening-screen');
    if (opening && !opening.classList.contains('hidden')) return;
    if (state.viewMode === 'counter' && !state.modalOpen && !state.gameOver) {
      e.preventDefault();
      togglePause();
    }
  }
});

if (dom.btnResumeBanner) {
  dom.btnResumeBanner.addEventListener('click', () => {
    if (!state.modalOpen && !state.gameOver) { state.paused = false; lastTime = performance.now(); renderHUD(); }
  });
}
dom.btnPlayAgain.addEventListener('click', () => { SoundFX.serveOk(); startNewRun(); });

dom.btnDemoCook.addEventListener('click', () => { closeCodexModal(); if (!state.currentGuest) showToast('练习模式：当前无候座客官，可先体验桂花糕手作', 'gold'); openBoardFor('osmanthus_cake'); });
dom.btnDemoOutdoor.addEventListener('click', () => { closeCodexModal(); renderOutdoorStatus(); switchView('outdoor'); });
dom.btnDemoCodex.addEventListener('click', () => { for (const item of CODEX_ENTRIES) state.unlockedCodex.add(item.id); SoundFX.miracle(); openCodexModal(); });
dom.btnDemoLibai.addEventListener('click', () => { closeCodexModal(); triggerLibaiStory(); });
dom.btnDemoWife.addEventListener('click', () => { closeCodexModal(); triggerWifeStory(); });
if (dom.btnDemoEndWen) {
  dom.btnDemoEndWen.addEventListener('click', () => {
    closeCodexModal();
    state.paths = { wen: 9, trade: 2, heart: 4 };
    state.wenxin = Math.max(state.wenxin, 14);
    if (!state.choiceLog.length) {
      state.choiceLog.push('读懂醉客补壁之心，守住梦华楼前朝文脉', '在桥头买下书生墨宝挂进梦华楼', '资助画师采买石青金粉');
    }
    openThreeNightEnding();
  });
}
if (dom.btnDemoEndTrade) {
  dom.btnDemoEndTrade.addEventListener('click', () => {
    closeCodexModal();
    state.paths = { wen: 2, trade: 9, heart: 2 };
    state.silver = Math.max(state.silver, 190);
    if (!state.choiceLog.length) {
      state.choiceLog.push('教书生将诗作改写为夜市灯谜售卖', '与御街货郎互推引流揽客', '锁定御街热销菜品倍增收益');
    }
    openThreeNightEnding();
  });
}
if (dom.btnDemoEndHeart) {
  dom.btnDemoEndHeart.addEventListener('click', () => {
    closeCodexModal();
    state.paths = { wen: 3, trade: 2, heart: 9 };
    state.totalServedCount = Math.max(state.totalServedCount, 28);
    if (!state.choiceLog.length) {
      state.choiceLog.push('读懂江夏商妇离愁，明白她所求乃倾听而非烈酒', '劝江夏商妇饮下青梅酿，听她说完扬州的旧事', '邀汴京画师回店免费品盏青梅酿');
    }
    openThreeNightEnding();
  });
}

initOpeningCutscene(() => {
  SoundFX.serveOk();
  startNewRun();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  } else if (!state.gameOver && document.getElementById('opening-screen')?.classList.contains('hidden')) {
    lastTime = performance.now();
    if (!rafId) rafId = requestAnimationFrame(loop);
  }
});

return {  };
})();

})();
