export default {
  title: 'Selected Work',
  data: [
    {
      name: 'HumanCOIN',
      tagline: '2M+ downloads across HuggingFace and ModelScope.',
      role: 'First author · Project lead',
      image: new URL('../../assets/publications/humancoin.png', import.meta.url).href,
      description:
        'A newly released egocentric manipulation dataset with gaze, surface EMG and EEG tiers.',
      metrics: [
        { value: '2M+', label: 'downloads' },
        { value: '12,500 h', label: 'egocentric data' },
        { value: '38', label: 'scene classes' },
      ],
      note: 'Released Nov 2026 · HuggingFace + ModelScope',
      links: {
        project: 'https://flagopen.github.io/HumanCOIN/',
        arxiv: 'https://arxiv.org/abs/2611.26434',
        code: 'https://github.com/FlagOpen/HumanCOIN',
      },
    },
    {
      name: 'RoboCOIN',
      tagline: 'Used by teams at Alibaba Qwen, Samsung, Xiaomi, JD, Shanghai AI Lab, Stanford, UC Berkeley, NVIDIA, and others.',
      role: 'Co-first author (1st) · Project lead',
      image: new URL('../../assets/publications/robocoin.png', import.meta.url).href,
      description:
        'An open bimanual manipulation dataset spanning 15 robot platforms, 421 tasks and 180K+ demonstrations.',
      metrics: [
        { value: '100M+', label: 'cumulative downloads' },
        { value: '80+', label: 'organizations directly use' },
      ],
      note: 'Usage data as of 2026-12-02',
      links: {
        project: 'https://flagopen.github.io/RoboCOIN/',
        arxiv: 'https://arxiv.org/abs/2511.17441',
        code: 'https://github.com/FlagOpen/RoboCOIN/',
        usage: 'https://flagopen.github.io/RoboCOIN/#usage',
      },
    },
  ],
}
