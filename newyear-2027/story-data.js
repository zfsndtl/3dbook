export const BOOK_META = {
  title: '元旦快乐',
  seal: '元',
  footnote: '三页立体绘本：团圆 · 告别 · 迎新。适合亲子共读，点击朗读听完整配音。',
  defaultTheme: 'xuan-classic',
};

export const BOOK_PAGES = [
  {
    page: 1,
    chapter: '第一幕 · 元旦团圆',
    groundId: 0,
    lighting: 'warm',
    title: '元旦团圆',
    paragraphs: [
      '元旦到了！屋子里暖洋洋的，桌子上摆满了香喷喷的年夜饭。爸爸妈妈、爷爷奶奶都围坐在一起，脸上挂着幸福的笑容。',
      '院子里挂着大红灯笼，金黄的灯光把雪地照得亮堂堂的。小朋友们穿着新棉袄，手里提着灯笼跑来跑去，笑声一串接着一串。',
      '这是一个团圆的日子。无论走得多远，家永远是最温暖的地方。让我们举起杯子，对身边的亲人说一声：元旦快乐！',
    ],
    paraStartsSec: [0.0, 5.8, 12.5],
    audio: './assets/audio/page01.mp3',
  },
  {
    page: 2,
    chapter: '第二幕 · 告别 2026',
    groundId: 1,
    lighting: 'twilight',
    title: '告别 2026',
    paragraphs: [
      '2026 年即将过去。翻开这一年的日历，每一页都写满了故事：努力学习的汗水、勇敢尝试的脚步、和家人朋友在一起的欢笑。',
      '墙上的相框里，珍藏着这一年最美好的瞬间——春天的第一次远足、夏天的冰淇淋、秋天的落叶、冬天的第一场雪。',
      '轻轻地说一声：谢谢你，2026。谢谢所有陪伴我们的人，谢谢那个不放弃的自己。再见啦，我们会想念你的。',
    ],
    paraStartsSec: [0.0, 5.5, 11.5],
    audio: './assets/audio/page02.mp3',
  },
  {
    page: 3,
    chapter: '第三幕 · 你好 2027',
    groundId: 2,
    lighting: 'morning',
    title: '你好 2027',
    paragraphs: [
      '清晨的第一缕阳光照进了窗户。2027 年，像一个刚刚发芽的小种子，带着无限的希望来到了我们身边。',
      '天空中绽放着金色和红色的烟花，噼里啪啦地唱着新年的歌。嫩绿的小芽从泥土里探出头来，好奇地打量着崭新的世界。',
      '新的一年，新的开始。许下一个美好的愿望吧——愿每一天都充满阳光，愿每一个梦想都能开花。2027，我们来了！',
    ],
    paraStartsSec: [0.0, 4.5, 10.0],
    audio: './assets/audio/page03.mp3',
  },
];