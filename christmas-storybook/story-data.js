export const BOOK_META = {
  title: '圣诞祝福',
  seal: '诞',
  footnote: '已完成 3 页：祝福贺卡、圣诞老人雪橇车、圣诞树。纸艺网页与动画效果，不是可打印纸样。',
};

export const BOOK_PAGES = [
  {
    page: 1,
    chapter: '第一幕 · 温暖祝福',
    groundId: 0,
    lighting: 'warm',
    title: '圣诞快乐',
    paragraphs: [
      '在这个温暖的圣诞节，愿一颗小小的心愿，像星星一样闪亮。',
      '愿你平安喜乐，愿冬日的雪花带来惊喜，愿每一个明天都充满希望。',
      '圣诞快乐（kuài lè）！愿这份祝福，陪你度过每一个温暖的时刻。',
    ],
    paraStartsSec: [0.3, 5.0, 13.6],
    audio: './assets/audio/page01.mp3',
  },
  {
    page: 2,
    chapter: '第二幕 · 雪夜来客',
    groundId: 1,
    lighting: 'twilight',
    title: '圣诞老人的雪橇车',
    paragraphs: [
      '夜幕降临，雪花纷纷扬扬，圣诞老人驾着雪橇车飞过星空。',
      '驯（xùn）鹿拉着装满礼物的雪橇，铃铛发出清脆的声音，叮叮当当传向远方。',
      '他把祝福送到每一扇窗前：愿你拥有一个惊喜满满的圣诞夜！',
    ],
    paraStartsSec: [0.3, 5.0, 14.0],
    audio: './assets/audio/page02.mp3',
  },
  {
    page: 3,
    chapter: '第三幕 · 星光圣诞树',
    groundId: 2,
    lighting: 'warm',
    title: '点亮圣诞树',
    paragraphs: [
      '圣诞老人来到窗前，把一棵小小的圣诞树放在屋里。',
      '彩灯一盏一盏亮起来，金色的星星挂在树顶，礼物盒也在树下排成一列。',
      '愿这棵闪亮的圣诞树，把平安、喜乐和希望，送到你的身边。',
    ],
    paraStartsSec: [0.3, 5.0, 14.0],
    audio: './assets/audio/page03.mp3',
  },
];
