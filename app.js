const sources = [
  {
    id: "gov-evisa",
    title: "GOV.UK - eVisa travel guidance",
    url: "https://www.gov.uk/government/publications/evisa-travel-to-the-uk-checklist/evisa-travel-to-the-uk-checklist-accessible",
    note: "BRP has been replaced by eVisa. Before travel, check your UKVI account, passport details and eVisa access."
  },
  {
    id: "uob-welcome",
    title: "University of Birmingham - Welcome timetable",
    url: "https://www.birmingham.ac.uk/welcome/your-new-student-life/events",
    note: "For September 2026, UoB lists Arrivals Weekend on 19-20 September and Welcome Week beginning on 21 September."
  },
  {
    id: "uob-costs",
    title: "University of Birmingham - Living costs",
    url: "https://www.birmingham.ac.uk/study/student-experience/advice-support/money-advice/living-costs",
    note: "Indicative student budgets, including rent, food, laundry, toiletries and transport."
  },
  {
    id: "uob-accom",
    title: "University of Birmingham - Accommodation fees",
    url: "https://www.birmingham.ac.uk/accommodation/accommodation-fees",
    note: "2026/27 accommodation fee examples, including postgraduate weekly ranges and a note that details may be revised."
  },
  {
    id: "tfwm",
    title: "Transport for West Midlands - Bus fares",
    url: "https://tfwm.org.uk/plan-your-journey/ways-to-travel/bus/bus-fares-passes",
    note: "Local bus fare caps and pass information."
  },
  {
    id: "nhs-gp",
    title: "NHS - How to register with a GP surgery",
    url: "https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/",
    note: "Official explanation of GP registration in England."
  },
  {
    id: "visit-birmingham",
    title: "Visit Birmingham",
    url: "https://visitbirmingham.com/",
    note: "Local events, attractions and short trip ideas."
  },
  {
    id: "uob-academic-skills",
    title: "University of Birmingham - Academic Skills Centre",
    url: "https://www.birmingham.ac.uk/study/student-experience/advice-support/academic-skills",
    note: "University support for academic writing, study skills, digital skills and independent learning."
  },
  {
    id: "wikimedia-canal",
    title: "Wikimedia Commons - Brindleyplace Birmingham",
    url: "https://commons.wikimedia.org/wiki/File:Brindleyplace_Birmingham.jpg",
    note: "Banner image source: Brindleyplace canal scene in Birmingham, released into the public domain by the author."
  },
  {
    id: "national-rail-app",
    title: "National Rail - Train Tickets App",
    url: "https://www.nationalrail.co.uk/travel-information/train-tickets-app/",
    note: "Official app information: journey planning, ticket purchase, live trains and disruption updates."
  },
  {
    id: "wmr-app",
    title: "West Midlands Railway - Travel App",
    url: "https://www.westmidlandsrailway.co.uk/travel-information/travel-connections/travel-app",
    note: "Regional app for buying train tickets, checking train times and live travel information."
  },
  {
    id: "railcard",
    title: "16-25 Railcard - Digital Railcard",
    url: "https://www.16-25railcard.co.uk/help/faqs/digital-railcard/",
    note: "Official digital Railcard FAQ, including app download and offline display notes."
  },
  {
    id: "tesco-grocery",
    title: "Tesco - Online Food Shopping",
    url: "https://www.tesco.com/groceries/",
    note: "Online grocery shopping, delivery and Click+Collect."
  },
  {
    id: "sainsburys-grocery",
    title: "Sainsbury's - Groceries",
    url: "https://www.sainsburys.co.uk/gol-ui/groceries",
    note: "Online grocery shopping, delivery and Click & Collect."
  }
];

const chapters = {
  prepare: {
    title: "临行前",
    kicker: "Before departure",
    modules: [
      {
        id: "prep-documents",
        meta: "T-8 to T-2 weeks · documents",
        title: "证件、eVisa 与入境材料",
        summary: "先解决最不能出错的事：身份、签证、学校材料和入境时能讲清楚自己是谁、来做什么。",
        zh: "这一页先把关键材料和高频问答固定下来。入境或学校注册时，重点是稳定表达课程、学校、住宿地址和签证状态，不追求复杂句。",
        easy: "I am coming to the UK to study a master's degree at the University of Birmingham. I have checked my eVisa and my passport details.",
        facts: [
          "GOV.UK states that BRPs have been replaced by eVisas. Before travel, check that your UKVI account and passport details are correct.",
          "Keep digital and printed copies of passport, visa decision letter, CAS, accommodation confirmation, insurance and emergency contacts.",
          "If a question sounds fast, use: Sorry, could you say that again more slowly?"
        ],
        taskTitle: "做一个英文入境自我介绍",
        task: "写 4 句英文：姓名、学校、课程、住宿地址。目标不是高级，而是清楚、稳定、能背出来。",
        phrases: [
          ["I am here to study a master's degree.", "我来读硕士。"],
          ["My accommodation address is...", "我的住宿地址是……"],
          ["Could you repeat that more slowly, please?", "可以请您慢一点重复吗？"]
        ],
        sources: ["gov-evisa", "uob-welcome"]
      },
      {
        id: "prep-packing",
        meta: "T-4 to T-1 weeks · packing",
        title: "行李与第一周必备用品",
        summary: "目标不是把家搬过去，而是确保第一周能睡、能吃、能洗、能上课。",
        zh: "英国很多东西可以买到，但刚落地最累。建议把第一晚和第一周分开准备：随身包放证件、充电、药和一套换洗；托运行李放衣物、转换插头、常用药、眼镜备用、少量调料或习惯用品。",
        easy: "For my first week, I need documents, chargers, medicine, warm clothes and a few basic toiletries.",
        facts: [
          "伯明翰秋冬湿冷，轻薄羽绒、雨伞或防水外套比厚重单品更实用。",
          "英国插头是 Type G。电脑、手机、吹风机等要提前确认电压与转换插头。",
          "不要把重要证件、药品、眼镜和第一晚用品全部放托运行李。"
        ],
        taskTitle: "写一张 First-week checklist",
        task: "用英文列 8 个物品，每个物品后写一句为什么需要，例如: umbrella - Birmingham can be rainy.",
        phrases: [
          ["I need this for my first week.", "第一周会用到。"],
          ["I will pack this in my carry-on bag.", "我会放在随身包。"],
          ["Where can I buy basic bedding?", "哪里可以买基础床品？"]
        ],
        sources: ["uob-welcome"]
      },
      {
        id: "prep-money",
        meta: "T-4 weeks · money",
        title: "预算、银行卡与第一笔现金流",
        summary: "提前知道钱会花在哪里，落地后就少很多慌张。",
        zh: "学生最容易低估的是押金、第一期房租、床品、厨房用品、交通和手机卡。先掌握费用相关的固定句型：How much is the deposit? Is it refundable? When is the payment due?",
        easy: "I need to plan my first-month budget. I may need to pay rent, a deposit, bedding, food and transport.",
        facts: [
          "University of Birmingham living-cost examples include self-catered food at about GBP 60 per week, toiletries at about GBP 7, laundry at about GBP 7 and travel at about GBP 25.",
          "The same university page gives a private-rented weekly example total of about GBP 185, but actual rent varies by location and room type.",
          "University accommodation fees pages show a wide range: basic shared options can be much cheaper than studios."
        ],
        taskTitle: "写一个 First-month budget",
        task: "用英文写 6 行预算：Rent, deposit, food, transport, bedding, emergency money。每行写一个估计金额。",
        phrases: [
          ["How much is the deposit?", "押金是多少？"],
          ["When is the payment due?", "什么时候付款？"],
          ["Is this included in the rent?", "这个包含在房租里吗？"]
        ],
        sources: ["uob-costs", "uob-accom"]
      }
    ]
  },
  life: {
    title: "生活篇",
    kicker: "Food · clothes · housing · transport",
    modules: [
      {
        id: "life-clothes",
        meta: "衣 · weather and layers",
        title: "衣：伯明翰天气与穿衣",
        summary: "重点是防风、防雨、分层，而不是买很多衣服。",
        zh: "从新加坡去英国，最大不适应可能不是温度，而是阴雨、风和室内外温差。她可以先用中文理解场景，再记几个买衣服、退换货和问尺码的英文句子。",
        easy: "I need warm layers, a waterproof jacket and comfortable shoes for walking around campus.",
        facts: [
          "建议优先准备：防水外套、针织衫或抓绒、舒适运动鞋、正式展示用衬衫/西装外套。",
          "英国服装尺码和亚洲尺码不同，试穿、退换货表达很实用。",
          "衣服可以落地后再补，第一周够穿、够保暖就好。"
        ],
        taskTitle: "写一段购物询问",
        task: "写 5 句英文，包含尺码、试穿、退货政策和防水外套。",
        phrases: [
          ["Do you have this in a smaller size?", "有小一码吗？"],
          ["Can I try this on?", "可以试穿吗？"],
          ["What is your return policy?", "退货政策是什么？"]
        ],
        sources: ["uob-welcome"]
      },
      {
        id: "life-food",
        meta: "食 · groceries and eating out",
        title: "食：超市、做饭和外食预算",
        summary: "让她先会买基础食材、看价格、问过敏源和表达饮食偏好。",
        zh: "英语不强的时候，超市场景很适合练习，因为句子短、重复高。先练单位、价格、保质期、会员卡、收银。外食可以学会点餐、打包、过敏源和分账。",
        easy: "I usually cook at home to save money. I buy rice, vegetables, eggs, milk and simple frozen food.",
        facts: [
          "University of Birmingham indicative budget lists self-catered food at about GBP 60 per week.",
          "刚到第一周可以先买：米/意面、鸡蛋、牛奶、蔬菜、水果、冷冻食品、洗洁精、厨房纸。",
          "外食时常用: Can I get this to take away? Does this contain nuts? Could we split the bill?"
        ],
        taskTitle: "做一张英文购物清单",
        task: "写 10 个 grocery items，并给每个物品加上数量，例如: eggs - 12, rice - 1 bag.",
        phrases: [
          ["Where can I find rice?", "米在哪里？"],
          ["Does this contain nuts?", "这个含坚果吗？"],
          ["Can I get a receipt, please?", "可以给我小票吗？"]
        ],
        sources: ["uob-costs"]
      },
      {
        id: "life-housing",
        meta: "住 · accommodation",
        title: "住：宿舍、租房与维修",
        summary: "住房英语要具体：房号、押金、账单、维修、噪音、包裹。",
        zh: "住的问题容易让人紧张，但英语其实可以模板化。她需要会确认地址、提交维修、跟室友沟通厨房规则，以及问清楚 rent 是否包含 bills。",
        easy: "I live in student accommodation. If something is broken, I need to report a maintenance issue.",
        facts: [
          "University accommodation fee examples show a broad range by room type and village, from lower-cost shared rooms to higher-cost studios.",
          "UoB living-cost notes mention deposits: university/partner accommodation may need up to GBP 550; private renting deposit can be up to five weeks' rent.",
          "常见问题：heater, shower, key card, parcel, mould, noise, council tax letter."
        ],
        taskTitle: "写一条维修报修",
        task: "用英文写 60-90 词，说明房间、问题、何时发现、希望安排维修。",
        phrases: [
          ["I would like to report a maintenance issue.", "我想报修。"],
          ["The heater is not working properly.", "暖气不太正常。"],
          ["Is this included in the bills?", "这个包含在账单里吗？"]
        ],
        sources: ["uob-costs", "uob-accom"]
      },
      {
        id: "life-transport",
        meta: "行 · bus, train and walking",
        title: "行：公交、火车和城市移动",
        summary: "先学会买票、查站台、确认方向和处理延误。",
        zh: "交通英语常见但速度快。她可以先背固定问题：Which platform? Does this bus go to...? How long is the delay? 另外要知道 local bus 和 train 的价格规则会变，要临行前查。",
        easy: "I can take the bus, train or walk. If I am not sure, I can ask which platform or bus stop I need.",
        facts: [
          "Transport for West Midlands lists local bus fare information and pass options; prices may change, so check before buying a pass.",
          "到校前可以收藏：住宿地址、学校地址、火车站、常去超市和 GP surgery。",
          "火车站常见词：platform, departure board, delayed, cancelled, off-peak, change at."
        ],
        taskTitle: "写一段问路对话",
        task: "写 6 轮短对话：你要从住宿去学校，但不确定公交方向。",
        phrases: [
          ["Does this bus go to the university?", "这班车去大学吗？"],
          ["Which stop should I get off at?", "我应该在哪站下？"],
          ["Is there a student pass?", "有学生票/学生卡吗？"]
        ],
        sources: ["tfwm"]
      }
    ]
  },
  study: {
    title: "学习篇",
    kicker: "Lecture · seminar · essay · exam",
    modules: [
      {
        id: "study-lecture",
        meta: "Lecture · listening",
        title: "Lecture：听懂结构比听懂每个词更重要",
        summary: "讲座先抓框架、例子和结论，不要被单词绊住。",
        zh: "Lecture 的难点通常是语速和信息密度。策略是提前看 slides、预习标题和关键词；课堂先抓 signpost words，例如 firstly, however, in contrast, the key point is。",
        easy: "In a lecture, I do not need to understand every word. I should listen for the main point, examples and conclusion.",
        facts: [
          "建议笔记分三栏：key idea, example, question。",
          "如果某一句没跟上，先标记一个问号，继续抓后面的结构，课后用 slides 和 reading 补。",
          "常用听力信号词：today we will cover, the key point is, this leads to, in summary."
        ],
        taskTitle: "写 lecture note 模板",
        task: "写一个 3 栏模板：Main idea / Evidence / My question。每栏写 2 个英文提示词。",
        phrases: [
          ["The key point is...", "重点是……"],
          ["This example shows that...", "这个例子说明……"],
          ["I am not sure how this connects to...", "我不确定这和……如何关联。"]
        ],
        sources: []
      },
      {
        id: "study-seminar",
        meta: "Seminar · speaking",
        title: "Seminar：低压力发言模板",
        summary: "不需要每次都说很长。先练 3 种安全发言：同意、补充、提问。",
        zh: "Seminar 发言可以先做成固定格式：I found X interesting because... / I agree with X, but... / Could you explain...? 这样每次都能有一个稳定入口参与讨论。",
        easy: "I can speak in a seminar with short sentences. I can agree, ask a question or refer to the reading.",
        facts: [
          "先准备每篇 reading 的 1 个观点、1 个问题、1 个页码。",
          "礼貌不同意比直接否定更适合课堂讨论。",
          "说慢一点没有问题，重点是让观点完整。"
        ],
        taskTitle: "准备一次 30 秒发言",
        task: "写 5 句英文：reading 名称、一个观点、一个理由、一个页码、一个问题。",
        phrases: [
          ["One point I found interesting was...", "我觉得有趣的一点是……"],
          ["I see your point, although...", "我理解你的观点，不过……"],
          ["Could you say a bit more about...?", "你可以再解释一下……吗？"]
        ],
        sources: []
      },
      {
        id: "study-essay",
        meta: "Essay · writing",
        title: "论文：从题目拆解到段落规划",
        summary: "先会 planning，再谈高级表达。论文不是堆文献，而是回答问题。",
        zh: "建议工具里把论文训练拆成：理解题目、列 essay question、搭 paragraph plan、写 topic sentence、加 evidence、写 analysis、最后做 referencing checklist。",
        easy: "An essay needs a clear argument. Each paragraph should have one main point, evidence and analysis.",
        facts: [
          "常见题目动词：discuss, evaluate, compare, critically analyse。",
          "段落结构可以用 PEEL: Point, Evidence, Explanation, Link。",
          "学术语气要用 hedging: may, appears to, suggests, is likely to."
        ],
        taskTitle: "写一个 essay paragraph plan",
        task: "用英文写 4 行：Thesis / Paragraph 1 / Paragraph 2 / Counterargument。",
        phrases: [
          ["This essay argues that...", "本文认为……"],
          ["The evidence suggests that...", "证据表明……"],
          ["However, this argument has limitations.", "然而，这一论点有局限。"]
        ],
        sources: []
      },
      {
        id: "study-exam",
        meta: "Exam · revision",
        title: "考试：复习、答题和时间管理",
        summary: "考试英语不是背难词，而是看懂指令、组织答案、控制时间。",
        zh: "如果有考试或 timed assessment，她要先熟悉题目指令：define, explain, compare, evaluate。复习时把每个 topic 做成 1 页英文 cheat sheet：definition, theory, example, criticism。",
        easy: "In an exam, I should read the instruction carefully, plan my answer and leave time to check.",
        facts: [
          "看到 evaluate 时，不只是描述，还要判断强弱。",
          "答题前用 2-3 分钟列结构，避免写散。",
          "常用句：This answer will first..., then..., finally..."
        ],
        taskTitle: "写一个 10 分钟答题框架",
        task: "选一个主题，用英文写 5 行考试答案结构：definition, argument, example, limitation, conclusion。",
        phrases: [
          ["This answer will first define...", "本答案会先定义……"],
          ["A useful example is...", "一个有用例子是……"],
          ["A limitation of this view is...", "这个观点的局限是……"]
        ],
        sources: []
      }
    ]
  },
  travel: {
    title: "假期旅行",
    kicker: "Breaks · weekends · safety",
    modules: [
      {
        id: "travel-holidays",
        meta: "Holiday planning",
        title: "假期安排：先休息，再探索",
        summary: "留学假期不是必须跑满景点。要平衡恢复、社交、作业和旅行。",
        zh: "建议分成三类：短周末、reading week/小长假、圣诞或复活节长假。她英语不强时，旅行也是练英语好机会，但行程要保守，避免每天换城市。",
        easy: "During holidays, I can rest, catch up with study and take short trips from Birmingham.",
        facts: [
          "短途可考虑：Birmingham city centre, Stratford-upon-Avon, Oxford, London, Manchester, Bath。",
          "旅行前检查：train ticket, return time, accommodation address, phone battery, emergency contact。",
          "景点开放时间、火车罢工、天气都会变化，要出发前复查。"
        ],
        taskTitle: "写一个 weekend plan",
        task: "用英文写 6 行：destination, transport, budget, one museum/place, food, return time。",
        phrases: [
          ["I would like a return ticket to...", "我想买去……的往返票。"],
          ["Is this seat reserved?", "这个座位有人预订吗？"],
          ["What time is the last train back?", "最后一班返程火车几点？"]
        ],
        sources: ["visit-birmingham"]
      },
      {
        id: "travel-visitors",
        meta: "Visitors and local life",
        title: "带家人朋友玩伯明翰",
        summary: "练习介绍城市、点餐、订票和安排轻松行程。",
        zh: "如果家人来英国，她可以练一套简单介绍：Birmingham is known for... / We can take the train to... / Let's book tickets in advance. 这也是建立英语自信的好场景。",
        easy: "If my family visits, I can show them Birmingham and plan a simple day trip.",
        facts: [
          "伯明翰适合安排：运河、博物馆、Bullring、学校周边、当地餐厅。",
          "带家人旅行时不要安排太满，预留交通延误和休息时间。",
          "订票和餐厅场景适合练 booking, reservation, availability。"
        ],
        taskTitle: "写一段城市介绍",
        task: "用英文写 80-100 词，向家人介绍伯明翰和一个你想带他们去的地方。",
        phrases: [
          ["Birmingham is well connected by train.", "伯明翰火车交通方便。"],
          ["Let's book in advance.", "我们提前预订吧。"],
          ["Could I make a reservation for three people?", "我可以订三个人的位置吗？"]
        ],
        sources: ["visit-birmingham"]
      }
    ]
  }
};

