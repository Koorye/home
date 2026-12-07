export default {
  title: 'Selected Work',
  data: [
    {
      name: 'HumanCOIN',
      tagline: 'Used by 30 institutions; 2.24M downloads across HuggingFace and ModelScope.',
      role: 'First author · Project lead',
      image: new URL('../../assets/publications/humancoin.png', import.meta.url).href,
      description:
        'A 12,500-hour egocentric manipulation dataset with gaze, surface EMG and EEG tiers across 38 scene classes.',
      metrics: [
        { value: '2,013,585', label: 'HuggingFace downloads' },
        { value: '225,241', label: 'ModelScope downloads' },
        { value: '30', label: 'institutions' },
      ],
      note: '2.24M total downloads · Dec 2026',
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
