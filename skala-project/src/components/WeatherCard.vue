<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

const props = defineProps({
  city: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  showWeatherInfo: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])

const temperatureState = computed(() => {
  const temperature = Math.round(props.city.temp)

  if (temperature >= 28) {
    return {
      label: '더움',
      className: 'hot',
    }
  }

  if (temperature >= 24) {
    return {
      label: '선선함',
      className: 'cool',
    }
  }

  return {
    label: '쌀쌀함',
    className: 'cold',
  }
})
</script>

<template>
  <li
    class="weather-card"
    :class="{ selected }"
    tabindex="0"
    @click="emit('select-card', city)"
    @keydown.enter="emit('select-card', city)"
  >
    <div class="card-top">
      <div>
        <span class="temperature-label" :class="temperatureState.className">
          {{ temperatureState.label }}
        </span>
        <h3>{{ city.name }}</h3>
        <p v-if="city.region">{{ city.region }}</p>
      </div>
      <span class="weather-icon" aria-hidden="true">{{ city.icon }}</span>
    </div>
    <div class="current-weather">
      <strong
        >{{ configStore.convertTemperature(city.temp) }}{{ configStore.temperatureUnit }}</strong
      >
      <div>
        <span>{{ city.status }}</span
        ><small
          >체감 {{ configStore.convertTemperature(city.feelsLike)
          }}{{ configStore.temperatureUnit }}</small
        >
      </div>
    </div>
    <dl v-show="showWeatherInfo" class="weather-meta">
      <div>
        <dt>습도</dt>
        <dd>{{ city.humidity }}%</dd>
      </div>
      <div>
        <dt>바람</dt>
        <dd>{{ city.wind }}m/s</dd>
      </div>
      <div>
        <dt>최근 1시간 강수</dt>
        <dd>{{ city.rain }}mm</dd>
      </div>
    </dl>
    <button class="detail-button" type="button" @click.stop="emit('click-detail', city)">
      상세보기 <span aria-hidden="true">→</span>
    </button>
  </li>
</template>

<style scoped>
.weather-card {
  padding: 24px;
  border: 1px solid #dbe8f2;
  border-radius: 21px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 24px rgba(43, 75, 105, 0.07);
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.weather-card:hover,
.weather-card:focus-visible {
  transform: translateY(-4px);
  border-color: #73b5e7;
  box-shadow: 0 16px 32px rgba(43, 94, 139, 0.13);
  outline: none;
}
.weather-card.selected {
  border-color: #2385d2;
  box-shadow:
    0 0 0 3px rgba(35, 133, 210, 0.12),
    0 16px 32px rgba(43, 94, 139, 0.13);
}
.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.temperature-label {
  display: inline-block;
  margin-bottom: 10px;
  padding: 5px 9px;
  border-radius: 7px;
  color: #277bb7;
  background: #e5f3fc;
  font-size: 11px;
  font-weight: 800;
}
.temperature-label.hot {
  color: #e0524d;
  background: #ffebe9;
}
.temperature-label.cool {
  color: #267bb9;
  background: #e5f3fc;
}
.temperature-label.cold {
  color: #12476d;
  background: #e5f3fc;
}
.card-top h3 {
  margin: 0;
  font-size: 22px;
}
.card-top p {
  margin: 5px 0 0;
  color: #8091a0;
  font-size: 13px;
}
.weather-icon {
  font-size: 42px;
}
.current-weather {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 25px 0 20px;
}
.current-weather strong {
  font-size: 46px;
  line-height: 1;
  letter-spacing: -0.07em;
}
.current-weather div {
  display: grid;
  gap: 3px;
}
.current-weather span {
  font-weight: 800;
}
.current-weather small {
  color: #7e8f9e;
}
.weather-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0 0 20px;
  padding: 14px 0;
  border-block: 1px solid #e8eff5;
}
.weather-meta div {
  display: grid;
  gap: 4px;
  text-align: center;
}
.weather-meta div + div {
  border-left: 1px solid #e8eff5;
}
.weather-meta dt {
  color: #8b9aa7;
  font-size: 11px;
}
.weather-meta dd {
  margin: 0;
  color: #38536c;
  font-size: 13px;
  font-weight: 800;
}
.detail-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0;
  border: 0;
  color: #2578b7;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  font-weight: 800;
}
</style>