chapters.prepare.modules.push(
  {
    id: "prep-school-systems",
    meta: "T-3 weeks · university systems",
    title: "学校系统：邮箱、Canvas/平台、Welcome Week",
    summary: "先把学校系统跑通，避免到了英国才发现收不到邮件、进不了课程页面。",
    zh: "这一模块关注“入学信息流”。她需要知道学校邮箱是主渠道，课程平台会放 reading、slides、deadline 和 announcement。中文先理解系统用途，再练英文问法。",
    easy: "I need to check my university email every day and make sure I can access the learning platform.",
    facts: [
      "到校前确认：学校邮箱、学生账号、多因素认证、课程平台、住宿系统、Welcome timetable。",
      "Welcome Week 通常会有注册、学院介绍、图书馆介绍、社团活动和安全说明。",
      "如果平台打不开，先截图错误信息，再联系 IT support。"
    ],
    taskTitle: "写一封 IT support 求助邮件",
    task: "用英文写 80-100 词：你无法登录课程平台，说明账号、错误提示、已经尝试过的步骤。",
    phrases: [
      ["I am unable to access the learning platform.", "我无法进入学习平台。"],
      ["I have tried resetting my password.", "我尝试过重置密码。"],
      ["Could you advise me on the next step?", "请问下一步该怎么做？"]
    ],
    sources: ["uob-welcome"]
  },
  {
    id: "prep-phone-bank",
    meta: "First 72 hours · phone and bank",
    title: "落地 72 小时：手机卡、银行、地址证明",
    summary: "落地前三天优先解决通讯、支付和地址证明，生活会立刻顺很多。",
    zh: "她可以按顺序处理：先能上网，再能付款，再准备银行或学校需要的地址证明。英语上重点练 account、proof of address、appointment、SIM plan。",
    easy: "In my first few days, I need a SIM card, a way to pay and proof of address if the bank asks for it.",
    facts: [
      "常见材料：passport, student ID, visa/eVisa status, accommodation letter, university enrolment letter。",
      "银行或手机店可能会问 monthly plan, pay as you go, contract, proof of address。",
      "不要急着签长期合约；先确认套餐、取消规则和国际通话需求。"
    ],
    taskTitle: "写一段手机店询问",
    task: "写 6 轮英文对话：你想买手机卡，询问月费、流量、是否可以随时取消。",
    phrases: [
      ["Do you have a pay-as-you-go SIM?", "有预付费手机卡吗？"],
      ["How much data is included?", "包含多少流量？"],
      ["Can I cancel it monthly?", "可以按月取消吗？"]
    ],
    sources: []
  },
  {
    id: "prep-emergency",
    meta: "Safety · emergency language",
    title: "安全与紧急情况：先会求助",
    summary: "不是制造焦虑，而是把求助语言提前准备好。",
    zh: "安全模块只训练必要表达：身体不舒服、迷路、东西丢了、需要报警、需要联系学校。她不需要临场组织复杂句，能说清楚地点和问题就够。",
    easy: "If I need help, I should say where I am, what happened and what I need.",
    facts: [
      "英国紧急情况拨 999，非紧急医疗建议可用 NHS 111。",
      "手机里保存：学校 security、住宿 reception、紧急联系人、保险信息、住宿地址。",
      "练习拼读 postcode 和电话号码很重要。"
    ],
    taskTitle: "写一张 Emergency card",
    task: "用英文写 8 行：姓名、住宿地址、紧急联系人、过敏/药物、学校电话、GP、保险、I need help with...",
    phrases: [
      ["I need help. I am at...", "我需要帮助。我在……"],
      ["I have lost my wallet.", "我的钱包丢了。"],
      ["Could you call campus security?", "可以帮我联系校园安保吗？"]
    ],
    sources: ["nhs-gp"]
  }
);

chapters.life.modules.push(
  {
    id: "life-nhs-gp",
    meta: "健康 · GP and pharmacy",
    title: "健康：GP、药房与看病表达",
    summary: "把注册 GP、预约、描述症状和买药分开练。",
    zh: "看病场景最怕临时想词。可以提前准备症状词：headache, fever, cough, stomach pain, rash, anxiety, insomnia。描述时按时间、程度、影响来讲。",
    easy: "I would like to register with a GP. I have had a cough for three days and I would like some advice.",
    facts: [
      "NHS 官方说明，在英格兰可注册 GP surgery，通常需要填写信息。",
      "药房可以咨询轻微症状，但严重或紧急情况要联系 111/999。",
      "描述症状用三步：when it started, how serious it is, what you have tried."
    ],
    taskTitle: "写一段症状描述",
    task: "写 80 词：你咳嗽三天、睡不好、想预约 routine appointment。",
    phrases: [
      ["I would like to register with the practice.", "我想注册这家 GP。"],
      ["I have had this symptom for three days.", "这个症状持续三天了。"],
      ["Is there a routine appointment available?", "有非紧急预约吗？"]
    ],
    sources: ["nhs-gp"]
  },
  {
    id: "life-social",
    meta: "社交 · small talk",
    title: "社交：室友、同学和社团寒暄",
    summary: "社交英语先练轻量表达，不要一上来聊太深。",
    zh: "她从新加坡到英国，社交风格可能会变化。英国 small talk 常围绕天气、课程、周末、城市、食物。目标是能自然接话和结束对话。",
    easy: "I can start with simple small talk about the course, the weather or weekend plans.",
    facts: [
      "常见开场：How are you finding the course? Have you been to the city centre yet?",
      "常见回应要带一点细节，避免只说 yes/no。",
      "如果想结束对话，可说: It was nice talking to you. I should get going."
    ],
    taskTitle: "写 5 个 small talk 回答",
    task: "分别回答：天气、课程、伯明翰、周末、食物。每个回答 1-2 句。",
    phrases: [
      ["How are you finding the course so far?", "你目前觉得这门课怎么样？"],
      ["I am still getting used to it.", "我还在适应。"],
      ["It was nice talking to you.", "很高兴和你聊天。"]
    ],
    sources: []
  },
  {
    id: "life-shopping-returns",
    meta: "消费 · returns and receipts",
    title: "购物：退换货、收据和客服",
    summary: "真实生活里退换货表达非常高频，尤其是尺码、床品和电子配件。",
    zh: "她需要会说明：买了什么、什么时候买的、哪里不合适、想退款还是换货。表达要礼貌但清楚。",
    easy: "I bought this yesterday, but it does not fit. Could I return it or exchange it for a different size?",
    facts: [
      "保留 receipt 或 email confirmation。",
      "常见词：refund, exchange, faulty, receipt, return policy, original packaging。",
      "不要只说 I don't like it；最好说明具体原因。"
    ],
    taskTitle: "写一段退换货对话",
    task: "写 8 轮英文对话：衣服尺码不合适，想换小一码。",
    phrases: [
      ["Could I return this, please?", "我可以退这个吗？"],
      ["It does not fit me well.", "它不太合身。"],
      ["Do I need the original packaging?", "需要原包装吗？"]
    ],
    sources: []
  },
  {
    id: "life-council-tax-bills",
    meta: "住 · bills and letters",
    title: "账单和信件：看懂正式通知",
    summary: "英国生活会收到很多正式邮件和信件，先学会提取动作要求。",
    zh: "信件不用逐字读，先找：谁发的、关于什么、要你做什么、截止日期、如果不懂联系谁。学生可能会遇到 council tax exemption、utility bills、parcel notice。",
    easy: "When I receive an official letter, I should check the deadline and what action is required.",
    facts: [
      "关键词：deadline, required, exempt, bill, reference number, contact us。",
      "如果是 council tax，学生通常需要按学校/当地要求提交豁免材料，但具体规则要查官方说明。",
      "不确定时，把信件带去 student support 或 accommodation reception 问。"
    ],
    taskTitle: "做一张 letter reading 模板",
    task: "写 5 个英文问题：Who sent it? What is it about? What do I need to do? What is the deadline? Who can I contact?",
    phrases: [
      ["Could you help me understand this letter?", "可以帮我看懂这封信吗？"],
      ["What action is required?", "需要我做什么？"],
      ["Is there a deadline?", "有截止日期吗？"]
    ],
    sources: []
  },
  {
    id: "life-time-routine",
    meta: "习惯 · weekly routine",
    title: "一周生活节奏：做饭、洗衣、采购、复习",
    summary: "建立稳定节奏，比临时补救更能降低压力。",
    zh: "留学生活不是每天都很精彩，很多时候是靠 routine 稳住：固定采购、做饭、洗衣、整理 notes、运动和休息。英语练习也可以嵌入这些小任务。",
    easy: "A weekly routine helps me manage food, laundry, study and rest.",
    facts: [
      "建议每周固定：一次大采购、两次做饭备餐、一次洗衣、两次复习 notes。",
      "用英文写 routine 能顺便练时间表达：on Monday evening, twice a week, every other day。",
      "如果课程压力大，先保证睡眠、吃饭和基本运动。"
    ],
    taskTitle: "写一份 weekly routine",
    task: "用英文写周一到周日计划，每天 2 个动作，包含生活和学习。",
    phrases: [
      ["I usually do laundry once a week.", "我通常每周洗一次衣服。"],
      ["I need to catch up on my readings.", "我需要补阅读。"],
      ["I will cook enough for two days.", "我会做够两天的饭。"]
    ],
    sources: []
  }
);

