import type { LocaleCode } from './locales';

export const site = {
  name: '奥力手记',
  author: 'OreChou',
  github: 'https://github.com/orechou',
  social: 'https://x.com/OreoChou',
} as const;

export type SiteCopy = {
  description: string;
  nav: string;
  languages: string;
  skip: string;
  blog: string;
  motto: string;
  bio: readonly [string, string];
  stats: { visitors: string; views: string };
  imageAlt: string;
  notFound: { title: string; description: string; home: string };
};

export const copy = {
  'zh-CN': {
    description: 'OreChou 的个人主页与博客「奥力手记」。所有的文字，致来客，也致十年后的自己。',
    nav: '主导航', languages: '切换语言', skip: '跳到主要内容', blog: '博客',
    motto: '所有的文字，致来客，也致十年后的自己。',
    bio: [
      '我在重庆做软件开发。工作之外，喜欢读书、听音乐，也玩游戏。',
      '「奥力手记」是我的博客。我在那里写技术文章、周刊和日记，也记下最近读了什么、看了什么。',
    ],
    stats: { visitors: '位访客', views: '次浏览' },
    imageAlt: '土星和它的光环，环上落着土星投下的阴影。',
    notFound: { title: '找不到这个页面', description: '这个地址可能有误，或页面已经移动。', home: '返回首页' },
  },
  'zh-Hant': {
    description: 'OreChou 的個人主頁與部落格「奧力手記」。所有的文字，致來客，也致十年後的自己。',
    nav: '主要導覽', languages: '切換語言', skip: '跳至主要內容', blog: '部落格',
    motto: '所有的文字，致來客，也致十年後的自己。',
    bio: [
      '我在重慶做軟體開發。工作之外，喜歡讀書、聽音樂，也玩遊戲。',
      '「奧力手記」是我的部落格。我在那裡寫技術文章、週刊和日記，也記下最近讀了什麼、看了什麼。',
    ],
    stats: { visitors: '位訪客', views: '次瀏覽' },
    imageAlt: '土星和它的光環，環上落著土星投下的陰影。',
    notFound: { title: '找不到這個頁面', description: '這個網址可能有誤，或是頁面已經搬移。', home: '回到首頁' },
  },
  en: {
    description: 'The personal site of OreChou, a software developer in Chongqing and the writer behind Aoli Notes.',
    nav: 'Main navigation', languages: 'Change language', skip: 'Skip to main content', blog: 'Blog',
    motto: 'Everything I write is for those who stop by, and for myself ten years from now.',
    bio: [
      'I develop software in Chongqing. Outside of work, I like reading, listening to music, and playing games.',
      'On my blog, Aoli Notes, I write about tech, keep a weekly journal and a diary, and note what I’ve been reading and watching.',
    ],
    stats: { visitors: 'visitors', views: 'views' },
    imageAlt: 'Saturn and its rings, with the planet casting a shadow across the rings.',
    notFound: { title: 'Page not found', description: 'The address may be incorrect, or the page may have moved.', home: 'Back to the homepage' },
  },
  ja: {
    description: '重慶でソフトウェアを開発する OreChou の個人サイト。ブログ「奥力手記」に、技術や日々の暮らしについて書いています。',
    nav: 'メインナビゲーション', languages: '言語を切り替える', skip: '本文へ移動', blog: 'ブログ',
    motto: 'すべての文章を、ここを訪れた方と、十年後の自分へ。',
    bio: [
      '重慶でソフトウェアを開発しています。仕事のほかには、読書、音楽、ゲームが好きです。',
      'ブログ「奥力手記」には、技術記事や週刊のノート、日記を書いています。最近読んだ本や観た作品の記録も残しています。',
    ],
    stats: { visitors: '人が訪問', views: '回閲覧' },
    imageAlt: '土星とその環。土星の影が環に落ちている。',
    notFound: { title: 'ページが見つかりません', description: 'アドレスが間違っているか、ページが移動した可能性があります。', home: 'ホームへ戻る' },
  },
  ko: {
    description: '충칭에서 소프트웨어를 개발하고 블로그 ‘아오리 노트’에 기술과 일상을 기록하는 OreChou의 개인 사이트입니다.',
    nav: '주 메뉴', languages: '언어 변경', skip: '본문으로 건너뛰기', blog: '블로그',
    motto: '모든 글을 이곳에 들른 분들과 10년 뒤의 나에게.',
    bio: [
      '충칭에서 소프트웨어를 개발합니다. 일하지 않을 때는 책을 읽고, 음악을 듣고, 게임을 합니다.',
      '블로그 ‘아오리 노트’에는 기술 글과 주간 노트, 일기를 씁니다. 최근에 읽은 책과 본 작품도 기록합니다.',
    ],
    stats: { visitors: '명 방문', views: '회 조회' },
    imageAlt: '토성과 그 고리. 토성의 그림자가 고리 위에 드리워져 있습니다.',
    notFound: { title: '페이지를 찾을 수 없습니다', description: '주소가 잘못되었거나 페이지가 이동했을 수 있습니다.', home: '홈으로 돌아가기' },
  },
} as const satisfies Record<LocaleCode, SiteCopy>;
