<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashBoardCard from '@/components/BaseDashBoardCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import WeatherCard from '@/components/WeatherCard.vue'
import { weatherList } from '@/data/weather'
import { useWeatherStore } from '@/stores/weather'

const router = useRouter()
const weatherStore = useWeatherStore()
const searchText = ref('')
const selectedCity = ref(null)
const showWeatherInfo = ref(true)

const filteredWeatherList = computed(() =>
  weatherList.filter((city) => city.name.includes(searchText.value)),
)

const weatherBackground = computed(() => {
  if (selectedCity.value?.status === '맑음') return 'sunny'
  if (selectedCity.value?.status === '흐림') return 'cloudy'
  if (selectedCity.value?.status === '비') return 'rainy'
  return 'default'
})

const selectCity = (city) => {
  selectedCity.value = city
  weatherStore.increaseCount(city.id)
}

const showDetail = (city) => {
  router.push({ name: 'weather-detail', params: { cityId: city.id } })
}

watch(selectedCity, (newValue, oldValue) => {
  console.log(`선택된 도시가 ${oldValue?.name ?? '없음'}에서 ${newValue.name}로 변경되었습니다.`)
})

watchEffect(() => console.log(`현재 검색어 : ${searchText.value}`))
</script>

<template>
  <main class="weather-page" :class="weatherBackground">
    <section class="weather-shell">
      <BaseDashBoardCard>
        <SearchBar :query="searchText" @update-query="searchText = $event" />
      </BaseDashBoardCard>

      <BaseDashBoardCard>
        <div class="section-heading">
          <div>
            <p class="eyebrow">전국 주요 도시</p>
            <h1>도시별 현재 날씨</h1>
          </div>
          <div class="heading-actions">
            <button type="button" @click="showWeatherInfo = !showWeatherInfo">
              날씨 지표 {{ showWeatherInfo ? '접기' : '펼치기' }}
            </button>
            <span>{{ filteredWeatherList.length }}개 도시</span>
          </div>
        </div>

        <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
        <ul v-else class="weather-grid">
          <WeatherCard
            v-for="city in filteredWeatherList"
            :key="city.id"
            :city="city"
            :selected="selectedCity?.id === city.id"
            :show-weather-info="showWeatherInfo"
            @select-card="selectCity"
            @click-detail="showDetail"
          />
        </ul>
      </BaseDashBoardCard>

      <aside v-if="selectedCity" class="selected-panel">
        <span class="selected-icon">{{ selectedCity.icon }}</span>
        <div>
          <small>선택된 도시</small>
          <h2>{{ selectedCity.name }}</h2>
          <p>{{ selectedCity.status }} · 체감 {{ selectedCity.feelsLike }}°</p>
        </div>
        <strong>{{ selectedCity.temp }}°</strong>
      </aside>
    </section>
  </main>
</template>

<style scoped>
.weather-page { min-height: calc(100vh - 66px); padding: 48px 24px 64px; background: radial-gradient(circle at 85% 0%, rgba(120,193,255,.32), transparent 28%), linear-gradient(180deg,#f7fbff,#eaf3fa); }
.weather-page.sunny { background: #fff4c2; }
.weather-page.cloudy { background: #dce3e8; }
.weather-page.rainy { background: #bccde0; }
.weather-shell { width: min(1120px, 100%); margin: 0 auto; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 20px; }
.section-heading h1 { margin: 0; font-size: 25px; }
.eyebrow { margin: 0 0 8px; color: #74baff; font-size: 13px; font-weight: 800; letter-spacing: .12em; }
.heading-actions { display: flex; align-items: center; gap: 10px; }
.heading-actions button, .heading-actions span { padding: 7px 11px; border: 1px solid #c8ddeb; border-radius: 9px; color: #377cad; background: #edf7fe; font-size: 12px; font-weight: 800; }
.heading-actions button { cursor: pointer; }
.weather-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin: 0; padding: 0; list-style: none; }
.selected-panel { display: flex; align-items: center; gap: 18px; margin-top: 26px; padding: 22px 28px; border-radius: 20px; color: white; background: #173b61; box-shadow: 0 16px 34px rgba(24,59,96,.17); }
.selected-panel div { flex: 1; }
.selected-panel h2, .selected-panel p { margin: 3px 0; }
.selected-panel small { color: #91c9ee; }
.selected-panel > strong { font-size: 36px; }
.selected-icon { display: grid; width: 54px; height: 54px; place-items: center; border-radius: 15px; background: rgba(255,255,255,.12); font-size: 30px; }
@media (max-width: 820px) { .weather-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .weather-page { padding: 20px 14px 40px; } .weather-grid { grid-template-columns: 1fr; } .section-heading { align-items: flex-start; flex-direction: column; } }
</style>