chapters.study.modules.push(
  {
    id: "study-reading",
    meta: "Reading · academic articles",
    title: "阅读文献：从摘要到批判问题",
    summary: "不要从第一页硬读到最后一页，先建立阅读路线。",
    zh: "文献阅读可以按顺序：abstract、introduction、headings、conclusion、再回到关键段落。每篇只先抓研究问题、观点、证据、局限。",
    easy: "When I read an article, I should identify the research question, main argument, evidence and limitations.",
    facts: [
      "做 reading notes 时，不要只摘抄；要写自己的 question 和 connection。",
      "常见词：argument, evidence, limitation, methodology, implication。",
      "每篇 reading 产出 5 行笔记就够开始 seminar。"
    ],
    taskTitle: "写 5 行 reading note",
    task: "用英文写模板：Question / Argument / Evidence / Limitation / My seminar question。",
    phrases: [
      ["The author argues that...", "作者认为……"],
      ["The evidence is based on...", "证据基于……"],
      ["One limitation is...", "一个局限是……"]
    ],
    sources: []
  },
  {
    id: "study-email",
    meta: "Email · tutor and admin",
    title: "学术邮件：清楚、简短、礼貌",
    summary: "邮件不是写作文，而是让对方快速知道你需要什么。",
    zh: "邮件模板分四步：问候、背景、具体请求、感谢。不要写很多歉意，也不要只说 I don't understand。",
    easy: "A good academic email should be clear, polite and specific.",
    facts: [
      "Subject line 要具体：Question about Essay 1 scope。",
      "正文先说明你已经查过哪里，再问一个具体问题。",
      "结尾用 Best regards 即可，语气自然。"
    ],
    taskTitle: "写一封 tutor 邮件",
    task: "写 100-130 词：你想确认论文是否可以比较两个 case studies。",
    phrases: [
      ["I am writing to ask whether...", "我写信想询问是否……"],
      ["I have checked the module handbook.", "我查过课程手册。"],
      ["Thank you very much for your time.", "非常感谢您的时间。"]
    ],
    sources: []
  },
  {
    id: "study-groupwork",
    meta: "Group work · collaboration",
    title: "小组作业：分工、催进度和保留记录",
    summary: "小组合作要具体到 owner、deadline、deliverable。",
    zh: "很多小组问题不是英语问题，而是任务不清楚。她要学会温和但明确地说：谁负责什么、什么时候交、交什么格式。",
    easy: "In group work, we should agree on roles, deadlines and the first draft.",
    facts: [
      "会后最好发一条 summary message，把分工写下来。",
      "催进度时用 check in 比 chase 更柔和。",
      "遇到长期不合作，保留记录并咨询 tutor。"
    ],
    taskTitle: "写一条 group meeting summary",
    task: "写 100 词：列出三个人的任务、截止日期和下次 meeting 时间。",
    phrases: [
      ["Could you take ownership of this section?", "你可以负责这一部分吗？"],
      ["Shall we set a deadline for Friday?", "我们把截止时间定在周五好吗？"],
      ["I just wanted to check in on the draft.", "我想确认一下草稿进度。"]
    ],
    sources: []
  },
  {
    id: "study-presentation",
    meta: "Presentation · speaking",
    title: "课堂展示：开场、过渡和回答问题",
    summary: "展示不是背稿，先练结构句和救场句。",
    zh: "她可以准备三类句子：开场说明主题、过渡到下一部分、回答问题时争取时间。这样即使紧张，也不会卡住。",
    easy: "In a presentation, I can use signposting phrases to guide the audience.",
    facts: [
      "展示结构：topic, why it matters, three points, conclusion。",
      "回答问题时可以先说: That's a helpful question. Let me think for a moment.",
      "幻灯片文字少一些，口头解释清楚更重要。"
    ],
    taskTitle: "写一个 1 分钟展示开场",
    task: "写 120 词：介绍主题、为什么重要、你会讲哪三点。",
    phrases: [
      ["Today, I will talk about...", "今天我会讲……"],
      ["This matters because...", "这很重要，因为……"],
      ["I will now move on to...", "接下来我会转到……"]
    ],
    sources: []
  },
  {
    id: "study-referencing",
    meta: "Referencing · integrity",
    title: "引用与学术诚信：避免无意抄袭",
    summary: "学术写作必须知道什么时候引用、怎么改写、如何记录来源。",
    zh: "这一模块不教具体某一种格式细节，而是教习惯：读文献时马上记来源；改写不是换几个词；每个关键观点都要能追溯。",
    easy: "I should keep track of my sources and reference ideas that are not my own.",
    facts: [
      "常见风险：复制原句没加引号、改写太接近原文、忘记引用数据或观点。",
      "写作时区分：my argument / source evidence / my analysis。",
      "最终提交前做 referencing checklist。"
    ],
    taskTitle: "做一张 referencing checklist",
    task: "写 8 个英文检查项，例如: Have I cited every key idea?",
    phrases: [
      ["According to Smith (2022), ...", "根据 Smith（2022）……"],
      ["This suggests that...", "这表明……"],
      ["I need to paraphrase this more clearly.", "我需要更清楚地改写这句。"]
    ],
    sources: []
  },
  {
    id: "study-feedback",
    meta: "Feedback · improvement",
    title: "看懂反馈：把分数变成下一步",
    summary: "Feedback 不是评价你这个人，而是下一篇作业的路线图。",
    zh: "拿到 feedback 后先分类：argument、structure、evidence、criticality、language、referencing。每类只选一个改进动作。",
    easy: "When I receive feedback, I should identify two concrete actions for my next assignment.",
    facts: [
      "常见反馈词：too descriptive, needs more analysis, unclear structure, stronger evidence。",
      "不要只看分数，重点看 marker 想让你下一步怎么改。",
      "可以带着 feedback 去 office hour 问具体例子。"
    ],
    taskTitle: "写一封 feedback follow-up 邮件",
    task: "写 90 词：你看了反馈，想请 tutor 举例说明如何加强 analysis。",
    phrases: [
      ["Could you give me an example of stronger analysis?", "可以举例说明更强的分析吗？"],
      ["I would like to improve this in my next assignment.", "我想在下次作业中改进。"],
      ["I understand the general comment, but I am unsure how to apply it.", "我理解总体反馈，但不确定如何应用。"]
    ],
    sources: []
  }
);

chapters.travel.modules.push(
  {
    id: "travel-budget",
    meta: "Budget · trains and stays",
    title: "旅行预算：交通、住宿、门票、餐饮",
    summary: "先做预算，再决定城市数量，避免假期回来更累。",
    zh: "旅行预算训练很适合英语学习：return ticket, off-peak, hostel, cancellation policy, admission fee。每次旅行前先写英文预算表。",
    easy: "Before I book a trip, I should check transport, accommodation, tickets, food and cancellation rules.",
    facts: [
      "火车票价格波动大，提前买和 off-peak 通常更友好，但要看具体路线。",
      "住宿要看 check-in time、cancellation policy、distance from station。",
      "预算要留 emergency money，不要全花在门票和餐厅。"
    ],
    taskTitle: "写旅行预算表",
    task: "用英文列 6 行预算：train, accommodation, food, museum, local transport, emergency.",
    phrases: [
      ["Is this ticket refundable?", "这张票可以退吗？"],
      ["What is the cancellation policy?", "取消政策是什么？"],
      ["How far is it from the station?", "离车站多远？"]
    ],
    sources: ["visit-birmingham"]
  },
  {
    id: "travel-safety",
    meta: "Safety · solo travel",
    title: "独自出行：安全检查和求助表达",
    summary: "旅行时把路线、返程和联系方式准备清楚。",
    zh: "独自出行不是不能玩，而是要有边界：晚上不要安排太晚返程，手机电量要够，住宿地址和回程票要离线保存。",
    easy: "When I travel alone, I should keep my phone charged and share my plan with someone I trust.",
    facts: [
      "出发前保存：return ticket, hotel address, emergency contact, map screenshot。",
      "如果迷路，进入店铺或车站询问比在路边慌张更安全。",
      "表达要简单：I am lost. Could you help me find the station?"
    ],
    taskTitle: "写一条行程分享消息",
    task: "用英文写给朋友：你去哪、几点出发、住哪里、几点回来、如何联系你。",
    phrases: [
      ["I am travelling to... for the weekend.", "我周末去……旅行。"],
      ["I expect to be back by...", "我预计……前回来。"],
      ["Could you help me find the nearest station?", "可以帮我找最近的车站吗？"]
    ],
    sources: []
  }
);

const moduleById = (id) => Object.values(chapters).flatMap((chapter) => chapter.modules).find((module) => module.id === id);

