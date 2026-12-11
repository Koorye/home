<template>
  <section id="service" class="section">
    <h2>{{ t('service.title') }}</h2>

    <div class="group">
      <h3 class="group-label">{{ t('service.conferenceLabel') }}</h3>
      <ul class="venue-grid">
        <li v-for="venue in conferences" :key="venue.key" class="venue">
          <span class="plate service-plate">
            <img
              :src="logos[venue.key]"
              :alt="venue.name"
              :class="['venue-logo', `logo-${venue.key}`]"
              loading="lazy"
            />
          </span>
          <span class="caption">
            <span class="caption-head">
              <span class="name">{{ venue.name }}</span>
              <span class="year">{{ venue.year }}</span>
            </span>
            <span class="full">{{ venue.full }}</span>
          </span>
        </li>
      </ul>
    </div>

    <div class="group">
      <h3 class="group-label">{{ t('service.journalLabel') }}</h3>
      <ul class="venue-grid">
        <li v-for="venue in journals" :key="venue.key" class="venue">
          <span class="plate service-plate">
            <img :src="logos.ieee" alt="IEEE" class="venue-logo logo-ieee" loading="lazy" />
            <span class="masthead">{{ venue.name }}</span>
          </span>
          <span class="caption">
            <span class="full">{{ venue.full }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useLocaleData } from '@/composables/useLocaleData';

import neuripsLogo from '@/assets/venues/neurips-full.svg';
import iclrLogo from '@/assets/venues/iclr.svg';
import rssLogo from '@/assets/venues/rss.png';
import bmvcLogo from '@/assets/venues/bmvc.png';
import ieeeLogo from '@/assets/venues/ieee.svg';

const logos = {
  neurips: neuripsLogo,
  iclr: iclrLogo,
  rss: rssLogo,
  bmvc: bmvcLogo,
  ieee: ieeeLogo,
};

const { t } = useI18n();
const conferences = useLocaleData('service', 'conferences');
const journals = useLocaleData('service', 'journals');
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

.group + .group {
  margin-top: 1.7rem;
}

.group-label {
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ink-mute);
  margin-bottom: 0.75rem;
}

.venue-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.3rem 1.5rem;
  list-style: none;
  padding: 0;
}


.venue {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.plate {
  --logo-h: 40px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 84px;
  padding: 0;
  border-radius: var(--radius-sm);
}

.plate img {
  display: block;
  width: auto;
  max-width: 100%;
  height: var(--logo-h);
}

/* Optical sizing: the NeurIPS lockup carries its name in small type, RSS and
   BMVC read heavier, the IEEE lockup sits lower. Ratios keep their balance
   when the base size changes. */
.plate img.logo-neurips { height: calc(var(--logo-h) * 1.28); }
.plate img.logo-rss { height: calc(var(--logo-h) * 0.88); }
.plate img.logo-bmvc { height: calc(var(--logo-h) * 0.89); }
.plate img.logo-ieee { height: calc(var(--logo-h) * 0.75); }

/* No public mark exists for an individual IEEE transaction, so the IEEE
   master brand carries the publisher and the acronym carries the journal.
   Fixed ink colour: the chip stays light in both themes. */
.masthead {
  margin-left: 0.6rem;
  font-family: var(--ff-display);
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
  color: #14202b;
}

.caption {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.caption-head {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  font-size: 0.84rem;
  line-height: 1.3;
}

.caption .name {
  color: var(--ink);
  font-weight: 500;
}

.caption .year {
  color: var(--ink-mute);
  font-variant-numeric: tabular-nums;
}

.full {
  font-size: 0.76rem;
  line-height: 1.45;
  min-height: 2.2em;
  color: var(--ink-mute);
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

  .venue-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 0.7rem;
  }

  .plate {
    --logo-h: 30px;
    height: 72px;
  }

  .masthead {
    font-size: 1.15rem;
  }

  .full {
    font-size: 0.72rem;
  }
}
</style>
