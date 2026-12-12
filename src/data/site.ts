export const site = {
  name: '奥力手记',
  author: 'OreChou',
  knowledge: 'https://knowledge.orechou.com/',
  github: 'https://github.com/orechou',
  social: 'https://x.com/OreoChou',
} as const;

export const copy = {
  description: 'OreChou 的个人主页与博客「奥力手记」。所有的文字，致来客，也致十年后的自己。',
  nav: '主导航', skip: '跳到主要内容', blog: '博客', knowledge: '知识',
  motto: '所有的文字，致来客，也致十年后的自己。',
  bio: [
    '我在重庆做软件开发。工作之外，喜欢读书、听音乐，也玩游戏。',
    '「奥力手记」是我的博客。我在那里写技术文章、周刊和日记，也记下最近读了什么、看了什么。',
  ],
  stats: { visitors: '位访客', views: '次浏览' },
  imageAlt: '土星和它的光环，环上落着土星投下的阴影。',
  notFound: { title: '找不到这个页面', description: '这个地址可能有误，或页面已经移动。', home: '返回首页' },
} as const;