Object.assign(moduleById("study-essay"), {
  title: "Essay 写作：从题目拆解到完整论文",
  summary: "这一节按真实硕士论文流程教：读题、立论点、搭结构、写段落、连接句、学术词汇和最终检查。",
  zh: "Essay 不是把文献排队，也不是把中文观点直接翻译成英文。它通常要回答一个具体问题，提出一个可争辩的中心论点，再用每个段落逐步证明。她可以先学固定结构，再逐渐提高语言。",
  easy: "A good essay answers the question, presents a clear argument, uses evidence and explains why the evidence matters.",
  facts: [
    "先拆题目动词：discuss 是讨论不同观点，evaluate 是判断强弱，critically analyse 是解释并评价。",
    "常见结构：Introduction, main body paragraphs, counterargument or limitation, conclusion, reference list。",
    "每段只服务一个 point。不要一个段落里同时讲背景、例子、反驳和新观点。",
    "学术写作要少用 I think / very / good / bad，多用 evidence suggests / significant / limited / problematic。",
    "最后检查：有没有回答题目？每段 topic sentence 是否清楚？引用是否完整？"
  ],
  deepDive: [
    {
      title: "1. Essay 的常见整体结构",
      points: [
        "Introduction: 交代背景，但不要写太长；定义关键词；直接回答题目；给出 essay roadmap。",
        "Main body: 通常 3-5 个主体段，每段一个论点，用 evidence 支撑，再解释它如何回答题目。",
        "Counterargument / limitation: 展示你知道观点的边界，不是自我否定，而是提高 criticality。",
        "Conclusion: 不放新材料；总结论证路径；回答 so what，也就是这个结论为什么重要。"
      ],
      example: "This essay argues that X is important, but its impact depends on Y. It will first..., then..., and finally..."
    },
    {
      title: "2. 段落结构：TEEL / PEEL",
      points: [
        "Topic sentence: 第一小句就告诉读者这一段的论点，不要先讲故事。",
        "Evidence: 引文、数据、理论或案例。证据不能自己说话，需要你解释。",
        "Explanation / Analysis: 解释这个证据为什么支持你的论点，体现你的思考。",
        "Link: 最后一句把段落连回 essay question 或下一段。"
      ],
      example: "Topic: Seminar participation is shaped by confidence, not only preparation.\nEvidence: Smith (2022) shows that...\nAnalysis: This matters because...\nLink: Therefore, participation should be understood as..."
    },
    {
      title: "3. 连接词按功能记，不要死背",
      points: [
        "添加观点：Furthermore, In addition, Moreover。",
        "转折/限制：However, Nevertheless, Although this is useful, ...。",
        "因果：Therefore, As a result, This suggests that ...。",
        "举例：For example, For instance, This can be seen in ...。",
        "比较：Similarly, In contrast, Compared with ...。",
        "总结：Overall, Taken together, This indicates that ..."
      ],
      example: "不要每段都用 However。先问自己：我是添加、转折、因果、举例，还是总结？"
    },
    {
      title: "4. 常用词 vs 学术词",
      points: [
        "a lot of -> a significant amount of / a considerable number of。",
        "good -> effective / valuable / beneficial / robust。",
        "bad -> problematic / limited / ineffective / harmful。",
        "shows -> suggests / indicates / demonstrates / highlights。",
        "talks about -> examines / discusses / explores / addresses。",
        "because -> because of / due to / as a result of / given that。"
      ],
      example: "Weak: This shows online learning is bad.\nAcademic: This evidence suggests that online learning may be less effective when students need structured interaction."
    },
    {
      title: "5. 从中文思路转英文论证",
      points: [
        "中文思路常先铺垫，英文 essay 更喜欢先亮观点。",
        "把“我觉得这个问题很复杂”改成可证明的 claim：This issue is complex because X and Y interact。",
        "每个中文大点都问：Can I prove this with a source? Does it answer the question?",
        "不要直接翻译成复杂长句。先写短句，再合并。"
      ],
      example: "中文想法：语言不自信会影响课堂参与。\n英文论点：Language confidence shapes seminar participation because it affects how quickly students can turn understanding into spoken contributions."
    },
    {
      title: "6. Essay 写作流程",
      points: [
        "Day 1: 读题，标出 command word 和 keywords。",
        "Day 2: 找 6-8 篇核心文献，做 reading note。",
        "Day 3: 写 thesis statement 和 paragraph plan。",
        "Day 4-5: 写 body paragraphs，先不纠结完美语言。",
        "Day 6: 写 introduction 和 conclusion。",
        "Day 7: 检查 argument, referencing, word count, grammar。"
      ],
      example: "Mini-plan: Thesis -> Point 1 -> Point 2 -> Limitation -> Conclusion."
    }
  ],
  taskTitle: "写一个完整 essay plan",
  task: "选一个题目，用英文写：question breakdown、thesis statement、4 个 paragraph topic sentences、counterargument、conclusion sentence。",
  phrases: [
    ["This essay argues that...", "本文认为……"],
    ["The evidence suggests that...", "证据表明……"],
    ["This is significant because...", "这很重要，因为……"],
    ["However, this argument has limitations.", "然而，这一论点有局限。"],
    ["Taken together, these points indicate that...", "综合来看，这些观点表明……"]
  ],
  sources: ["uob-academic-skills"]
});

Object.assign(moduleById("life-transport"), {
  title: "行：用 App 买火车票、查车和省钱",
  summary: "这一节不只学问路，而是教她真实在英国怎么查车、买票、用 Railcard、看 platform 和处理 delay。",
  zh: "英国火车出行主要靠线上查车和买票。她需要先装好 National Rail、Trainline 或 West Midlands Railway 这类 App；如果符合年龄或学生条件，再研究 Railcard。日常不是到窗口问票，而是在手机上比较时间、价格、换乘和退改规则。",
  easy: "I should use a train app to check times, compare prices, buy tickets and follow live updates.",
  facts: [
    "National Rail 官方 App 可做 journey planning、买票、查看 live trains 和 disruption updates。",
    "West Midlands Railway App 可买 UK train tickets、查 train times 和 live travel information，适合伯明翰及周边。",
    "Trainline 在英国很常用，界面友好，但要注意有些票可能有 booking fee，购买前看清总价。",
    "16-25 Railcard 通常适合年轻学生；数字 Railcard 需要官方 app 显示，出行时要能出示。",
    "买票时重点看：single/return, off-peak/anytime/advance, platform, changes, refund rules。"
  ],
  deepDive: [
    {
      title: "1. 建议安装哪些 App",
      points: [
        "National Rail: 官方信息入口，适合查全英国火车、实时状态和 disruption。",
        "West Midlands Railway: 伯明翰本地和区域铁路常用，可买票和看 live updates。",
        "Trainline: 很多人用来比价和买票，体验友好，但付款前看是否有手续费。",
        "Google Maps / Apple Maps: 适合查从宿舍到车站、站内换乘和步行时间。"
      ],
      example: "日常组合：Google Maps 查路线 -> National Rail/WMR 查火车 -> App 买票 -> 到站看 platform。"
    },
    {
      title: "2. 第一次线上买票流程",
      points: [
        "输入 From / To，例如 Birmingham New Street 到 London Euston。",
        "选择日期和时间，确认是 single 还是 return。",
        "看清票种：Advance 通常便宜但限制多；Off-Peak 更灵活；Anytime 最灵活但贵。",
        "如果有 Railcard，购买前添加 Railcard 类型，价格会变化。",
        "付款后保存 e-ticket / mobile ticket，并确认是否需要在闸机扫码。"
      ],
      example: "Checklist: date, time, station, changes, ticket type, railcard, refund rules, QR code."
    },
    {
      title: "3. 到车站后看什么",
      points: [
        "先看 departure board，确认 platform、destination 和 calling points。",
        "英国同一个站台可能有不同方向列车，不要只看站台，要看目的地和时间。",
        "遇到 delayed / cancelled，先看 App 更新，再听站内广播。",
        "如果有 reserved seat，车厢座位上可能会显示 reserved from/to。"
      ],
      example: "Excuse me, is this the train to London Euston? Does it stop at Coventry?"
    },
    {
      title: "4. 常见票务词汇",
      points: [
        "Single: 单程；Return: 往返。",
        "Advance: 提前指定班次票，常便宜但限制多。",
        "Off-Peak: 非高峰票，通常比 Anytime 便宜，但要看时间限制。",
        "Anytime: 灵活票，通常更贵。",
        "Change at: 在某站换乘；Calling at: 经停站。"
      ],
      example: "The 10:03 service to Manchester is delayed. Change at Wolverhampton."
    }
  ],
  taskTitle: "做一次模拟线上购票",
  task: "选一条路线，比如 Birmingham New Street -> London Euston。写下：App 名称、出发时间、票种、是否换乘、价格、退改限制、你会怎么到车站。",
  phrases: [
    ["I will check live updates before leaving.", "出门前我会查实时更新。"],
    ["Does this ticket allow travel on any off-peak train?", "这张票可以坐任意非高峰车次吗？"],
    ["Where can I find the platform number?", "在哪里看站台号？"],
    ["Is this an e-ticket or do I need to collect it?", "这是电子票，还是需要取票？"]
  ],
  sources: ["national-rail-app", "wmr-app", "railcard", "tfwm"]
});

Object.assign(moduleById("life-food"), {
  title: "食：英国 grocery 购物全流程",
  summary: "这一节教她真的怎么买菜：去哪买、线上怎么买、线下怎么逛、第一周买什么、怎么省钱和看标签。",
  zh: "Grocery 不只是 food。它包括主食、蔬菜水果、肉蛋奶、冷冻食品、调味料、洗洁精、厨房纸、洗衣液和基础日用品。刚到英国，先解决一周能吃饭和生活，再慢慢探索中超、外卖和餐厅。",
  easy: "Grocery shopping includes food, household items and basic toiletries. I can buy them in supermarkets, online or from Asian grocery stores.",
  facts: [
    "Tesco 和 Sainsbury's 都有线上 grocery、delivery 和 Click+Collect。",
    "Aldi/Lidl 通常适合线下省钱采购；Waitrose/M&S Food 更贵但质量稳定；Iceland 常见冷冻食品。",
    "英国超市自有品牌常更便宜：Tesco own brand, Sainsbury's Stamford Street, Aldi own label 等。",
    "中超/亚洲超市适合买米、酱油、火锅料、面、调味料和熟悉食材。",
    "第一周不要一次买太多生鲜，先建立做饭节奏，避免浪费。"
  ],
  deepDive: [
    {
      title: "1. 常见 grocery 分类",
      points: [
        "Carbs: rice, pasta, noodles, bread, oats, potatoes。",
        "Protein: eggs, chicken, tofu, fish, beans, yoghurt。",
        "Vegetables and fruit: broccoli, carrots, spinach, tomatoes, apples, bananas。",
        "Frozen: frozen vegetables, dumplings, pizza, fish fillets, berries。",
        "Household: washing-up liquid, sponge, kitchen roll, bin bags, laundry detergent。",
        "Toiletries: shampoo, shower gel, toothpaste, sanitary products, tissues。"
      ],
      example: "First-week basket: rice, eggs, milk, yoghurt, chicken, broccoli, fruit, frozen dumplings, washing-up liquid, kitchen roll."
    },
    {
      title: "2. 线下怎么买",
      points: [
        "进店先看 aisle signs，比如 Bakery, Dairy, Frozen, Household。",
        "看 price per kg / per 100g，比只看总价更准确。",
        "结账时可能问 Do you need a bag? 袋子通常要钱，建议自带 reusable bag。",
        "自助结账常见提示：unexpected item in bagging area, approval needed。",
        "保留 receipt，退换或查账会用到。"
      ],
      example: "Could you help me find the frozen vegetables? / Do I need to scan my Clubcard?"
    },
    {
      title: "3. 线上怎么买",
      points: [
        "Tesco/Sainsbury's 可线上选 delivery 或 Click+Collect；先输入 postcode 看是否覆盖。",
        "线上购物要提前选 delivery slot，热门时间可能满。",
        "注意 minimum basket、delivery fee、substitutions。如果不想替换，取消 allow substitutions。",
        "大件和重物适合线上买：米、洗衣液、厨房纸、饮料、罐头。",
        "刚到第一周如果没有锅具，可以先买 ready meals、sandwich、salad、fruit 过渡。"
      ],
      example: "I would like delivery to my accommodation. Please do not substitute this item."
    },
    {
      title: "4. 省钱策略",
      points: [
        "办会员：Tesco Clubcard、Nectar card 等，很多折扣需要会员价。",
        "比较 unit price，而不是只看黄色折扣标签。",
        "批量买主食和日用品，少量买生鲜。",
        "学会用 reduced section，但注意保质期。",
        "每周固定 meal plan，减少临时外卖。"
      ],
      example: "Budget formula: 2 proteins + 3 vegetables + 1 carb + 2 frozen backups + breakfast items."
    },
    {
      title: "5. 看标签和饮食安全",
      points: [
        "Use by: 食品安全日期，过了要谨慎；Best before: 品质日期，不等于立刻不能吃。",
        "Allergy advice: 看 nuts, milk, gluten, sesame 等过敏源。",
        "Storage: keep refrigerated / once opened, consume within 2 days。",
        "Cooking instructions: oven, microwave, hob 的时间不同。",
        "如果有宗教/饮食限制，学会看 vegetarian, vegan, halal。"
      ],
      example: "Does this contain nuts? / How long can I keep it after opening?"
    }
  ],
  taskTitle: "做一张第一周 grocery plan",
  task: "写一张英文购物计划：线下买什么、线上买什么、中超买什么。每类至少 6 项，并估算预算。",
  phrases: [
    ["Where is the frozen section?", "冷冻区在哪里？"],
    ["Do you offer Click+Collect?", "你们支持自提吗？"],
    ["Please do not substitute this item.", "请不要替换这个商品。"],
    ["What is the price per kilogram?", "每公斤价格是多少？"],
    ["Does this need to be refrigerated?", "这个需要冷藏吗？"]
  ],
  sources: ["uob-costs", "tesco-grocery", "sainsburys-grocery"]
});

