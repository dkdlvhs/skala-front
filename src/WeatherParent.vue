<script setup>
import { ref, reactive, computed, watch, watchEffect } from 'vue'
import BaseDashBoardCard from './components/BaseDashBoardCard.vue'
import SearchBar from './components/SearchBar.vue'
import WeatherCard from './components/WeatherCard.vue'
import CitySelectCount from './components/CitySelectCount.vue'

const searchText = ref('')
const selectedCity = ref(null)
const showWeatherInfo = ref(true)
const citySelectCount = reactive({})

const weatherList = ref([
  {
    id: 'city_01',
    name: '서울',
    region: '서울특별시',
    temp: 28,
    feelsLike: 30,
    status: '맑음',
    icon: '☀️',
    humidity: 42,
    wind: 2.1,
    rain: 10,
  },
  {
    id: 'city_02',
    name: '부산',
    region: '부산광역시',
    temp: 26,
    feelsLike: 27,
    status: '흐림',
    icon: '☁️',
    humidity: 68,
    wind: 3.8,
    rain: 30,
  },
  {
    id: 'city_03',
    name: '수원',
    region: '경기도',
    temp: 23,
    feelsLike: 23,
    status: '구름 조금',
    icon: '⛅',
    humidity: 55,
    wind: 1.7,
    rain: 20,
  },
  {
    id: 'city_04',
    name: '제주',
    region: '제주특별자치도',
    temp: 25,
    feelsLike: 26,
    status: '비',
    icon: '🌧️',
    humidity: 81,
    wind: 5.2,
    rain: 80,
  },
  {
    id: 'city_05',
    name: '대전',
    region: '대전광역시',
    temp: 27,
    feelsLike: 29,
    status: '맑음',
    icon: '🌤️',
    humidity: 47,
    wind: 1.4,
    rain: 10,
  },
  {
    id: 'city_06',
    name: '강릉',
    region: '강원특별자치도',
    temp: 22,
    feelsLike: 21,
    status: '바람',
    icon: '🍃',
    humidity: 59,
    wind: 6.3,
    rain: 20,
  },
])

const showDetail = (city) => {
  alert(
    `${city.name}의 현재 날씨는 [${city.status}] 상태이며, 체감 온도는 ${city.feelsLike}°입니다.`,
  )
}

const selectCity = (city) => {
  selectedCity.value = city

  citySelectCount[city.id] = (citySelectCount[city.id] ?? 0) + 1
}

const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchText.value))
})

watch(selectedCity, (newValue, oldValue) => {
  console.log(
    `선택된 도시가 ${oldValue != null ? oldValue.name : null}에서 ${newValue.name}로 변경되었습니다.`,
  )
})

watchEffect(() => {
  console.log(`현재 검색어 : ${searchText.value}`)
})

const weatherBackground = computed(() => {
  if (!selectedCity.value) {
    return 'default'
  }

  switch (selectedCity.value.status) {
    case '맑음':
      return 'sunny'
    case '흐림':
      return 'cloudy'
    case '비':
      return 'rainy'
    default:
      return 'default'
  }
})

const handleSearchQuery = (query) => {
  searchText.value = query
}

const resetCount = () => {
  weatherList.value.forEach((city) => {
    citySelectCount[city.id] = 0
  })
}
</script>

<template>
  <main class="weather-page" :class="weatherBackground">
    <section class="weather-shell">
      <BaseDashBoardCard>
        <SearchBar :query="searchText" @update-query="handleSearchQuery" />
      </BaseDashBoardCard>

      <BaseDashBoardCard>
        <div class="section-heading">
          <div>
            <p class="eyebrow">전국 주요 도시</p>
            <h2>도시별 현재 날씨</h2>
          </div>
          <div class="heading-actions">
            <button class="toggle-button" type="button" @click="showWeatherInfo = !showWeatherInfo">
              날씨 지표 {{ showWeatherInfo ? '접기' : '펼치기' }}
            </button>
            <span class="result-count">{{ weatherList.length }}개 도시</span>
          </div>
        </div>
        <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
        <ul class="weather-grid">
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
        <div class="selected-icon" aria-hidden="true">{{ selectedCity.icon }}</div>
        <div class="selected-copy">
          <span>선택된 도시</span>
          <h2>{{ selectedCity.name }}</h2>
          <p>{{ selectedCity.status }} · 체감 {{ selectedCity.feelsLike }}°</p>
        </div>
        <strong class="selected-temp">{{ selectedCity.temp }}°</strong>
      </aside>

      <CitySelectCount :cities="weatherList" :counts="citySelectCount" @reset-count="resetCount" />
    </section>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}
:global(body) {
  margin: 0;
  min-width: 320px;
  background: #eef5fb;
  color: #14263d;
  font-family: Inter, Pretendard, 'Noto Sans KR', sans-serif;
}
:global(button),
:global(input) {
  font: inherit;
}
.weather-page {
  min-height: 100vh;
  padding: 48px 24px 64px;
  background:
    radial-gradient(circle at 85% 0%, rgba(120, 193, 255, 0.32), transparent 28%),
    linear-gradient(180deg, #f7fbff 0%, #eaf3fa 100%);
}
.weather-shell {
  width: min(1120px, 100%);
  margin: 0 auto;
}

.eyebrow {
  margin: 0 0 8px;
  color: #74baff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 20px;
}
.section-heading h2 {
  margin: 0;
  font-size: 25px;
  letter-spacing: -0.03em;
}
.heading-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.toggle-button {
  padding: 7px 11px;
  border: 1px solid #c8ddeb;
  border-radius: 9px;
  color: #47728f;
  background: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}
.toggle-button:hover {
  border-color: #73b5e7;
  color: #176fba;
  background: white;
}
.result-count {
  padding: 7px 12px;
  border-radius: 999px;
  color: #377cad;
  background: #dceefa;
  font-size: 12px;
  font-weight: 800;
}
.weather-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.selected-panel {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 26px;
  padding: 22px 28px;
  border-radius: 20px;
  color: white;
  background: #173b61;
  box-shadow: 0 16px 34px rgba(24, 59, 96, 0.17);
}
.selected-icon {
  display: grid;
  width: 54px;
  height: 54px;
  place-items: center;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.12);
  font-size: 30px;
}
.selected-copy {
  flex: 1;
}
.selected-copy span {
  color: #91c9ee;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
}
.selected-copy h2 {
  margin: 3px 0 2px;
  font-size: 22px;
}
.selected-copy p {
  margin: 0;
  color: #bdd4e5;
  font-size: 13px;
}
.selected-temp {
  font-size: 36px;
  letter-spacing: -0.05em;
}

.weather-page.sunny {
  background: #fff4c2;
}
.weather-page.cloudy {
  background: #dce3e8;
}
.weather-page.rainy {
  background: #bccde0;
}

@media (max-width: 820px) {
  .weather-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .weather-page {
    padding: 20px 14px 40px;
  }
  .weather-grid {
    grid-template-columns: 1fr;
  }
  .section-heading {
    align-items: center;
  }
  .selected-panel {
    padding: 18px;
  }
}
</style>
