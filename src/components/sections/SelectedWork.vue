<template>
  <section id="selected" class="section">
    <h2>{{ t('selected.title') }}</h2>
    <div class="work-grid">
      <article v-for="work in works" :key="work.name" class="work">
        <a class="work__media" :href="work.links.project" target="_blank" rel="noopener noreferrer">
          <img :src="work.image" :alt="work.name" loading="lazy" decoding="async" />
        </a>
        <div class="work__body">
          <span class="work__role">{{ work.role }}</span>
          <h3 class="work__title">
            <a :href="work.links.project" target="_blank" rel="noopener noreferrer">{{ work.name }}</a>
          </h3>
          <p class="work__tagline">{{ work.tagline }}</p>
          <p class="work__desc">{{ work.description }}</p>
          <div class="work__metrics" :class="{ 'work__metrics--two': work.metrics.length === 2 }">
            <div v-for="metric in work.metrics" :key="metric.label" class="work__metric">
              <b>{{ metric.value }}</b>
              <span>{{ metric.label }}</span>
            </div>
          </div>
          <p v-if="work.note" class="work__note">{{ work.note }}</p>
          <div class="work__links">
            <a :href="work.links.project" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-globe" aria-hidden="true"></i> Project
            </a>
            <a :href="work.links.arxiv" target="_blank" rel="noopener noreferrer">
              <i class="ai ai-arxiv" aria-hidden="true"></i> arXiv
            </a>
            <a :href="work.links.code" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> Code
            </a>
            <a v-if="work.links.usage" :href="work.links.usage" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-chart-line" aria-hidden="true"></i> Usage
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useLocaleData } from '@/composables/useLocaleData'

const { t } = useI18n()
const works = useLocaleData('selected', 'data')
</script>

<style scoped>
.section {
  margin-top: 2.4rem;
  padding-top: 2.2rem;
  border-top: 1px solid var(--line);
}

.section h2 {
  font-family: var(--ff-display);
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 1.4rem;
  color: var(--ink);
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.6rem;
}

.work {
  min-width: 0;
}

.work__media {
  display: block;
  overflow: hidden;
  background: var(--paper);
}

.work__media img {
  display: block;
  width: 100%;
  aspect-ratio: 2.2 / 1;
  object-fit: contain;
  transition: transform var(--dur-3) var(--ease);
}

.work__media:hover img {
  transform: scale(1.008);
}

.work__body {
  padding-top: 0.8rem;
}

.work__role {
  display: inline-flex;
  padding: 0.13rem 0.44rem;
  border-radius: 2px;
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--ff-mono);
  font-size: 0.63rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.5;
}

.work__title {
  margin: 0.45rem 0 0;
  font-family: var(--ff-display);
  font-size: 1.18rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.work__title a {
  color: var(--ink);
  text-decoration: none;
}

.work__title a:hover {
  color: var(--accent);
}

.work__tagline {
  margin: 0.18rem 0 0;
  color: var(--ink-soft);
  font-size: 0.86rem;
  line-height: 1.55;
}

.work__desc {
  margin: 0.5rem 0 0;
  color: var(--ink-mute);
  font-size: 0.8rem;
  line-height: 1.6;
}

.work__metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
  margin-top: 0.85rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--line);
}

.work__metrics--two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.work__metric b {
  display: block;
  color: var(--ink);
  font-family: var(--ff-display);
  font-size: 1.05rem;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.work__metric span {
  display: block;
  margin-top: 0.12rem;
  color: var(--ink-mute);
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.work__note {
  margin: 0.5rem 0 0;
  color: var(--ink-mute);
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.03em;
  line-height: 1.5;
}

.work__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
  margin-top: 0.8rem;
}

.work__links a {
  color: var(--ink-soft);
  font-size: 0.76rem;
  text-decoration: none;
}

.work__links a:hover {
  color: var(--accent);
}

.work__links i {
  margin-right: 0.25rem;
  font-size: 0.7rem;
}

@media (max-width: 768px) {
  .section {
    margin-top: 1.7rem;
    padding-top: 1.7rem;
  }

  .section h2 {
    font-size: 1.35rem;
    margin-bottom: 1rem;
  }

  .work-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }
}
</style>