const contentUpgrades = {
  "prep-documents": {
    deepDive: [
      {
        title: "1. 出发前文件夹怎么分",
        points: [
          "Identity: passport, visa decision letter, eVisa/UKVI account evidence。",
          "University: CAS, offer letter, enrolment information, tuition/payment evidence if relevant。",
          "Accommodation: contract, address, check-in instructions, emergency contact。",
          "Health and insurance: vaccination/medical notes, prescriptions, travel insurance if purchased。",
          "Money: bank card, emergency card, first-month budget, proof of funds if you want a backup copy。"
        ],
        example: "文件命名示例：01_passport.pdf / 02_eVisa_check.pdf / 03_CAS.pdf / 04_accommodation_address.pdf"
      },
      {
        title: "2. eVisa 和护照信息检查",
        points: [
          "确认 UKVI account 可以登录。",
          "确认 eVisa 关联的 passport 是出行时使用的那本。",
          "把登录邮箱、电话号码、备用验证码方式记在安全位置。",
          "不要只截图一张页面；最好知道自己如何重新登录查看。"
        ],
        example: "I have checked my UKVI account and my passport details before travel."
      },
      {
        title: "3. 入境问题的回答模板",
        points: [
          "Purpose: I am here to study a master's degree。",
          "Institution: at the University of Birmingham。",
          "Accommodation: I will stay in student accommodation / private accommodation。",
          "Evidence: I have my confirmation letter here if you need it。"
        ],
        example: "I am here to study a master's degree at the University of Birmingham. I will stay in student accommodation, and I have my confirmation letter here."
      }
    ]
  },
  "prep-packing": {
    deepDive: [
      {
        title: "1. 随身包必须放什么",
        points: [
          "Passport, phone, charger, power bank, wallet and bank cards。",
          "Printed address and check-in instructions。",
          "One set of clothes and basic toiletries in case luggage is delayed。",
          "Prescription medicine and glasses/contact lenses。",
          "A pen, small notebook and emergency contact card。"
        ],
        example: "随身包原则：第一晚不用打开托运行李也能过。"
      },
      {
        title: "2. 托运行李按生活场景装",
        points: [
          "Sleep: bedding can often be bought after arrival, but first-night sleepwear should bring。",
          "Study: laptop, adapter, charger, backup cable。",
          "Weather: waterproof jacket, layers, comfortable shoes。",
          "Cooking: do not overpack heavy kitchenware; bring only small familiar items if needed。",
          "Health: common medicine with English notes if possible。"
        ],
        example: "不要带太多锅碗瓢盆；英国可以买到，重量留给更必要的东西。"
      },
      {
        title: "3. 到英国再买更合理的东西",
        points: [
          "Bedding, pillows, hangers, laundry basket, cleaning spray。",
          "Large toiletries, detergent, kitchen roll, bin bags。",
          "Bulky winter items if suitcase空间有限。",
          "Basic stationery and storage boxes。"
        ],
        example: "Where can I buy bedding near campus?"
      }
    ]
  },
  "prep-money": {
    deepDive: [
      {
        title: "1. 第一月预算结构",
        points: [
          "Fixed: rent, deposit, tuition-related payments if any。",
          "Setup: bedding, kitchen items, SIM card, transport from airport。",
          "Weekly: groceries, laundry, local transport, toiletries。",
          "Buffer: emergency money for delays, taxi, replacement items。"
        ],
        example: "First month budget = rent/deposit + setup costs + weekly living + emergency buffer."
      },
      {
        title: "2. 学会看包含与不包含",
        points: [
          "Rent may or may not include bills in private housing。",
          "Accommodation may charge by instalment, term or year。",
          "Some services have refundable deposit, others have non-refundable fees。",
          "Always check due date and cancellation terms。"
        ],
        example: "Is electricity included in the rent? Is the deposit refundable?"
      },
      {
        title: "3. 不要只换算成人民币",
        points: [
          "按周看 grocery、交通和 laundry，更贴近英国生活节奏。",
          "区分一次性 setup cost 和每周 recurring cost。",
          "价格会变化，临行前 2-4 周重新查学校和官方页面。"
        ],
        example: "Recurring cost: groceries, transport, laundry. One-off cost: bedding, SIM setup, kitchen items."
      }
    ]
  },
  "prep-school-systems": {
    deepDive: [
      {
        title: "1. 到校前账号清单",
        points: [
          "University email: 每天查，重要通知都在这里。",
          "Learning platform: 看 reading list, slides, deadlines, announcements。",
          "Student portal: 注册、缴费、个人信息、证明文件。",
          "Accommodation portal: check-in, maintenance, parcel rules。",
          "MFA/authenticator: 提前设置，避免到校后无法登录。"
        ],
        example: "I cannot access the learning platform. Could you advise me on the next step?"
      },
      {
        title: "2. Welcome Week 怎么用",
        points: [
          "优先参加学院/专业 introduction，而不是只参加社交活动。",
          "找 library, student support, academic skills, GP/health information。",
          "记录 tutor、programme admin、student support 的联系方式。",
          "把重要日期放进手机日历。"
        ],
        example: "Which session is compulsory for postgraduate students?"
      }
    ]
  },
  "prep-phone-bank": {
    deepDive: [
      {
        title: "1. 手机卡选择",
        points: [
          "Pay as you go: 灵活，适合刚到时过渡。",
          "Monthly rolling plan: 每月付费，通常比长期合同更灵活。",
          "Contract: 可能需要信用记录或银行账户，不一定适合刚落地。",
          "重点看 data, coverage, cancellation, international calls。"
        ],
        example: "Do you offer a monthly rolling SIM plan?"
      },
      {
        title: "2. 银行和地址证明",
        points: [
          "可能需要 passport, student status, address proof。",
          "学校有时可提供 bank letter 或 enrolment letter。",
          "先准备 accommodation confirmation 和 student portal 里的地址信息。",
          "如果暂时开不了银行，先保证有可用银行卡和应急支付方式。"
        ],
        example: "Could I request a bank letter from the university?"
      }
    ]
  },
  "prep-emergency": {
    deepDive: [
      {
        title: "1. 求助信息模板",
        points: [
          "Where: I am at... / My postcode is...。",
          "What happened: I lost... / I feel... / I cannot...。",
          "What you need: I need help finding... / I need medical advice。",
          "Contact: My phone number is... / My emergency contact is...。"
        ],
        example: "I need help. I am at Birmingham New Street Station. I have lost my wallet."
      },
      {
        title: "2. 紧急 vs 非紧急",
        points: [
          "999: immediate danger, serious medical emergency, crime in progress。",
          "111: urgent medical advice when it is not a 999 emergency。",
          "University security/accommodation: campus or residence issues。",
          "GP/pharmacy: routine or minor health concerns。"
        ],
        example: "This is not an emergency, but I need medical advice."
      }
    ]
  },
  "life-clothes": {
    deepDive: [
      {
        title: "1. 伯明翰穿衣原则",
        points: [
          "Layering: T-shirt/shirt + knit/fleece + waterproof jacket。",
          "Waterproof over heavy: 防水外套比一件特别厚的大衣更常用。",
          "Shoes matter: 校园和城市步行多，舒适防滑比好看重要。",
          "Presentation outfit: 准备一套稍正式的展示/面试衣服。"
        ],
        example: "I need a waterproof jacket for rainy days and comfortable shoes for campus."
      },
      {
        title: "2. 买衣服/退换货实际流程",
        points: [
          "先试尺码，不同品牌 UK size 差异明显。",
          "保留 receipt 和标签，退换货通常需要。",
          "线上买衣服看 return window 和 return method。",
          "问清楚 refund 是退回原支付方式还是 store credit。"
        ],
        example: "Could I exchange this for a smaller size? I have the receipt."
      }
    ]
  },
  "life-housing": {
    deepDive: [
      {
        title: "1. 入住当天检查清单",
        points: [
          "拍照记录：墙面、地毯、家具、窗户、浴室、厨房。",
          "确认 key/card, Wi-Fi, heating, laundry, parcel collection。",
          "查看 fire alarm instruction 和垃圾分类/投放位置。",
          "发现问题当天提交 maintenance request。"
        ],
        example: "I noticed this issue when I moved in. Could it be added to the inventory?"
      },
      {
        title: "2. 报修怎么写",
        points: [
          "Room and location: Block C, room 412, bathroom。",
          "Problem: The shower drain is blocked。",
          "Time: I noticed it yesterday evening。",
          "Impact: Water is not draining properly。",
          "Request: Could someone check it this week?"
        ],
        example: "The heater in my room is not working properly. I noticed it last night."
      },
      {
        title: "3. 与室友沟通规则",
        points: [
          "Kitchen: label food, clean after cooking, share bin duties。",
          "Noise: quiet hours, guests, calls late at night。",
          "Shared items: decide what is shared and what is personal。",
          "Use neutral language: Would it be okay if we...?"
        ],
        example: "Would it be okay if we agreed on a kitchen cleaning rota?"
      }
    ]
  },
  "life-nhs-gp": {
    deepDive: [
      {
        title: "1. GP 注册流程",
        points: [
          "查 accommodation postcode 属于哪个 GP catchment area。",
          "在线或现场填写 registration form。",
          "准备 passport/student information/address if requested。",
          "注册后保存 surgery 电话、地址和线上预约方式。"
        ],
        example: "I would like to register with the practice. My postcode is..."
      },
      {
        title: "2. 描述症状公式",
        points: [
          "Symptom: I have a cough / fever / stomach pain。",
          "Duration: for three days / since Monday。",
          "Severity: mild / moderate / severe。",
          "Impact: it affects my sleep / study / eating。",
          "Action: I have taken paracetamol / rested / drunk water。"
        ],
        example: "I have had a cough for three days, and it is affecting my sleep."
      },
      {
        title: "3. 药房能解决什么",
        points: [
          "Minor symptoms: cold, sore throat, mild rash, hay fever。",
          "Ask pharmacist for advice before buying medicine。",
          "Check dosage and whether it can be taken with other medicine。",
          "Serious symptoms should not be delayed at pharmacy level。"
        ],
        example: "Could I speak to the pharmacist about a sore throat?"
      }
    ]
  },
  "life-social": {
    deepDive: [
      {
        title: "1. Small talk 话题库",
        points: [
          "Course: How are you finding the module?",
          "City: Have you been to the city centre yet?",
          "Food: Have you found any good places to eat?",
          "Weekend: Do you have any plans for the weekend?",
          "Weather: It has been quite rainy this week, hasn't it?"
        ],
        example: "I am still getting used to the city, but I like the canal area."
      },
      {
        title: "2. 如何自然结束对话",
        points: [
          "It was nice talking to you。",
          "I should get going, but see you in class。",
          "Let's catch up later。",
          "Good luck with the reading。"
        ],
        example: "It was nice talking to you. I should get going, but see you in the seminar."
      }
    ]
  },
  "life-shopping-returns": {
    deepDive: [
      {
        title: "1. 退换货需要说清楚四件事",
        points: [
          "Item: what you bought。",
          "Time: when you bought it。",
          "Problem: wrong size, faulty, missing part, changed mind。",
          "Request: refund, exchange, repair or store credit。"
        ],
        example: "I bought this yesterday, but it does not fit. Could I exchange it?"
      },
      {
        title: "2. 常见客服词",
        points: [
          "Receipt: 小票。",
          "Refund: 退款。",
          "Exchange: 换货。",
          "Faulty: 有质量问题。",
          "Original packaging: 原包装。",
          "Return window: 可退货时间范围。"
        ],
        example: "Do I need the original packaging for a refund?"
      }
    ]
  },
  "life-council-tax-bills": {
    deepDive: [
      {
        title: "1. 正式信件四步读法",
        points: [
          "Sender: 谁发来的？Council, university, accommodation, bank?",
          "Topic: 关于账单、豁免、预约、警告还是确认？",
          "Action: 需要提交、付款、回复还是只是保存？",
          "Deadline: 有没有日期或 reference number？"
        ],
        example: "What action is required, and is there a deadline?"
      },
      {
        title: "2. 学生常见信件",
        points: [
          "Council tax exemption letter。",
          "Accommodation payment reminder。",
          "Utility bill or broadband letter。",
          "Bank verification letter。",
          "Parcel collection notice。"
        ],
        example: "Could you help me understand whether this letter requires action?"
      }
    ]
  },
  "life-time-routine": {
    deepDive: [
      {
        title: "1. 一周生活系统",
        points: [
          "Meal planning: 每周决定 3-4 个简单菜。",
          "Laundry: 固定洗衣时间，避免临时没衣服。",
          "Reading blocks: 把 reading 分成 45-60 分钟。",
          "Admin hour: 每周处理邮件、账单和预约。",
          "Recovery time: 留出不学习的休息时间。"
        ],
        example: "Sunday evening: grocery plan, laundry, check deadlines."
      },
      {
        title: "2. 英文 routine 表达",
        points: [
          "once/twice a week。",
          "every other day。",
          "on Monday evening。",
          "before the seminar。",
          "after grocery shopping。"
        ],
        example: "I review my lecture notes twice a week and do grocery shopping on Sunday."
      }
    ]
  },
  "study-lecture": {
    deepDive: [
      {
        title: "1. Lecture 前中后",
        points: [
          "Before: 看标题、slides、reading summary，标出 5 个关键词。",
          "During: 只抓 structure、examples、key claims，不追每个词。",
          "After: 24 小时内整理 notes，补 missing points。",
          "Question: 每节 lecture 留 1-2 个问题带去 seminar。"
        ],
        example: "Before lecture: topic / key terms / one question."
      },
      {
        title: "2. 听信号词",
        points: [
          "Structure: Today we will cover..., There are three points...",
          "Importance: The key issue is..., This matters because...",
          "Contrast: However, In contrast, On the other hand...",
          "Conclusion: In summary, Taken together..."
        ],
        example: "The key issue is not X itself, but how X affects Y."
      }
    ]
  },
  "study-seminar": {
    deepDive: [
      {
        title: "1. Seminar 准备三件套",
        points: [
          "One point: 这篇 reading 最重要的一点。",
          "One quote/page: 一个可引用页码。",
          "One question: 一个可以抛给同学的问题。"
        ],
        example: "On page 18, the author suggests that informal support matters."
      },
      {
        title: "2. 三种低压力发言",
        points: [
          "Agree: I agree with X because...",
          "Add: I would add that...",
          "Question: Could we also consider...?"
        ],
        example: "I agree with Maya's point, and I would add that the evidence is stronger in urban contexts."
      }
    ]
  },
  "study-exam": {
    deepDive: [
      {
        title: "1. 看懂题目动词",
        points: [
          "Define: 给定义，通常较短。",
          "Explain: 说明机制或原因。",
          "Compare: 同时写相似和不同。",
          "Evaluate: 判断强弱，不只是描述。",
          "Critically discuss: 展示观点、证据和局限。"
        ],
        example: "Evaluate means: describe + judge + justify."
      },
      {
        title: "2. 复习页模板",
        points: [
          "Definition: 关键概念一句话。",
          "Theory: 一个核心理论。",
          "Evidence: 一个研究或案例。",
          "Criticism: 一个局限。",
          "Link: 这个主题可回答哪些题。"
        ],
        example: "Topic: social capital -> definition / author / example / limitation."
      }
    ]
  },
  "study-reading": {
    deepDive: [
      {
        title: "1. 不要从第一页硬读",
        points: [
          "先读 abstract 和 conclusion。",
          "看 headings，判断文章结构。",
          "再读 introduction 里的 research question。",
          "最后回到和 seminar 问题相关的段落。"
        ],
        example: "Read for purpose: What do I need this article for?"
      },
      {
        title: "2. Reading note 模板",
        points: [
          "Research question。",
          "Main argument。",
          "Evidence/method。",
          "Limitation。",
          "How I can use this in essay/seminar。"
        ],
        example: "Use in essay: This source supports Paragraph 2 about institutional barriers."
      }
    ]
  },
  "study-email": {
    deepDive: [
      {
        title: "1. 学术邮件结构",
        points: [
          "Subject: 具体，不要只写 Help。",
          "Greeting: Dear Dr/Professor + surname。",
          "Context: I am in your module...。",
          "Request: 一个具体问题。",
          "Closing: Thank you / Best regards。"
        ],
        example: "Subject: Question about Essay 1 scope"
      },
      {
        title: "2. 避免过度道歉",
        points: [
          "不要写很长的 Sorry for bothering you。",
          "用 I have checked..., but I am still unsure... 显示你做过功课。",
          "一次邮件问 1-2 个核心问题即可。"
        ],
        example: "I have checked the module handbook, but I am still unsure whether two case studies would be appropriate."
      }
    ]
  },
  "study-groupwork": {
    deepDive: [
      {
        title: "1. 小组项目四要素",
        points: [
          "Owner: 谁负责。",
          "Deliverable: 交什么。",
          "Deadline: 什么时候。",
          "Quality check: 谁统一格式和修改。"
        ],
        example: "Lin: introduction draft by Friday 5 pm. Maya: data cleaning by Saturday noon."
      },
      {
        title: "2. 催进度句式",
        points: [
          "I just wanted to check in on...",
          "Would it be possible to share a first version by...?",
          "This would give us time to edit the whole document.",
          "Shall we update the shared document?"
        ],
        example: "I just wanted to check in on the draft. Would Friday afternoon still work?"
      }
    ]
  },
  "study-presentation": {
    deepDive: [
      {
        title: "1. 展示结构",
        points: [
          "Opening: topic and purpose。",
          "Roadmap: three points。",
          "Body: one slide, one message。",
          "Transition: guide the audience。",
          "Closing: key takeaway。"
        ],
        example: "Today I will discuss X. I will focus on three points: first..., second..., finally..."
      },
      {
        title: "2. 回答问题救场",
        points: [
          "That's a helpful question。",
          "Let me think for a moment。",
          "I do not have the exact figure, but the general pattern is...",
          "Could I come back to you after checking the source?"
        ],
        example: "That's a helpful question. I do not have the exact figure, but the article suggests..."
      }
    ]
  },
  "study-referencing": {
    deepDive: [
      {
        title: "1. 什么时候必须引用",
        points: [
          "使用别人的观点。",
          "使用数据、理论、模型。",
          "使用具体案例或研究发现。",
          "直接引用原句。",
          "改写别人的论述。"
        ],
        example: "Even if you paraphrase, you still need a citation."
      },
      {
        title: "2. 改写不是换词",
        points: [
          "先合上原文，用自己的逻辑写。",
          "保留核心意思，改变句子结构。",
          "加入你自己的分析。",
          "仍然标注来源。"
        ],
        example: "Original idea -> your sentence -> citation -> your analysis."
      }
    ]
  },
  "study-feedback": {
    deepDive: [
      {
        title: "1. Feedback 分类",
        points: [
          "Argument: 论点是否清楚。",
          "Structure: 段落顺序和连接。",
          "Evidence: 文献是否足够相关。",
          "Analysis: 是否解释了 why/how。",
          "Referencing: 引用格式和完整度。",
          "Language: 语法、清晰度和学术语气。"
        ],
        example: "Feedback: too descriptive -> action: add analysis after each piece of evidence."
      },
      {
        title: "2. 下一步行动表",
        points: [
          "选 2 个最高频问题，不要一次改十件事。",
          "把 feedback 改写成 checklist。",
          "下次写作前先看 checklist。",
          "如果不懂，带具体段落去 office hour。"
        ],
        example: "Next essay checklist: 1. clearer topic sentences 2. explain evidence more."
      }
    ]
  },
  "travel-holidays": {
    deepDive: [
      {
        title: "1. 假期类型",
        points: [
          "Weekend: 1-2 天短途，重点是低压力。",
          "Reading week: 补作业 + 1 个短途。",
          "Christmas/Easter: 可安排长途，但要提前看交通和住宿。",
          "Post-deadline break: 先恢复，再旅行。"
        ],
        example: "A good holiday plan includes rest, study catch-up and one realistic trip."
      },
      {
        title: "2. 伯明翰出发短途",
        points: [
          "Stratford-upon-Avon: 文化和小镇。",
          "Oxford: 学院建筑和博物馆。",
          "London: 展览、购物、朋友聚会。",
          "Manchester: 城市和音乐/足球文化。",
          "Bath: 罗马浴场和 Georgian architecture。"
        ],
        example: "Check train time, return ticket, museum booking and last train back."
      }
    ]
  },
  "travel-visitors": {
    deepDive: [
      {
        title: "1. 带家人朋友的行程原则",
        points: [
          "不要安排太满，留出时差和休息。",
          "一天最多 2-3 个主要地点。",
          "提前预订热门餐厅或门票。",
          "准备英文介绍，但不用像导游词一样复杂。"
        ],
        example: "We can start with the canal area, then visit the city centre and have dinner nearby."
      },
      {
        title: "2. 城市介绍模板",
        points: [
          "Location: Birmingham is in the West Midlands。",
          "Transport: It is well connected by train。",
          "Character: canals, red-brick buildings, shopping, diverse food。",
          "Personal link: This is where I study/live。"
        ],
        example: "Birmingham is well connected by train, and the canal area is one of my favourite places to walk."
      }
    ]
  },
  "travel-budget": {
    deepDive: [
      {
        title: "1. 旅行预算公式",
        points: [
          "Transport: train/coach/local transport。",
          "Accommodation: hotel/hostel/Airbnb if appropriate。",
          "Food: breakfast, lunch, dinner, coffee/snacks。",
          "Activities: museum, theatre, tour, booking fee。",
          "Buffer: emergency taxi or changed ticket。"
        ],
        example: "Trip budget = transport + stay + food + activities + emergency buffer."
      },
      {
        title: "2. 订票前检查",
        points: [
          "Is the ticket refundable?",
          "Can I change the time?",
          "Where is the accommodation?",
          "What is the check-in time?",
          "What is the last train back?"
        ],
        example: "Never book only the outbound journey without checking the return."
      }
    ]
  },
  "travel-safety": {
    deepDive: [
      {
        title: "1. 独自旅行安全清单",
        points: [
          "Share itinerary with a friend。",
          "Keep phone charged and carry power bank。",
          "Save offline map and accommodation address。",
          "Avoid very late return if unfamiliar with the city。",
          "Keep emergency cash/card separate。"
        ],
        example: "I will share my train times and accommodation address with my flatmate."
      },
      {
        title: "2. 迷路/延误时怎么处理",
        points: [
          "Go into a station, shop or official information desk。",
          "Use simple sentences: I am lost. I need to get to...。",
          "Check live train updates before changing plans。",
          "If unsafe, call a trusted person or official service。"
        ],
        example: "I am lost. Could you help me find the nearest train station?"
      }
    ]
  }
};

