export default {
  title: 'Selected Work',
  data: [
    {
      name: 'HumanCOIN',
      tagline: 'A 12,500-hour dataset for human intent in egocentric manipulation',
      role: 'First author · Project lead',
      image: new URL('../../assets/publications/humancoin.png', import.meta.url).href,
      description:
        '12,500 hours across 38 scene classes, with gaze, surface EMG and EEG tiers; built with 30 institutions.',
      metrics: [
        { value: '12,500 h', label: 'egocentric data' },
        { value: '51', label: 'authors' },
        { value: '30', label: 'institutions' },
      ],
      links: {
        project: 'https://flagopen.github.io/HumanCOIN/',
        arxiv: 'https://arxiv.org/abs/2611.26434',
        code: 'https://github.com/FlagOpen/HumanCOIN',
      },
    },
    {
      name: 'RoboCOIN',
      tagline: 'An open bimanual manipulation dataset and data engine',
      role: 'Co-first author (1st) · Project lead',
      image: new URL('../../assets/publications/robocoin.png', import.meta.url).href,
      description:
        '180K+ demonstrations across 15 robot platforms and 421 tasks; used by 360+ institutions worldwide.',
      metrics: [
        { value: '180K+', label: 'demonstrations' },
        { value: '84', label: 'authors' },
        { value: '360+', label: 'institutions' },
      ],
      links: {
        project: 'https://flagopen.github.io/RoboCOIN/',
        arxiv: 'https://arxiv.org/abs/2511.17441',
        code: 'https://github.com/FlagOpen/RoboCOIN/',
      },
    },
  ],
}
