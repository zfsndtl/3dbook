export const BOOK_META = {
  title: '孟母三迁',
  seal: '孟',
  footnote: '试卡阶段：已完成第 1、2 页。全书规划共 5 页。',
};

export const BOOK_PAGES = [
  {
    page: 1,
    chapter: '第一幕 · 初居墓旁',
    groundId: 0,
    lighting: 'warm',
    title: '孟母三迁',
    paragraphs: [
      '孟母三迁（qiān），是一个关于成长环境的故事。',
      '孟子小时候，家住在墓地旁边。小孟子看见人们举行丧（sāng）礼，便学着做祭拜的样子。',
      '孟母看见了，皱起眉头：这里不适合孩子成长，我们搬家吧。',
    ],
    paraStartsSec: [0.3, 3.8, 12.5],
    audio: './assets/audio/page01.mp3',
  },
  {
    page: 2,
    chapter: '第二幕 · 迁到集市',
    groundId: 1,
    lighting: 'day',
    title: '集市边的新家',
    paragraphs: [
      '孟母带着孟子搬到了集市旁边，想着这里一定更适合生活。',
      '可是，集市上人来人往，叫卖声此起彼伏。小孟子又学起商人讨价还价的样子。',
      '孟母看在眼里，轻轻摇头：这样的地方，还是不适合孩子读书。我们再搬一次吧。',
    ],
    paraStartsSec: [0.3, 4.5, 12.8],
    audio: './assets/audio/page02.mp3',
  },
];