Object.entries(contentUpgrades).forEach(([id, upgrade]) => {
  const module = moduleById(id);
  if (module) Object.assign(module, upgrade);
});

const scenarios = [
  {
    id: "airport-border",
    category: "prepare",
    title: "入境问答",
    meta: "A2-B1 · slow confidence",
    context: "目标不是说得漂亮，而是把身份、学校、课程、住宿讲清楚。",
    dialogue: [
      ["Officer", "What is the purpose of your visit?", "你来英国的目的是什么？"],
      ["Student", "I am here to study a master's degree at the University of Birmingham.", "我来伯明翰大学读硕士。"],
      ["Officer", "Where will you be staying?", "你会住在哪里？"],
      ["Student", "I will stay in student accommodation. The address is in my confirmation letter.", "我会住学生宿舍，地址在确认信里。"],
      ["Officer", "Have you checked your eVisa?", "你检查过 eVisa 吗？"],
      ["Student", "Yes, I checked my UKVI account and passport details before travel.", "是的，我出发前检查了 UKVI 账号和护照信息。"]
    ],
    quiz: {
      prompt: "如果没听清问题，最合适说什么？",
      options: ["Could you repeat that more slowly, please?", "I do not want to answer.", "Why are you asking me?"],
      answer: 0,
      explain: "对。礼貌、清楚，而且适合真实场景。"
    }
  },
  {
    id: "supermarket",
    category: "life",
    title: "超市购物",
    meta: "A2-B1 · food and prices",
    context: "练习找东西、问价格、看小票和表达饮食限制。",
    dialogue: [
      ["Student", "Excuse me, where can I find rice?", "请问米在哪里？"],
      ["Staff", "It is in aisle seven, near the pasta.", "在 7 号通道，意面附近。"],
      ["Student", "Thank you. Does this contain nuts?", "谢谢。这个含坚果吗？"],
      ["Staff", "Let me check the label. No, it does not.", "我看一下标签。不含。"],
      ["Cashier", "Do you need a bag?", "需要袋子吗？"],
      ["Student", "Yes, please. Could I get a receipt as well?", "需要，谢谢。也可以给我小票吗？"]
    ],
    quiz: {
      prompt: "aisle 是什么意思？",
      options: ["超市通道", "收据", "折扣"],
      answer: 0,
      explain: "对。问路时很常见。"
    }
  },
  {
    id: "maintenance",
    category: "life",
    title: "宿舍报修",
    meta: "B1 · accommodation",
    context: "把问题说具体：什么坏了、在哪里、什么时候发现、希望怎么处理。",
    dialogue: [
      ["Student", "Hi, I would like to report a maintenance issue.", "你好，我想报修。"],
      ["Reception", "Sure. What seems to be the problem?", "好的。是什么问题？"],
      ["Student", "The heater in my room is not working properly.", "我房间的暖气不太正常。"],
      ["Reception", "What is your room number?", "你的房号是多少？"],
      ["Student", "It is Block C, room 412. I noticed it last night.", "C 栋 412。我昨晚发现的。"],
      ["Reception", "We will send someone to check it today.", "我们今天会安排人检查。"]
    ],
    quiz: {
      prompt: "maintenance issue 指什么？",
      options: ["维修问题", "课程问题", "签证问题"],
      answer: 0,
      explain: "对。住宿场景必备表达。"
    }
  },
  {
    id: "seminar",
    category: "study",
    title: "Seminar 发言",
    meta: "B1-B2 · academic speaking",
    context: "用短句参与讨论：提出一点、引用阅读、礼貌不同意。",
    dialogue: [
      ["Tutor", "What did you make of this week's reading?", "你怎么看这周阅读？"],
      ["Student", "One point I found interesting was the role of social networks.", "我觉得有趣的一点是社交网络的作用。"],
      ["Classmate", "I thought the author focused more on institutions.", "我觉得作者更关注制度。"],
      ["Student", "I see your point, although I read it slightly differently.", "我理解你的观点，不过我的理解稍有不同。"],
      ["Tutor", "Could you say a bit more?", "你能再展开一点吗？"],
      ["Student", "On page 18, the author seems to suggest that informal support is also important.", "第 18 页作者似乎在说非正式支持也很重要。"]
    ],
    quiz: {
      prompt: "礼貌不同意用哪句更好？",
      options: ["I see your point, although...", "You are wrong.", "That makes no sense."],
      answer: 0,
      explain: "对。英国课堂讨论很适合这种缓和表达。"
    }
  },
  {
    id: "essay-office-hour",
    category: "study",
    title: "Office hour 问论文",
    meta: "B1-B2 · tutor meeting",
    context: "练习问 scope、reading、case study 和 feedback。",
    dialogue: [
      ["Student", "Thank you for meeting me. I wanted to clarify the essay scope.", "谢谢您见我。我想确认论文范围。"],
      ["Tutor", "Of course. What are you unsure about?", "当然。你不确定什么？"],
      ["Student", "Would it be appropriate to include two case studies?", "加入两个案例研究合适吗？"],
      ["Tutor", "Yes, if you explain why they are comparable.", "可以，只要解释它们为什么可比较。"],
      ["Student", "That helps. Should I focus more on depth than breadth?", "这很有帮助。我应该更重视深度而不是广度吗？"],
      ["Tutor", "Exactly. A focused argument is better than a broad list.", "对。聚焦的论证比宽泛罗列更好。"]
    ],
    quiz: {
      prompt: "depth than breadth 的意思是？",
      options: ["重深度，不求面面俱到", "越长越好", "不要引用文献"],
      answer: 0,
      explain: "对。硕士写作很关键。"
    }
  },
  {
    id: "weekend-trip",
    category: "travel",
    title: "周末火车旅行",
    meta: "B1 · travel",
    context: "买票、确认座位、问返程时间和处理延误。",
    dialogue: [
      ["Student", "Hi, I would like a return ticket to Oxford, please.", "你好，我想买去 Oxford 的往返票。"],
      ["Staff", "Sure. Are you travelling today?", "好的。你今天出发吗？"],
      ["Student", "Yes. What time is the last train back to Birmingham?", "是的。回伯明翰最后一班车几点？"],
      ["Staff", "The last direct train is at 9:12 pm.", "最后一班直达车是晚上 9:12。"],
      ["Student", "Is this seat reserved?", "这个座位有人预订吗？"],
      ["Staff", "No, you can sit there.", "没有，你可以坐。"]
    ],
    quiz: {
      prompt: "return ticket 是什么？",
      options: ["往返票", "退票", "站台"],
      answer: 0,
      explain: "对。旅行高频词。"
    }
  }
];

