export default {
  title: '精选工作',
  data: [
    {
      name: 'HumanCOIN',
      tagline: 'HuggingFace 与 ModelScope 累计下载 200 万+ 次。',
      role: '第一作者 · 项目负责人',
      image: new URL('../../assets/publications/humancoin.png', import.meta.url).href,
      description:
        '新发布的第一人称操作数据集，包含眼动、表面肌电与脑电三层信号。',
      metrics: [
        { value: '200 万+', label: '累计下载' },
        { value: '12,500 h', label: '第一人称数据' },
        { value: '38', label: '场景类别' },
      ],
      note: '2026 年 11 月发布 · HuggingFace + ModelScope',
      links: {
        project: 'https://flagopen.github.io/HumanCOIN/',
        arxiv: 'https://arxiv.org/abs/2611.26434',
        code: 'https://github.com/FlagOpen/HumanCOIN',
      },
    },
    {
      name: 'RoboCOIN',
      tagline: '已被阿里巴巴 Qwen、三星、小米、京东、上海 AI Lab、Stanford、UC Berkeley、NVIDIA 等团队使用。',
      role: '共同第一作者（第一）· 项目负责人',
      image: new URL('../../assets/publications/robocoin.png', import.meta.url).href,
      description:
        '覆盖 15 个机器人平台、421 个任务、18 万+ 演示数据的开放双臂操作数据集。',
      metrics: [
        { value: '100M+', label: '累计下载' },
        { value: '80+', label: '家机构直接使用' },
      ],
      note: '使用数据截至 2026-12-02',
      links: {
        project: 'https://flagopen.github.io/RoboCOIN/',
        arxiv: 'https://arxiv.org/abs/2511.17441',
        code: 'https://github.com/FlagOpen/RoboCOIN/',
        usage: 'https://flagopen.github.io/RoboCOIN/#usage',
      },
    },
  ],
}
