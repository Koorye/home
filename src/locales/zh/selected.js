export default {
  title: '精选工作',
  data: [
    {
      name: 'HumanCOIN',
      tagline: '面向第一人称操作的人类意图 12,500 小时数据集',
      role: '第一作者 · 项目负责人',
      image: new URL('../../assets/publications/humancoin.png', import.meta.url).href,
      description:
        '覆盖 38 个场景类别、12,500 小时，包含眼动、表面肌电与脑电三层信号，由 30 家机构联合构建。',
      metrics: [
        { value: '12,500 h', label: '第一人称数据' },
        { value: '51', label: '位作者' },
        { value: '30', label: '家机构' },
      ],
      links: {
        project: 'https://flagopen.github.io/HumanCOIN/',
        arxiv: 'https://arxiv.org/abs/2611.26434',
        code: 'https://github.com/FlagOpen/HumanCOIN',
      },
    },
    {
      name: 'RoboCOIN',
      tagline: '开放双臂操作数据集与数据处理引擎',
      role: '共同第一作者（第一）· 项目负责人',
      image: new URL('../../assets/publications/robocoin.png', import.meta.url).href,
      description:
        '覆盖 15 个机器人平台、421 个任务，包含 18 万+ 演示数据，已被全球 360+ 家机构使用。',
      metrics: [
        { value: '180K+', label: '演示数据' },
        { value: '84', label: '位作者' },
        { value: '360+', label: '家机构' },
      ],
      links: {
        project: 'https://flagopen.github.io/RoboCOIN/',
        arxiv: 'https://arxiv.org/abs/2511.17441',
        code: 'https://github.com/FlagOpen/RoboCOIN/',
      },
    },
  ],
}