scenarios.push(
  {
    id: "gp-phone-call",
    category: "life",
    title: "GP 电话预约",
    meta: "B1 · health admin",
    context: "练习电话里说清楚身份、症状、持续时间和想预约的类型。",
    dialogue: [
      ["Reception", "Good morning, Greenfield Surgery. How can I help?", "早上好，Greenfield 诊所。有什么可以帮您？"],
      ["Student", "Good morning. I am registered with the practice and I would like to book a routine appointment.", "早上好。我在这家诊所注册了，想预约一个非紧急门诊。"],
      ["Reception", "Can I take your full name and date of birth?", "可以告诉我你的全名和出生日期吗？"],
      ["Student", "Yes. My name is Lin Chen, and my date of birth is the 12th of May, 2002.", "可以。我叫 Lin Chen，出生日期是 2002 年 5 月 12 日。"],
      ["Reception", "What is the appointment about?", "预约原因是什么？"],
      ["Student", "I have had a cough for three days, and it is affecting my sleep.", "我咳嗽三天了，影响睡眠。"],
      ["Reception", "Are you experiencing chest pain or difficulty breathing?", "你有胸痛或呼吸困难吗？"],
      ["Student", "No, I am not. I would just like some advice from a GP.", "没有。我只是想听听 GP 的建议。"]
    ],
    quiz: {
      prompt: "电话里描述症状最需要包含什么？",
      options: ["症状、持续时间、影响", "护照号码", "论文题目"],
      answer: 0,
      explain: "对。health call 里这三点最实用。"
    }
  },
  {
    id: "group-check-in",
    category: "study",
    title: "小组作业催进度",
    meta: "B2 · polite but clear",
    context: "练习既不强硬冒犯，也不含糊拖延的组会表达。",
    dialogue: [
      ["Student", "Hi everyone, can we quickly check where we are with the draft?", "大家好，我们可以快速确认一下草稿进度吗？"],
      ["Teammate", "I have started my part, but it is not finished yet.", "我开始写我的部分了，但还没完成。"],
      ["Student", "Thanks for letting us know. When do you think you can share a first version?", "谢谢告诉我们。你预计什么时候能分享第一版？"],
      ["Teammate", "Maybe Sunday evening.", "可能周日晚上。"],
      ["Student", "Would Saturday afternoon be possible? That would give us time to edit the whole document.", "周六下午可以吗？这样我们有时间统一修改整篇文档。"],
      ["Teammate", "Yes, I can try to do that.", "可以，我尽量。"],
      ["Student", "Great. I will write this in the shared document so we all have the same plan.", "太好了。我会写到共享文档里，这样大家计划一致。"]
    ],
    quiz: {
      prompt: "哪句话既礼貌又明确地推动 deadline？",
      options: ["Would Saturday afternoon be possible?", "You must finish it now.", "Never mind, no deadline."],
      answer: 0,
      explain: "对。它给出具体时间，也留有礼貌空间。"
    }
  },
  {
    id: "essay-feedback-meeting",
    category: "study",
    title: "论文反馈面谈",
    meta: "B2 · feedback to action",
    context: "练习把 vague feedback 变成下一篇作业的具体改进动作。",
    dialogue: [
      ["Student", "I read the feedback, and I understand that my essay was too descriptive.", "我看了反馈，理解我的论文描述太多。"],
      ["Tutor", "Yes, you explained the topic, but you did not analyse the implications enough.", "是的，你解释了主题，但对影响分析不够。"],
      ["Student", "Could you give me an example of what stronger analysis would look like?", "可以举例说明更强的分析是什么样吗？"],
      ["Tutor", "Sure. After presenting evidence, ask what it changes about your argument.", "当然。展示证据后，要问它如何改变你的论点。"],
      ["Student", "So I should connect the evidence back to my main argument more explicitly?", "所以我应该更明确地把证据连回主论点？"],
      ["Tutor", "Exactly. That would make the paragraph more analytical.", "正是。这样段落会更有分析性。"]
    ],
    quiz: {
      prompt: "too descriptive 通常意味着什么？",
      options: ["描述多，分析少", "引用太少但结构完美", "语法完全错误"],
      answer: 0,
      explain: "对。硕士反馈中非常常见。"
    }
  },
  {
    id: "return-jacket",
    category: "life",
    title: "退换防水外套",
    meta: "B1 · shopping",
    context: "练习退换货时说明购买时间、原因、诉求和收据。",
    dialogue: [
      ["Student", "Hi, I bought this jacket yesterday, but the size is too large.", "你好，我昨天买了这件外套，但尺码太大。"],
      ["Staff", "Do you have the receipt with you?", "你带小票了吗？"],
      ["Student", "Yes, here it is. Could I exchange it for a smaller size?", "带了，在这里。我可以换小一码吗？"],
      ["Staff", "Let me check the stock. We have a small in the same colour.", "我查一下库存。同色有小码。"],
      ["Student", "Great. Can I try it on before exchanging it?", "太好了。换之前我可以试穿吗？"],
      ["Staff", "Of course. The fitting rooms are over there.", "当然。试衣间在那边。"]
    ],
    quiz: {
      prompt: "exchange it for a smaller size 是什么意思？",
      options: ["换小一码", "退款到银行卡", "买两件"],
      answer: 0,
      explain: "对。买衣服很常用。"
    }
  },
  {
    id: "hotel-checkin",
    category: "travel",
    title: "旅行住宿入住",
    meta: "B1 · travel admin",
    context: "练习酒店/青旅入住、押金、早餐和退房时间。",
    dialogue: [
      ["Reception", "Hi, welcome. Do you have a booking?", "你好，欢迎。你有预订吗？"],
      ["Student", "Yes, I have a booking under the name Lin Chen.", "有，预订姓名是 Lin Chen。"],
      ["Reception", "Could I see your ID, please?", "可以看一下证件吗？"],
      ["Student", "Sure. Also, could you confirm the check-out time?", "当然。也可以确认一下退房时间吗？"],
      ["Reception", "Check-out is at 11 am. Breakfast is included from 7 to 10.", "退房时间是上午 11 点。早餐 7 点到 10 点，包含在内。"],
      ["Student", "Thank you. Is there a deposit for the room key?", "谢谢。房卡需要押金吗？"],
      ["Reception", "No deposit is needed.", "不需要押金。"]
    ],
    quiz: {
      prompt: "under the name Lin Chen 是什么意思？",
      options: ["预订姓名是 Lin Chen", "Lin Chen 在楼下", "Lin Chen 要改名"],
      answer: 0,
      explain: "对。入住、订餐、预约都会用。"
    }
  }
);

const trainingPlan = [
  {
    title: "Week 1 · Landing English",
    goal: "把入境、住宿、问慢一点、确认信息这些最低生存表达练到自动化。",
    days: [
      ["Day 1", "听 3 遍入境问答；跟读目的、学校、住宿地址三句。"],
      ["Day 2", "写并背一版 30 秒 arrival self-introduction。"],
      ["Day 3", "练 Could you repeat that more slowly? 的 5 种场景。"],
      ["Day 4", "完成住宿 check-in 对话，录音自查语速。"],
      ["Day 5", "整理 emergency card，并大声读地址和 postcode。"],
      ["Weekend", "复盘：不用看稿说出自己是谁、住哪里、来英国做什么。"]
    ]
  },
  {
    title: "Week 2 · Practical Life Tools",
    goal: "从“会问”升级到“会操作”：超市、火车 App、GP、报修和退换货。",
    days: [
      ["Day 1", "用英文做 first-week grocery list，分 Tesco/Sainsbury's/Aldi/中超。"],
      ["Day 2", "模拟线上 grocery：delivery slot、Click+Collect、substitutions。"],
      ["Day 3", "模拟 National Rail/WMR 买票流程，写下 ticket type 和 refund rules。"],
      ["Day 4", "练 GP 电话预约：症状、持续时间、影响、预约请求。"],
      ["Day 5", "写一条 maintenance request，包含 room/problem/time/impact。"],
      ["Weekend", "做一次生活英语复盘：10 个工具词 + 10 个完整句。"]
    ]
  },
  {
    title: "Week 3 · Lecture and Seminar",
    goal: "听 lecture 抓结构，seminar 练短发言，不追求长但要稳定参与。",
    days: [
      ["Day 1", "学习 lecture signal words，做 key idea/example/question 三栏笔记。"],
      ["Day 2", "选一篇英文文章，写 5 行 reading note。"],
      ["Day 3", "准备 seminar 三件套：one point, one page, one question。"],
      ["Day 4", "练 3 种 seminar 发言：agree/add/question。"],
      ["Day 5", "练礼貌不同意：I see your point, although..."],
      ["Weekend", "录一段 60 秒 seminar response，听回放改语速。"]
    ]
  },
  {
    title: "Week 4 · Essay Foundation",
    goal: "建立论文骨架：读题、thesis、paragraph plan、topic sentence。",
    days: [
      ["Day 1", "拆 3 个 essay question：command word + keywords + scope。"],
      ["Day 2", "写 5 个 thesis statement，练 This essay argues that..."],
      ["Day 3", "学 PEEL/TEEL，写 4 个 topic sentences。"],
      ["Day 4", "练连接词按功能分类：add/contrast/cause/example/conclude。"],
      ["Day 5", "改写口语词：good/bad/a lot of/shows/talks about。"],
      ["Weekend", "写一份完整 essay plan，不写全文，只写结构。"]
    ]
  },
  {
    title: "Week 5 · Academic Writing and Feedback",
    goal: "把 evidence 变成 analysis，并学会看懂反馈、写邮件和避免无意抄袭。",
    days: [
      ["Day 1", "把 3 条 evidence 后面都加 This matters because..."],
      ["Day 2", "练 hedging：may, suggests, appears to, is likely to。"],
      ["Day 3", "写一封 tutor email，询问 essay scope。"],
      ["Day 4", "做 referencing checklist，区分 quote/paraphrase/own analysis。"],
      ["Day 5", "把 too descriptive feedback 改成 3 个行动项。"],
      ["Weekend", "写 150 词 analytical paragraph，并用 checklist 自查。"]
    ]
  },
  {
    title: "Week 6 · Confidence in Real Situations",
    goal: "把生活、学习、旅行整合成真实任务，形成长期可持续习惯。",
    days: [
      ["Day 1", "计划一次周末旅行：route, ticket, budget, return time。"],
      ["Day 2", "练 hotel check-in 和 reservation 对话。"],
      ["Day 3", "写一条行程分享消息给朋友，包含安全信息。"],
      ["Day 4", "做一次 group project meeting summary。"],
      ["Day 5", "做 10 分钟 presentation opening + Q&A 救场句。"],
      ["Weekend", "总复盘：选 3 个最常用场景，各录一遍 60 秒英文。"]
    ]
  }
];

const storageKey = "brumBridgeV2Progress";
let state = {
  view: "prepare",
  moduleId: chapters.prepare.modules[0].id,
  sceneId: scenarios[0].id,
  line: 0,
  progress: loadProgress()
};

