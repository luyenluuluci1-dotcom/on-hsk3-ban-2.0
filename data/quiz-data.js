window.HSK3_DATA = {
  meta: {
    title: "HSK 3 综合复习（2.0版）",
    subtitle: "90分钟精讲精练 · 分模块边做边讲 · 36道核心题 + 复习总结"
  },

  part1Images: [
    { id: "A", src: "./assets/images/pic-a.jpg", alt: "图片 A" },
    { id: "B", src: "./assets/images/pic-b.jpg", alt: "图片 B" },
    { id: "C", src: "./assets/images/pic-c.jpg", alt: "图片 C" },
    { id: "D", src: "./assets/images/pic-d.jpg", alt: "图片 D" },
    { id: "E", src: "./assets/images/pic-e.jpg", alt: "图片 E" }
  ],

  sections: [
    {
      id: "listening-p1",
      tabLabel: "听力 I · 看图",
      badge: "听力第一部分 · 3题",
      title: "听力第一部分：听对话，选择对应的图片（A–E）",
      description: "请听录音，从上方固定的五张图片中选出与对话内容一致的一项。可逐题查看解析，也可整部分核对答案。"
    },
    {
      id: "listening-p2",
      tabLabel: "听力 II · 判断",
      badge: "听力第二部分 · 2题",
      title: "听力第二部分：听短文，判断对（√）或错（×）",
      description: "请听录音，判断带 ★ 的句子与录音内容是否一致，一致选“对（√）”，不一致选“错（×）”。"
    },
    {
      id: "listening-p3",
      tabLabel: "听力 III · 短对话",
      badge: "听力第三部分 · 3题",
      title: "听力第三部分：听短对话，选择正确答案（A/B/C）",
      description: "请听每组两句对话和问题，选出最符合录音内容的选项。"
    },
    {
      id: "listening-p4",
      tabLabel: "听力 IV · 长对话",
      badge: "听力第四部分 · 2题",
      title: "听力第四部分：听长对话，选择正确答案（A/B/C）",
      description: "请听每组长对话和问题，注意听清时间、方向及关键细节。"
    },
    {
      id: "vocab",
      tabLabel: "重点词汇",
      badge: "词汇专项 · 9题",
      title: "HSK 3 重点新词与短文理解",
      description: "重点复习 HSK 3（2.0版）高频易混词辨析及短文阅读理解。"
    },
    {
      id: "grammar",
      tabLabel: "核心语法",
      badge: "语法专项 · 9题",
      title: "HSK 3 核心语法专项训练",
      description: "覆盖9大核心语法点：“把”字句、“被”字句、结果补语、趋向补语、可能补语、越来越、除了……以外、着/了/过、才/就。"
    },
    {
      id: "writing",
      tabLabel: "书写专项",
      badge: "书写专项 · 8题",
      title: "HSK 3 书写：连词成句与看拼音写汉字",
      description: "包含4道连词成句（点击词语按语序排列）和4道根据拼音写汉字，覆盖 HSK 3 书写两大必考题型。"
    }
  ],

  questions: [
    // ==================== 听力第一部分（3题） ====================
    {
      id: 1,
      section: "listening-p1",
      subpart: "第一部分 · 听对话，选择对应的图片（A–E）",
      type: "image-match",
      audio: "./assets/audio/q01.mp3",
      prompt: "请听对话，选择与内容一致的图片：",
      options: [
        { key: "A", text: "图片 A" },
        { key: "B", text: "图片 B" },
        { key: "C", text: "图片 C" },
        { key: "D", text: "图片 D" },
        { key: "E", text: "图片 E" }
      ],
      answer: "C",
      transcript: [
        "女：你的书不在这儿，这一箱都是儿子的东西。",
        "男：那我再找找其他箱子。"
      ],
      explanation: "关键词为<strong>“箱 / 箱子”</strong>、<strong>“儿子的东西”</strong>和<strong>“找找”</strong>。对话内容是在箱子里找东西，对应<strong>图片 C</strong>。"
    },
    {
      id: 2,
      section: "listening-p1",
      subpart: "第一部分 · 听对话，选择对应的图片（A–E）",
      type: "image-match",
      audio: "./assets/audio/q02.mp3",
      prompt: "请听对话，选择与内容一致的图片：",
      options: [
        { key: "A", text: "图片 A" },
        { key: "B", text: "图片 B" },
        { key: "C", text: "图片 C" },
        { key: "D", text: "图片 D" },
        { key: "E", text: "图片 E" }
      ],
      answer: "B",
      transcript: [
        "男：打扫完了吗？快过来吃西瓜吧。",
        "女：马上就好，你先吃，不用等我。"
      ],
      explanation: "关键词为<strong>“打扫完了吗”</strong>（动词 + 结果补语“完”）和<strong>“吃西瓜”</strong>。图中女的正在打扫，男的请她吃西瓜，对应<strong>图片 B</strong>。"
    },
    {
      id: 3,
      section: "listening-p1",
      subpart: "第一部分 · 听对话，选择对应的图片（A–E）",
      type: "image-match",
      audio: "./assets/audio/q03.mp3",
      prompt: "请听对话，选择与内容一致的图片：",
      options: [
        { key: "A", text: "图片 A" },
        { key: "B", text: "图片 B" },
        { key: "C", text: "图片 C" },
        { key: "D", text: "图片 D" },
        { key: "E", text: "图片 E" }
      ],
      answer: "E",
      transcript: [
        "男：我是第一次这么近地看大熊猫。",
        "女：我也是，你看它们多可爱呀。"
      ],
      explanation: "关键词为<strong>“这么近地看大熊猫”</strong>和<strong>“可爱”</strong>。图中两人正在近距离看大熊猫，对应<strong>图片 E</strong>。"
    },

    // ==================== 听力第二部分（2题） ====================
    {
      id: 4,
      section: "listening-p2",
      subpart: "第二部分 · 听短文，判断对错",
      type: "true-false",
      audio: "./assets/audio/q04.mp3",
      prompt: "★ 那条裤子太长了。",
      options: [
        { key: "T", text: "对" },
        { key: "F", text: "错" }
      ],
      answer: "F",
      transcript: [
        "最近孩子个子长了不少，你看，这条裤子是几个月前买的，现在又短了。",
        "★ 那条裤子太长了。"
      ],
      explanation: "<strong>易错点（反义词与多音字）</strong>：录音中说孩子“个子长了不少”，裤子“<strong>现在又短了</strong>”，并不是“太长了”，内容相反，所以选<strong>错（×）</strong>。"
    },
    {
      id: 5,
      section: "listening-p2",
      subpart: "第二部分 · 听短文，判断对错",
      type: "true-false",
      audio: "./assets/audio/q05.mp3",
      prompt: "★ 他希望小雪声音大点儿。",
      options: [
        { key: "T", text: "对" },
        { key: "F", text: "错" }
      ],
      answer: "T",
      transcript: [
        "小雪，你刚才声音有点儿小，我没听清楚，你能大点儿声再说一次吗？",
        "★ 他希望小雪声音大点儿。"
      ],
      explanation: "录音中提到<strong>“声音有点儿小”</strong>、<strong>“没听清楚”</strong>，并请小雪<strong>“大点儿声再说一次”</strong>，与句子意思完全一致，所以选<strong>对（√）</strong>。"
    },

    // ==================== 听力第三部分（3题） ====================
    {
      id: 6,
      section: "listening-p3",
      subpart: "第三部分 · 听短对话，选择正确答案",
      type: "mcq",
      audio: "./assets/audio/q06.mp3",
      prompt: "请听对话和问题，选择正确答案：",
      options: [
        { key: "A", text: "季节" },
        { key: "B", text: "年龄" },
        { key: "C", text: "天气" }
      ],
      answer: "A",
      transcript: [
        "男：听说中国人喝茶也看季节。",
        "女：是有这么说的，我一般春天喝花茶，冬天喝红茶。",
        "问：女的认为中国人喝茶和什么有关系？"
      ],
      explanation: "女的赞同“喝茶也看<strong>季节</strong>”，并举例说“春天喝花茶，冬天喝红茶”。注意不要把“季节”和干扰项“天气”混淆，选 <strong>A</strong>。"
    },
    {
      id: 7,
      section: "listening-p3",
      subpart: "第三部分 · 听短对话，选择正确答案",
      type: "mcq",
      audio: "./assets/audio/q07.mp3",
      prompt: "请听对话和问题，选择正确答案：",
      options: [
        { key: "A", text: "很安静" },
        { key: "B", text: "很聪明" },
        { key: "C", text: "很爱说话" }
      ],
      answer: "B",
      transcript: [
        "女：我觉得动物虽然不会说话，但其实很聪明。",
        "男：是，就像我家小猫，总能看出我是高兴还是难过。",
        "问：男的觉得他家小猫怎么样？"
      ],
      explanation: "男的先说“是”，表示同意女的说的“动物<strong>其实很聪明</strong>”，接着用自家小猫“总能看出我是高兴还是难过”来举例证明，选 <strong>B</strong>。"
    },
    {
      id: 8,
      section: "listening-p3",
      subpart: "第三部分 · 听短对话，选择正确答案",
      type: "mcq",
      audio: "./assets/audio/q08.mp3",
      prompt: "请听对话和问题，选择正确答案：",
      options: [
        { key: "A", text: "坐船" },
        { key: "B", text: "坐地铁" },
        { key: "C", text: "坐公共汽车" }
      ],
      answer: "C",
      transcript: [
        "男：你终于来了，船马上就开了。",
        "女：我没想到坐公共汽车要花这么长时间。",
        "问：女的是怎么来这儿的？"
      ],
      explanation: "<strong>易错点</strong>：“船”是他们接下来要坐的交通工具（船马上就开了），而女的来这儿的方式是<strong>“坐公共汽车”</strong>，所以选 <strong>C</strong>。"
    },

    // ==================== 听力第四部分（2题） ====================
    {
      id: 9,
      section: "listening-p4",
      subpart: "第四部分 · 听长对话，选择正确答案",
      type: "mcq",
      audio: "./assets/audio/q09.mp3",
      prompt: "请听长对话和问题，选择正确答案：",
      options: [
        { key: "A", text: "正在开车去女的家" },
        { key: "B", text: "已经到楼房门口了" },
        { key: "C", text: "住在两层高的楼房里" }
      ],
      answer: "A",
      transcript: [
        "男：喂，我到你说的那个红绿灯了，然后怎么走？",
        "女：你一直向南开，会看到一个两层高的楼房，那就是我家。",
        "男：在路右边还是左边？",
        "女：左边，往前再开几百米就到了，我在门口接你。",
        "问：关于男的，可以知道什么？"
      ],
      explanation: "从“<strong>一直向南开</strong>”“<strong>往前再开几百米就到了</strong>”可知，男的正在开车去女的家。B 错在还没到门口；C 错在两层高的楼房是女的家，所以选 <strong>A</strong>。"
    },
    {
      id: 10,
      section: "listening-p4",
      subpart: "第四部分 · 听长对话，选择正确答案",
      type: "mcq",
      audio: "./assets/audio/q10.mp3",
      prompt: "请听长对话和问题，选择正确答案：",
      options: [
        { key: "A", text: "8:55" },
        { key: "B", text: "9:05" },
        { key: "C", text: "10:15" }
      ],
      answer: "C",
      transcript: [
        "男：现在几点了？",
        "女：差五分钟就九点了。",
        "男：那快点儿，校长要求大家十点一刻必须到。",
        "女：还有一个多小时呢，别担心。",
        "问：校长要求大家几点到？"
      ],
      explanation: "<strong>易错点（两个时间）</strong>：“差五分钟九点”是现在的时间（8:55，排除 A）；问题问的是校长要求几点到，录音说“<strong>十点一刻必须到</strong>”（一刻 = 15分钟），即 <strong>10:15</strong>，选 <strong>C</strong>。"
    },

    // ==================== 重点词汇（9题） ====================
    {
      id: 11,
      section: "vocab",
      subpart: "题型一 · 选词填空（易混词辨析）",
      type: "mcq",
      prompt: "你 ______ 在电话里说的是什么？我没听清楚。",
      options: [
        { key: "A", text: "刚才" },
        { key: "B", text: "刚刚" },
        { key: "C", text: "终于" },
        { key: "D", text: "最后" }
      ],
      answer: "A",
      explanation: "<strong>刚才</strong>是时间名词，表示不久前的时间，可以用在主语前或主语后，也能用在“在电话里……”前面。<strong>刚刚</strong>是副词，只能紧放在动词前面（如：我刚刚到）。"
    },
    {
      id: 12,
      section: "vocab",
      subpart: "题型一 · 选词填空（易混词辨析）",
      type: "mcq",
      prompt: "找了半天，我 ______ 在沙发的下面找到了我的眼镜。",
      options: [
        { key: "A", text: "经常" },
        { key: "B", text: "终于" },
        { key: "C", text: "一直" },
        { key: "D", text: "马上" }
      ],
      answer: "B",
      explanation: "<strong>终于</strong>表示经过较长时间或很多努力后，期望的结果最后实现了（常与“找了半天”和句尾的“了”搭配）。“马上”用于将要发生的事，“一直”表示动作持续不断。"
    },
    {
      id: 13,
      section: "vocab",
      subpart: "题型一 · 选词填空（易混词辨析）",
      type: "mcq",
      prompt: "明天周末，我们去爬山 ______ 去看电影，都可以，你决定吧。",
      options: [
        { key: "A", text: "还是" },
        { key: "B", text: "而且" },
        { key: "C", text: "或者" },
        { key: "D", text: "但是" }
      ],
      answer: "C",
      explanation: "在陈述句中表示选择（……都可以），应该用<strong>或者</strong>。<strong>还是</strong>一般用于选择疑问句（如：去爬山还是看电影？），或用在“不知道……还是……”后面。"
    },
    {
      id: 14,
      section: "vocab",
      subpart: "题型一 · 选词填空（易混词辨析）",
      type: "mcq",
      prompt: "他在北京生活了十年，对北京的历史和文化非常 ______ 。",
      options: [
        { key: "A", text: "认识" },
        { key: "B", text: "了解" },
        { key: "C", text: "决定" },
        { key: "D", text: "同意" }
      ],
      answer: "B",
      explanation: "常用搭配为<strong>“对 + 对象 + 非常了解”</strong>，表示知道得很清楚、很深入。“认识”一般指认出人或字，不能说“对……非常认识”。"
    },
    {
      id: 15,
      section: "vocab",
      subpart: "题型一 · 选词填空（易混词辨析）",
      type: "mcq",
      prompt: "外边刮大风了，这么晚儿子还没回家，妈妈非常 ______ 。",
      options: [
        { key: "A", text: "关心" },
        { key: "B", text: "放心" },
        { key: "C", text: "担心" },
        { key: "D", text: "热情" }
      ],
      answer: "C",
      explanation: "<strong>担心</strong>表示心里不放心、怕出不好的事情，符合“刮大风、儿子还没回家”的语境。“放心”意思相反，“关心”通常表示照顾和在意。"
    },

    {
      id: 16,
      section: "vocab",
      subpart: "题型二 · 短文阅读理解",
      type: "reading",
      passage: "小李搬家了。虽然新房子离公司比以前远一点儿，但是周围环境很安静，晚上不会影响他休息，所以他很满意。",
      prompt: "★ 小李为什么对新房子很满意？",
      options: [
        { key: "A", text: "离公司很近" },
        { key: "B", text: "环境很安静" },
        { key: "C", text: "房租很便宜" }
      ],
      answer: "B",
      explanation: "注意转折关联词“虽然……但是……”，重点在“但是”后面：<strong>周围环境很安静，晚上不会影响他休息</strong>。A 与原文“远一点儿”相反，C 未提到，选 <strong>B</strong>。"
    },
    {
      id: 17,
      section: "vocab",
      subpart: "题型二 · 短文阅读理解",
      type: "reading",
      passage: "以前我经常头疼，睡不好觉。后来医生建议我养成每天早上锻炼身体的习惯。坚持了半年，现在我的身体好多了。",
      prompt: "★ 根据这段话，可以知道他现在：",
      options: [
        { key: "A", text: "还是睡不好" },
        { key: "B", text: "身体变好了" },
        { key: "C", text: "每天去医院" }
      ],
      answer: "B",
      explanation: "注意时间对比：“以前”经常头疼、睡不好；“后来”坚持<strong>锻炼身体</strong>半年，“<strong>现在我的身体好多了</strong>”，所以选 <strong>B</strong>。"
    },
    {
      id: 18,
      section: "vocab",
      subpart: "题型二 · 短文阅读理解",
      type: "reading",
      passage: "写完作业以后，不要马上交，一定要认真、仔细地检查一遍，这样才能及时发现错误。",
      prompt: "★ 这段话主要提醒我们：",
      options: [
        { key: "A", text: "写作业要快一点儿" },
        { key: "B", text: "写完作业要仔细检查" },
        { key: "C", text: "不要自己找错误" }
      ],
      answer: "B",
      explanation: "核心关键词为<strong>“认真、仔细地检查一遍”</strong>和<strong>“及时发现错误”</strong>，意思是写完作业先别急着交，要仔细检查，选 <strong>B</strong>。"
    },
    {
      id: 19,
      section: "vocab",
      subpart: "题型二 · 短文阅读理解",
      type: "reading",
      passage: "刚开始学游泳的时候，我觉得很难，好几次想放弃。但是练了一个月以后，我发现其实没有想象中那么难，现在已经会游了。",
      prompt: "★ 关于他学游泳，下面哪个是对的？",
      options: [
        { key: "A", text: "他一开始就觉得很简单" },
        { key: "B", text: "他最后放弃了" },
        { key: "C", text: "他现在学会游泳了" }
      ],
      answer: "C",
      explanation: "A 错在刚开始觉得“很难”；B 错在只是“想放弃”，并没有真正放弃；最后一句明确说<strong>“现在已经会游了”</strong>，选 <strong>C</strong>。"
    },

    // ==================== 核心语法（9题） ====================
    {
      id: 20,
      section: "grammar",
      subpart: "语法重点 1 · “把”字句",
      type: "mcq",
      prompt: "请选择语法完全正确的“把”字句：",
      options: [
        { key: "A", text: "你把空调别关了，屋里太热了。" },
        { key: "B", text: "你别把空调关了，屋里太热了。" },
        { key: "C", text: "你别把空调关，屋里太热了。" },
        { key: "D", text: "你把别空调关了，屋里太热了。" }
      ],
      answer: "B",
      explanation: "<strong>“把”字句两条重要规则</strong>：（1）否定词（<code>别 / 没 / 不</code>）和能愿动词必须放在<strong>“把”前面</strong>（排除 A、D）；（2）“把”后面的动词不能单独出现，后面要有“了”、补语或动词重叠等成分（排除 C），所以选 <strong>B</strong>。"
    },
    {
      id: 21,
      section: "grammar",
      subpart: "语法重点 2 · “被”字句",
      type: "mcq",
      prompt: "桌子上的蛋糕 ______ 弟弟吃完了。",
      options: [
        { key: "A", text: "把" },
        { key: "B", text: "给" },
        { key: "C", text: "被" },
        { key: "D", text: "向" }
      ],
      answer: "C",
      explanation: "主语“桌子上的蛋糕”是动作的接受者，“弟弟”是做动作的人，表示被动意义应使用“被”字句：<code>A + 被 + B + 动词 + 其他成分</code>，选 <strong>C</strong>。（如果用“把”，要说“弟弟把桌子上的蛋糕吃完了”。）"
    },
    {
      id: 22,
      section: "grammar",
      subpart: "语法重点 3 · 结果补语",
      type: "mcq",
      prompt: "衣服还没洗 ______ ，你先穿别的吧。",
      options: [
        { key: "A", text: "到" },
        { key: "B", text: "干净" },
        { key: "C", text: "清楚" },
        { key: "D", text: "懂" }
      ],
      answer: "B",
      explanation: "与动词“洗”搭配表示洗后的结果，应选结果补语<strong>“干净”</strong>（<code>洗干净</code>）。注意结果补语的否定形式要用<strong>“没”</strong>（<code>还没洗干净</code>）。"
    },
    {
      id: 23,
      section: "grammar",
      subpart: "语法重点 4 · 复合趋向补语与地点宾语",
      type: "mcq",
      prompt: "请选择地点宾语“教室”位置正确的句子：",
      options: [
        { key: "A", text: "老师走进来了教室。" },
        { key: "B", text: "老师走进教室来了。" },
        { key: "C", text: "老师走教室进来了。" },
        { key: "D", text: "老师进走教室来了。" }
      ],
      answer: "B",
      explanation: "<strong>易错点</strong>：当复合趋向补语带有<strong>地点宾语</strong>（如<code>教室、房间、楼上</code>）时，地点宾语<strong>必须放在“来 / 去”前面</strong>：<code>动词 + 进/出/上/下/回 + 地点 + 来/去</code>，即<strong>老师走进教室来了</strong>，选 <strong>B</strong>。"
    },
    {
      id: 24,
      section: "grammar",
      subpart: "语法重点 5 · 可能补语（动词 + 得/不 + 结果/趋向）",
      type: "mcq",
      prompt: "这篇文章里的生词太多了，我实在 ______ 。",
      options: [
        { key: "A", text: "没看懂" },
        { key: "B", text: "看不懂" },
        { key: "C", text: "不看懂" },
        { key: "D", text: "看没懂" }
      ],
      answer: "B",
      explanation: "因为“生词太多”，客观上没有办法理解，应使用可能补语的否定式：<code>动词 + 不 + 结果补语</code> → <strong>看不懂</strong>。C、D 语序错误；A 表示过去没有懂，不如“看不懂”贴合“实在……”。"
    },
    {
      id: 25,
      section: "grammar",
      subpart: "语法重点 6 · “越来越”与“越……越……”",
      type: "mcq",
      prompt: "雨下得 ______ 大了，我们还是打车回去吧。",
      options: [
        { key: "A", text: "越来越" },
        { key: "B", text: "越下越" },
        { key: "C", text: "非常越" },
        { key: "D", text: "更越来越" }
      ],
      answer: "A",
      explanation: "在状态补语“雨下得……”后面应接<strong>“越来越 + 形容词”</strong>（<code>雨下得越来越大了</code>）。若用“越……越……”，则直接说<code>雨越下越大</code>（排除 B）。“越来越”前面不能再加“很 / 非常 / 更”（排除 C、D）。"
    },
    {
      id: 26,
      section: "grammar",
      subpart: "语法重点 7 · “除了……以外，都 / 还 / 也”",
      type: "mcq",
      prompt: "除了小王以外，我们班其他同学 ______ 参加这次比赛。",
      options: [
        { key: "A", text: "还" },
        { key: "B", text: "也" },
        { key: "C", text: "都" },
        { key: "D", text: "又" }
      ],
      answer: "C",
      explanation: "区分“除了……以外”的两种用法：（1）表示<strong>排除</strong>（小王不参加，其他人全参加），后面搭配<strong>“都”</strong>；（2）表示<strong>补充</strong>（如：除了汉语以外，他还会说英语），后面搭配“还 / 也”。本句主语为“其他同学”，表示排除，选 <strong>C</strong>。"
    },
    {
      id: 27,
      section: "grammar",
      subpart: "语法重点 8 · 动态助词“着 / 了 / 过”",
      type: "mcq",
      prompt: "门开 ______ 呢，你直接进去吧，不用敲门。",
      options: [
        { key: "A", text: "过" },
        { key: "B", text: "着" },
        { key: "C", text: "完" },
        { key: "D", text: "起来" }
      ],
      answer: "B",
      explanation: "<strong>动词 + 着（+ 呢）</strong>表示某种状态正在持续（<code>门开着呢</code>）。“过”表示过去的经历，“完”表示动作结束，“起来”表示动作开始，所以选 <strong>B</strong>。"
    },
    {
      id: 28,
      section: "grammar",
      subpart: "语法重点 9 · 副词“才”与“就”",
      type: "mcq",
      prompt: "电影八点开始，可是他八点半 ______ 到，错过了最精彩的部分。",
      options: [
        { key: "A", text: "就" },
        { key: "B", text: "才" },
        { key: "C", text: "刚" },
        { key: "D", text: "再" }
      ],
      answer: "B",
      explanation: "电影八点开始，他八点半到（说话人觉得<strong>晚了、慢了</strong>），应该用<strong>“才”</strong>；如果觉得早了、快了，则用“就”。记住口诀：<strong>早用“就”，晚用“才”</strong>（用“才”的句子末尾一般不加“了”）。"
    },

    // ==================== 书写专项（8题） ====================
    {
      id: 29,
      section: "writing",
      subpart: "书写第一部分 · 连词成句（点击下方词语，按正确顺序组成句子）",
      type: "order",
      prompt: "请将下列词语排成正确的句子：",
      words: ["地图", "请", "桌子上的", "拿过来", "把"],
      punctuation: "。",
      answer: "请把桌子上的地图拿过来",
      explanation: "Trật tự câu chữ <strong>「把」</strong>: <code>请 + 把 + Tân ngữ (桌子上的地图) + Động từ + Bổ ngữ xu hướng (拿过来)</code>. Câu đúng: <strong>请把桌子上的地图拿过来。</strong> (Vui lòng mang tấm bản đồ trên bàn qua đây.)"
    },
    {
      id: 30,
      section: "writing",
      subpart: "书写第一部分 · 连词成句（点击下方词语，按正确顺序组成句子）",
      type: "order",
      prompt: "请将下列词语排成正确的句子：",
      words: ["还没", "你的", "洗干净", "脸"],
      punctuation: "。",
      answer: "你的脸还没洗干净",
      explanation: "Chủ ngữ là <code>你的脸</code> (mặt của bạn), sau đó đến phó từ phủ định <code>还没</code> + động từ kèm bổ ngữ kết quả <code>洗干净</code> (rửa sạch). Câu đúng: <strong>你的脸还没洗干净。</strong> (Mặt của bạn vẫn chưa rửa sạch.)"
    },
    {
      id: 31,
      section: "writing",
      subpart: "书写第一部分 · 连词成句（点击下方词语，按正确顺序组成句子）",
      type: "order",
      prompt: "请将下列词语排成正确的句子：",
      words: ["教室", "同学们", "走进", "来了", "都"],
      punctuation: "。",
      answer: "同学们都走进教室来了",
      explanation: "Bổ ngữ xu hướng kép có <strong>tân ngữ chỉ địa điểm</strong> (<code>教室</code>): tân ngữ địa điểm <strong>bắt buộc chen vào trước 「来 / 去」</strong> → <code>走进教室来了</code>. Câu đúng: <strong>同学们都走进教室来了。</strong> (Các bạn học đều đã bước vào lớp học rồi.)"
    },
    {
      id: 32,
      section: "writing",
      subpart: "书写第一部分 · 连词成句（点击下方词语，按正确顺序组成句子）",
      type: "order",
      prompt: "请将下列词语排成正确的句子：",
      words: ["提高得", "他的", "越来越快", "汉语水平"],
      punctuation: "。",
      answer: "他的汉语水平提高得越来越快",
      explanation: "Chủ ngữ <code>他的汉语水平</code> (trình độ tiếng Trung của anh ấy) + động từ có bổ ngữ trạng thái <code>提高得</code> + cụm biến đổi mức độ <code>越来越快</code> (ngày càng nhanh). Câu đúng: <strong>他的汉语水平提高得越来越快。</strong>"
    },
    {
      id: 33,
      section: "writing",
      subpart: "书写第二部分 · 根据括号中的拼音写出正确的汉字",
      type: "hanzi-input",
      before: "这个季（",
      hint: "jié",
      after: "）的西瓜最好吃了。",
      answer: "节",
      fullSentence: "这个季节的西瓜最好吃了。",
      explanation: "词语为<strong>“季节”</strong>（指春、夏、秋、冬四季）。完整句子：<strong>这个季节的西瓜最好吃了。</strong>"
    },
    {
      id: 34,
      section: "writing",
      subpart: "书写第二部分 · 根据括号中的拼音写出正确的汉字",
      type: "hanzi-input",
      before: "快看，那（",
      hint: "zhī",
      after: "）大熊猫爬到树上去了。",
      answer: "只",
      fullSentence: "快看，那只大熊猫爬到树上去了。",
      explanation: "<strong>“只”</strong>常用作动物的量词，如“一只小猫”“一只大熊猫”。完整句子：<strong>快看，那只大熊猫爬到树上去了。</strong>"
    },
    {
      id: 35,
      section: "writing",
      subpart: "书写第二部分 · 根据括号中的拼音写出正确的汉字",
      type: "hanzi-input",
      before: "做选择时，最重要的是知道（",
      hint: "zì",
      after: "）己想要什么。",
      answer: "自",
      fullSentence: "做选择时，最重要的是知道自己想要什么。",
      explanation: "词语为<strong>“自己”</strong>，注意“自”里面有两横，不要写成“白”。完整句子：<strong>做选择时，最重要的是知道自己想要什么。</strong>"
    },
    {
      id: 36,
      section: "writing",
      subpart: "书写第二部分 · 根据括号中的拼音写出正确的汉字",
      type: "hanzi-input",
      before: "这个问题很（",
      hint: "jiǎn",
      after: "）单，我很快就能解决。",
      answer: "简",
      fullSentence: "这个问题很简单，我很快就能解决。",
      explanation: "词语为<strong>“简单”</strong>，结构为“⺮ + 间”。完整句子：<strong>这个问题很简单，我很快就能解决。</strong>"
    }
  ],

  cheatSheet: {
    grammar: [
      {
        title: "1. Câu chữ 「把」 (Xử lý đối tượng)",
        formula: "Chủ ngữ + [别/没/想/要] + 把 + Tân ngữ + Động từ + [了 / Bổ ngữ / Lặp V]",
        example: "请把桌上的书拿走。 / 你别把空调关了。",
        meaning: "Vui lòng cầm sách trên bàn đi. / Đừng tắt điều hòa.",
        trap: "Phó từ phủ định (别/没/不) và động từ năng nguyện bắt buộc đứng TRƯỚC 「把」; động từ sau 「把」 không được đứng trơ một mình."
      },
      {
        title: "2. Câu chữ 「被」 (Câu bị động)",
        formula: "Đối tượng bị tác động + [没/别] + 被 + (Chủ thể) + Động từ + [了 / Bổ ngữ]",
        example: "我的手机被弟弟拿走了。 / 蛋糕被吃完了。",
        meaning: "Điện thoại của tôi bị em trai cầm đi rồi. / Bánh kem bị ăn hết rồi.",
        trap: "Phủ định 「没」 đứng trước 「被」; động từ sau 「被」 cũng bắt buộc có 「了」 hoặc bổ ngữ đi kèm."
      },
      {
        title: "3. Bổ ngữ kết quả (Kết quả của hành động)",
        formula: "Động từ + 完 / 好 / 懂 / 见 / 到 / 错 / 清楚 / 干净",
        example: "作业做完了，可是第一题做错了。",
        meaning: "Bài tập làm xong rồi, nhưng câu 1 làm sai mất.",
        trap: "Phủ định của bổ ngữ kết quả luôn dùng 「没」 (没听清楚, 没洗干净), tuyệt đối không dùng 「不」."
      },
      {
        title: "4. Bổ ngữ xu hướng kép + Tân ngữ địa điểm",
        formula: "Động từ + 进/出/上/下/回/过/起 + [Tân ngữ địa điểm] + 来/去",
        example: "老师走进教室来了。 / 他跑上楼去了。",
        meaning: "Thầy giáo bước vào lớp học rồi. / Cậu ấy chạy lên lầu rồi.",
        trap: "Tân ngữ chỉ địa điểm (教室, 房间, 楼上) BẮT BUỘC đặt trước 「来 / 去」 (SAI: 走进来了教室)."
      },
      {
        title: "5. Bổ ngữ khả năng (Có thể / Không thể)",
        formula: "Khẳng định: V + 得 + Kết quả/Xu hướng  |  Phủ định: V + 不 + Kết quả/Xu hướng",
        example: "黑板上的字太小，我看不清楚。 / 这些菜我吃得完。",
        meaning: "Chữ trên bảng nhỏ quá, tôi nhìn không rõ. / Chỗ đồ ăn này tôi ăn hết nổi.",
        trap: "「看不清楚」 nhấn mạnh điều kiện/khả năng không làm được; 「没看清楚」 kể lại sự việc lúc đó chưa nhìn rõ."
      },
      {
        title: "6. Biến đổi mức độ 「越来越」 & 「越……越……」",
        formula: "Chủ ngữ + 越来越 + Tính từ/V tâm lý   |   Chủ ngữ + 越 A 越 B",
        example: "天气越来越冷了。 / 汉语越学越有意思。",
        meaning: "Thời tiết ngày càng lạnh. / Tiếng Trung càng học càng thấy thú vị.",
        trap: "Tuyệt đối KHÔNG thêm phó từ mức độ (很 / 非常 / 更) trước 「越来越」."
      },
      {
        title: "7. Các mẫu câu so sánh cốt lõi HSK 3",
        formula: "A 跟 B (不)一样 (Adj) | A 没有 B (那么) Adj | A 比 B Adj + 得多/一点儿",
        example: "今天没有昨天那么热。 / 他比我高得多。",
        meaning: "Hôm nay không nóng bằng hôm qua. / Anh ấy cao hơn tôi nhiều.",
        trap: "Trong câu chữ 「比」, trước tính từ không dùng 「很 / 非常」, chỉ dùng 「更 / 还」 hoặc thêm 「得多 / 多了 / 一点儿」 phía sau."
      },
      {
        title: "8. Cấu trúc liên từ 「除了……以外」",
        formula: "Loại trừ: 除了 A 以外，……都……  |  Bổ sung: 除了 A 以外，……还/也……",
        example: "除了小王以外，大家都去了。 / 除了汉语以外，他还会说英语。",
        meaning: "Trừ Tiểu Vương ra, mọi người đều đi. / Ngoài tiếng Trung ra, anh ấy còn biết tiếng Anh.",
        trap: "Phân biệt rõ câu mang nghĩa loại trừ (đi với 都) hay bổ sung thêm (đi với 还 / 也)."
      },
      {
        title: "9. Phân biệt trợ từ động thái 「着 / 了 / 过」",
        formula: "V + 着 (trạng thái duy trì) | V + 了 (hoàn thành) | V + 过 (từng trải nghiệm)",
        example: "门开着呢。 / 我买了一本书。 / 我去过北京。",
        meaning: "Cửa đang mở sẵn. / Tôi đã mua một quyển sách. / Tôi từng đi Bắc Kinh.",
        trap: "Phủ định của 「过」 phải giữ nguyên 「过」 (没去过); phủ định của 「了」 phải bỏ 「了」 (没买)."
      },
      {
        title: "10. Phân biệt phó từ 「才」 (Muộn) vs 「就」 (Sớm)",
        formula: "[Thời gian / Số lượng] + 就 (sớm, nhanh, ít) / 才 (muộn, chậm, nhiều) + V",
        example: "他七点就来了。(Sớm)  |  他九点才来。(Muộn)",
        meaning: "7 giờ anh ấy đã đến rồi. / 9 giờ anh ấy mới đến.",
        trap: "Câu dùng 「才」 cuối câu thường KHÔNG thêm 「了」; câu dùng 「就」 thường có 「了」."
      }
    ],
    vocabPairs: [
      { pair: "刚才 vs 刚刚", diff: "「刚才」 là danh từ thời gian (vừa nãy — đứng trước/sau chủ ngữ, làm định ngữ được như 刚才的话). 「刚刚」 là phó từ (vừa mới — chỉ đứng sát ngay trước động từ như 刚刚说完)." },
      { pair: "终于 vs 最后", diff: "「终于」 là phó từ nhấn mạnh kết quả đạt được sau quá trình chờ đợi/vất vả (luôn đứng trước động từ). 「最后」 là danh từ chỉ thứ tự/thời điểm cuối cùng, có thể đứng đầu câu." },
      { pair: "还是 vs 或者", diff: "「还是」 dùng trong câu hỏi lựa chọn hoặc vế nghi ngờ (不知道……还是……). 「或者」 chỉ dùng trong câu trần thuật (A hoặc B đều được)." },
      { pair: "了解 vs 知道", diff: "「了解」 là hiểu rõ, am hiểu sâu (dùng được 对……非常了解). 「知道」 chỉ là biết thông tin bề mặt (không dùng 对……知道)." },
      { pair: "关心 vs 担心", diff: "「关心」 là quan tâm, chăm sóc tích cực (多关心家人). 「担心」 là lo lắng, bất an sợ chuyện không hay xảy ra (担心他迟到)." },
      { pair: "容易 vs 简单", diff: "「容易」 nhấn mạnh dễ làm hoặc dễ xảy ra (容易忘, 容易感冒). 「简单」 nhấn mạnh nội dung/cấu trúc đơn giản, không phức tạp (这道题很简单)." },
      { pair: "必须 vs 应该", diff: "「必须」 mang tính bắt buộc cứng (phủ định dùng 不必 / 不用). 「应该」 mang tính khuyên nhủ, nên làm (phủ định dùng 不应该)." },
      { pair: "认真 vs 仔细", diff: "「认真」 nhấn mạnh thái độ nghiêm túc, chăm chỉ (学习很认真). 「仔细」 nhấn mạnh sự tỉ mỉ, kỹ lưỡng không bỏ sót chi tiết (仔细检查)." },
      { pair: "经常 vs 总是", diff: "「经常」 là thường xuyên, tần suất cao nhưng vẫn có ngoại lệ (经常去公园). 「总是」 là luôn luôn, lần nào cũng vậy (thường mang ý phàn nàn nhẹ: 他总是迟到)." },
      { pair: "决定 vs 一定", diff: "「决定」 là động từ/danh từ (quyết định làm gì: 决定去北京, 做决定). 「一定」 là phó từ (nhất định, chắc chắn: 一定会成功)." },
      { pair: "环境 vs 情况", diff: "「环境」 chỉ môi trường, không gian xung quanh (学习环境, 周围环境很安静). 「情况」 chỉ tình hình, trạng thái sự việc (身体情况, 工作情况)." },
      { pair: "以前 vs 以后", diff: "Cả hai đều đặt SAU động từ hoặc mốc thời gian: <code>吃饭以前要洗手</code> (Trước khi ăn cơm phải rửa tay), <code>写完作业以后再看电视</code> (Làm xong bài tập rồi mới xem TV)." }
    ]
  }
};