const els = {
  tabs: document.querySelectorAll(".tab"),
  chapterView: document.getElementById("chapterView"),
  practiceView: document.getElementById("practiceView"),
  sourcesView: document.getElementById("sourcesView"),
  chapterKicker: document.getElementById("chapterKicker"),
  chapterTitle: document.getElementById("chapterTitle"),
  moduleList: document.getElementById("moduleList"),
  moduleMeta: document.getElementById("moduleMeta"),
  moduleTitle: document.getElementById("moduleTitle"),
  moduleSummary: document.getElementById("moduleSummary"),
  moduleZh: document.getElementById("moduleZh"),
  moduleEasy: document.getElementById("moduleEasy"),
  factList: document.getElementById("factList"),
  taskTitle: document.getElementById("taskTitle"),
  taskText: document.getElementById("taskText"),
  taskDraft: document.getElementById("taskDraft"),
  taskWords: document.getElementById("taskWords"),
  saveTask: document.getElementById("saveTask"),
  markModule: document.getElementById("markModule"),
  playEasy: document.getElementById("playEasy"),
  playPhraseSet: document.getElementById("playPhraseSet"),
  phraseSet: document.getElementById("phraseSet"),
  deepDiveSection: document.getElementById("deepDiveSection"),
  deepDiveList: document.getElementById("deepDiveList"),
  sceneFilter: document.getElementById("sceneFilter"),
  sceneList: document.getElementById("sceneList"),
  weekSelect: document.getElementById("weekSelect"),
  weekPlan: document.getElementById("weekPlan"),
  sceneMeta: document.getElementById("sceneMeta"),
  sceneTitle: document.getElementById("sceneTitle"),
  sceneContext: document.getElementById("sceneContext"),
  dialogueBox: document.getElementById("dialogueBox"),
  playDialogue: document.getElementById("playDialogue"),
  playLine: document.getElementById("playLine"),
  stopAudio: document.getElementById("stopAudio"),
  speechRate: document.getElementById("speechRate"),
  markScene: document.getElementById("markScene"),
  shadowLine: document.getElementById("shadowLine"),
  quizPrompt: document.getElementById("quizPrompt"),
  quizOptions: document.getElementById("quizOptions"),
  quizResult: document.getElementById("quizResult"),
  sourceList: document.getElementById("sourceList"),
  todayFocus: document.getElementById("todayFocus"),
  progressCount: document.getElementById("progressCount")
  ,
  stepLabel: document.getElementById("stepLabel"),
  stepName: document.getElementById("stepName"),
  meterFill: document.getElementById("meterFill"),
  prevItem: document.getElementById("prevItem"),
  listenItem: document.getElementById("listenItem"),
  nextItem: document.getElementById("nextItem")
};

function loadProgress() {
  const fallback = { modules: [], scenes: [], drafts: {} };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
  } catch {
    return fallback;
  }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(state.progress));
  renderProgress();
}

function allModules() {
  return Object.values(chapters).flatMap((chapter) => chapter.modules);
}

function activeChapterKey() {
  if (chapters[state.view]) return state.view;
  return "prepare";
}

function getModule() {
  return allModules().find((module) => module.id === state.moduleId) || chapters.prepare.modules[0];
}

function getScene() {
  return scenarios.find((scene) => scene.id === state.sceneId) || scenarios[0];
}

function currentItems() {
  if (chapters[state.view]) return chapters[state.view].modules;
  if (state.view === "practice") {
    const filter = els.sceneFilter.value;
    return scenarios.filter((scene) => filter === "all" || scene.category === filter);
  }
  return sources;
}

function currentIndex() {
  const items = currentItems();
  const id = state.view === "practice" ? state.sceneId : state.moduleId;
  return Math.max(0, items.findIndex((item) => item.id === id));
}

function speak(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器不支持朗读。可以用 Chrome 或 Edge 打开。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find((item) => /en-GB|United Kingdom|British/i.test(`${item.lang} ${item.name}`))
    || voices.find((item) => /^en/i.test(item.lang));
  utterance.voice = voice || null;
  utterance.lang = voice?.lang || "en-GB";
  utterance.rate = Number(els.speechRate?.value || 0.86);
  utterance.onend = onEnd || null;
  window.speechSynthesis.speak(utterance);
}

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}

function renderProgress() {
  els.progressCount.textContent = state.progress.modules.length + state.progress.scenes.length;
}

function renderMeter() {
  const items = currentItems();
  const index = currentIndex();
  const total = Math.max(items.length, 1);
  const active = items[index];
  els.stepLabel.textContent = `${Math.min(index + 1, total)} / ${total}`;
  els.stepName.textContent = active?.title || "资料来源";
  els.meterFill.style.width = `${((index + 1) / total) * 100}%`;
}

function renderShell() {
  els.chapterView.classList.toggle("is-active", chapters[state.view] || false);
  els.practiceView.classList.toggle("is-active", state.view === "practice");
  els.sourcesView.classList.toggle("is-active", state.view === "sources");
  els.tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === state.view));
  renderMeter();
}

function renderModuleList() {
  const chapter = chapters[activeChapterKey()];
  els.chapterKicker.textContent = chapter.kicker;
  els.chapterTitle.textContent = chapter.title;
  els.moduleList.innerHTML = chapter.modules.map((module) => {
    const active = module.id === state.moduleId ? " is-active" : "";
    const done = state.progress.modules.includes(module.id) ? " done" : "";
    return `<button class="scene-card${active}${done}" data-module="${module.id}" type="button">
      <strong>${module.title}</strong>
      <span>${module.meta}</span>
    </button>`;
  }).join("");
}

function renderModule() {
  const module = getModule();
  els.todayFocus.textContent = module.title;
  els.moduleMeta.textContent = module.meta;
  els.moduleTitle.textContent = module.title;
  els.moduleSummary.textContent = module.summary;
  els.moduleZh.textContent = module.zh;
  els.moduleEasy.textContent = module.easy;
  els.taskTitle.textContent = module.taskTitle;
  els.taskText.textContent = module.task;
  els.taskDraft.value = state.progress.drafts[module.id] || "";
  els.taskWords.textContent = `${countWords(els.taskDraft.value)} words`;
  els.markModule.textContent = state.progress.modules.includes(module.id) ? "已完成" : "完成小任务";
  renderMeter();

  els.factList.innerHTML = module.facts.map((fact, index) => `
    <article class="fact-card">
      <span>${index + 1}</span>
      <p>${fact}</p>
    </article>
  `).join("");

  const deepDive = module.deepDive || [];
  els.deepDiveSection.hidden = deepDive.length === 0;
  els.deepDiveList.innerHTML = deepDive.map((item) => `
    <article class="deep-card">
      <h4>${item.title}</h4>
      ${item.points ? `<ul>${item.points.map((point) => `<li>${point}</li>`).join("")}</ul>` : ""}
      ${item.example ? `<code>${item.example}</code>` : ""}
    </article>
  `).join("");

  els.phraseSet.innerHTML = module.phrases.map(([en, zh]) => `
    <button class="mini-phrase phrase-button" data-say="${en}" type="button">
      <strong>${en}</strong>
      <span>${zh}</span>
    </button>
  `).join("");

  renderModuleList();
}

function renderSceneList() {
  const filter = els.sceneFilter.value;
  const items = scenarios.filter((scene) => filter === "all" || scene.category === filter);
  els.sceneList.innerHTML = items.map((scene) => {
    const active = scene.id === state.sceneId ? " is-active" : "";
    const done = state.progress.scenes.includes(scene.id) ? " done" : "";
    return `<button class="scene-card${active}${done}" data-scene="${scene.id}" type="button">
      <strong>${scene.title}</strong>
      <span>${scene.meta}</span>
    </button>`;
  }).join("");
}

function renderTrainingPlan() {
  const weekIndex = Number(els.weekSelect.value || 0);
  const week = trainingPlan[weekIndex] || trainingPlan[0];
  els.weekPlan.innerHTML = `
    <div class="week-head">
      <strong>${week.title}</strong>
      <span>${week.goal}</span>
    </div>
    <div class="day-grid">
      ${week.days.map(([day, task]) => `
        <article class="day-card">
          <strong>${day}</strong>
          <span>${task}</span>
        </article>
      `).join("")}
    </div>
  `;
}

function renderDialogue() {
  const scene = getScene();
  els.dialogueBox.innerHTML = scene.dialogue.map((line, index) => `
    <button class="line ${index === state.line ? "is-active" : ""}" data-line="${index}" type="button">
      <span class="speaker">${line[0]}</span>
      <span><p>${line[1]}</p><small>${line[2]}</small></span>
    </button>
  `).join("");
  els.shadowLine.textContent = scene.dialogue[state.line][1];
}

function renderScene() {
  const scene = getScene();
  els.todayFocus.textContent = scene.title;
  els.sceneMeta.textContent = scene.meta;
  els.sceneTitle.textContent = scene.title;
  els.sceneContext.textContent = scene.context;
  els.markScene.textContent = state.progress.scenes.includes(scene.id) ? "已完成" : "完成场景";
  state.line = Math.min(state.line, scene.dialogue.length - 1);
  renderDialogue();
  els.quizPrompt.textContent = scene.quiz.prompt;
  els.quizResult.textContent = "";
  els.quizOptions.innerHTML = scene.quiz.options.map((option, index) => `
    <button data-answer="${index}" type="button">${option}</button>
  `).join("");
  renderSceneList();
  renderMeter();
}

function playDialogueFrom(index = 0) {
  const scene = getScene();
  if (index >= scene.dialogue.length) return;
  state.line = index;
  renderDialogue();
  speak(scene.dialogue[index][1], () => playDialogueFrom(index + 1));
}

function renderSources() {
  els.sourceList.innerHTML = sources.map((source) => `
    <article class="source-card">
      <h3>${source.title}</h3>
      <p>${source.note}</p>
      <a href="${source.url}" target="_blank" rel="noreferrer">${source.url}</a>
    </article>
  `).join("");
}

function setView(view) {
  state.view = view;
  if (chapters[view]) {
    state.moduleId = chapters[view].modules[0].id;
    renderModule();
  }
  renderShell();
  if (view === "practice") {
    renderTrainingPlan();
    renderScene();
  }
  if (view === "sources") {
    renderSources();
    renderMeter();
  }
}

function moveItem(direction) {
  const items = currentItems();
  if (!items.length || state.view === "sources") return;
  const index = currentIndex();
  const nextIndex = Math.min(Math.max(index + direction, 0), items.length - 1);
  if (state.view === "practice") {
    state.sceneId = items[nextIndex].id;
    state.line = 0;
    renderScene();
  } else {
    state.moduleId = items[nextIndex].id;
    renderModule();
  }
}

function listenCurrent() {
  if (state.view === "practice") {
    const scene = getScene();
    speak(scene.dialogue[state.line][1]);
    return;
  }
  if (chapters[state.view]) {
    const module = getModule();
    speak(`${module.easy}. ${module.phrases.map(([phrase]) => phrase).join(". ")}`);
  }
}

function initEvents() {
  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => setView(tab.dataset.view));
  });

  els.moduleList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-module]");
    if (!button) return;
    state.moduleId = button.dataset.module;
    renderModule();
  });

  els.playEasy.addEventListener("click", () => speak(getModule().easy));

  els.phraseSet.addEventListener("click", (event) => {
    const button = event.target.closest("[data-say]");
    if (!button) return;
    speak(button.dataset.say);
  });

  els.playPhraseSet.addEventListener("click", () => {
    const module = getModule();
    speak(module.phrases.map(([en]) => en).join(". "));
  });

  els.factList.addEventListener("click", (event) => {
    const card = event.target.closest(".fact-card");
    if (!card) return;
    card.classList.toggle("expanded");
  });

  els.taskDraft.addEventListener("input", () => {
    els.taskWords.textContent = `${countWords(els.taskDraft.value)} words`;
  });

  els.saveTask.addEventListener("click", () => {
    const module = getModule();
    state.progress.drafts[module.id] = els.taskDraft.value.trim();
    saveProgress();
    els.saveTask.textContent = "已保存";
    setTimeout(() => {
      els.saveTask.textContent = "保存草稿";
    }, 900);
  });

  els.markModule.addEventListener("click", () => {
    if (!state.progress.modules.includes(state.moduleId)) {
      state.progress.modules.push(state.moduleId);
      saveProgress();
      renderModule();
    }
  });

  els.sceneFilter.addEventListener("change", renderSceneList);
  els.weekSelect.addEventListener("change", renderTrainingPlan);

  els.sceneList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-scene]");
    if (!button) return;
    window.speechSynthesis?.cancel();
    state.sceneId = button.dataset.scene;
    state.line = 0;
    renderScene();
  });

  els.dialogueBox.addEventListener("click", (event) => {
    const button = event.target.closest("[data-line]");
    if (!button) return;
    state.line = Number(button.dataset.line);
    renderDialogue();
    speak(getScene().dialogue[state.line][1]);
  });

  els.playDialogue.addEventListener("click", () => playDialogueFrom(0));
  els.playLine.addEventListener("click", () => speak(getScene().dialogue[state.line][1]));
  els.stopAudio.addEventListener("click", () => window.speechSynthesis?.cancel());

  els.markScene.addEventListener("click", () => {
    if (!state.progress.scenes.includes(state.sceneId)) {
      state.progress.scenes.push(state.sceneId);
      saveProgress();
      renderScene();
    }
  });

  els.prevItem.addEventListener("click", () => moveItem(-1));
  els.nextItem.addEventListener("click", () => moveItem(1));
  els.listenItem.addEventListener("click", listenCurrent);

  els.quizOptions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-answer]");
    if (!button) return;
    const selected = Number(button.dataset.answer);
    const quiz = getScene().quiz;
    [...els.quizOptions.children].forEach((item) => {
      item.classList.remove("correct", "wrong");
      if (Number(item.dataset.answer) === quiz.answer) item.classList.add("correct");
    });
    if (selected !== quiz.answer) button.classList.add("wrong");
    els.quizResult.textContent = selected === quiz.answer ? quiz.explain : "看高亮的正确答案，再读一遍对话。";
  });
}

function init() {
  initEvents();
  renderShell();
  renderModule();
  renderTrainingPlan();
  renderSceneList();
  renderSources();
  renderProgress();
}

init();
