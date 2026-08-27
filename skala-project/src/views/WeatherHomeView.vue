<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElDialog, ElEmpty } from 'element-plus'
import BaseDashBoardCard from '@/components/BaseDashBoardCard.vue'
import CityAddPanel from '@/components/CityAddPanel.vue'
import SearchBar from '@/components/SearchBar.vue'
import WeatherCard from '@/components/WeatherCard.vue'
import { useWeatherStore } from '@/stores/weatherStore'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

const router = useRouter()
const weatherStore = useWeatherStore()
const searchText = ref('')
const selectedCity = ref(null)
const showWeatherInfo = ref(true)
const showCityAddPanel = ref(false)

const filteredWeatherList = computed(() => {
  const keyword = searchText.value.trim().toLowerCase()
  if (!keyword) return weatherStore.weatherList

  return weatherStore.weatherList.filter((city) => city.name.toLowerCase().includes(keyword))
})

const cityBackgroundStyle = computed(() => {
  const imageUrl = selectedCity.value?.image?.url
  if (!imageUrl) return undefined

  return {
    backgroundImage: `linear-gradient(rgba(10, 29, 45, 0.56), rgba(10, 29, 45, 0.68)), url(${imageUrl})`,
  }
})

const selectCity = (city) => {
  selectedCity.value = city
  weatherStore.increaseCount(city.id)
}

const selectSearchResult = async (location) => {
  try {
    selectedCity.value = await weatherStore.fetchWeather(location)
    weatherStore.clearSearchResults()
    showCityAddPanel.value = false
  } catch (error) {
    weatherStore.error = error.message
  }
}

const showDetail = (city) => {
  router.push({ name: 'weather-detail', params: { cityId: city.id } })
}

const closeCityAddPanel = () => {
  weatherStore.clearSearchResults()
}

onMounted(() => {
  if (weatherStore.weatherList.length === 0) weatherStore.fetchDefaultWeather()
})

</script>

<template>
  <main
    class="weather-page"
    :class="{ 'has-city-image': selectedCity?.image?.url }"
    :style="cityBackgroundStyle"
  >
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
            <button type="button" @click="showCityAddPanel = true">
              + 도시 추가
            </button>
            <button type="button" @click="showWeatherInfo = !showWeatherInfo">
              날씨 지표 {{ showWeatherInfo ? '접기' : '펼치기' }}
            </button>
            <span>{{ filteredWeatherList.length }}개 도시</span>
          </div>
        </div>

        <p v-if="weatherStore.isLoading" class="status-message">날씨 정보를 불러오는 중입니다.</p>
        <p
          v-else-if="weatherStore.error && weatherStore.weatherList.length === 0"
          class="status-message error"
        >
          {{ weatherStore.error }}
        </p>
        <ElEmpty
          v-else-if="filteredWeatherList.length === 0"
          :image-size="90"
          description="필터 조건에 맞는 도시가 없습니다."
        />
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
          <p>
            {{ selectedCity.status }} · 체감
            {{ configStore.convertTemperature(selectedCity.feelsLike)
            }}{{ configStore.temperatureUnit }}
          </p>
        </div>
        <strong
          >{{ configStore.convertTemperature(selectedCity.temp)
          }}{{ configStore.temperatureUnit }}</strong
        >
      </aside>
    </section>

    <ElDialog
      v-model="showCityAddPanel"
      title="새 도시 추가"
      width="min(520px, calc(100% - 28px))"
      destroy-on-close
      @closed="closeCityAddPanel"
    >
      <CityAddPanel @select-location="selectSearchResult" />
    </ElDialog>

    <p v-if="selectedCity?.image" class="image-credit">
      Photo by
      <a :href="selectedCity.image.photographerUrl" target="_blank" rel="noreferrer">
        {{ selectedCity.image.photographerName }}
      </a>
      on
      <a :href="selectedCity.image.pexelsUrl" target="_blank" rel="noreferrer">Pexels</a>
    </p>
  </main>
</template>

<style scoped>
.weather-page {
  min-height: calc(100vh - 66px);
  padding: 48px 24px 64px;
  background:
    radial-gradient(circle at 85% 0%, rgba(120, 193, 255, 0.32), transparent 28%),
    linear-gradient(180deg, #f7fbff, #eaf3fa);
  background-position: center;
  background-size: cover;
  transition: background-image 0.3s ease;
}
.weather-page.has-city-image {
  background-attachment: fixed;
  background-color: #102b40;
  background-blend-mode: normal;
}
.weather-shell {
  width: min(1120px, 100%);
  margin: 0 auto;
}
.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}
.section-heading h1 {
  margin: 0;
  font-size: 25px;
}
.eyebrow {
  margin: 0 0 8px;
  color: #74baff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.heading-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.heading-actions button,
.heading-actions span {
  padding: 7px 11px;
  border: 1px solid #c8ddeb;
  border-radius: 9px;
  color: #377cad;
  background: #edf7fe;
  font-size: 12px;
  font-weight: 800;
}
.heading-actions button {
  cursor: pointer;
}
.status-message {
  padding: 32px 0;
  color: #647b8e;
  text-align: center;
}
.status-message.error {
  color: #d0524d;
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
.selected-panel div {
  flex: 1;
}
.selected-panel h2,
.selected-panel p {
  margin: 3px 0;
}
.selected-panel small {
  color: #91c9ee;
}
.selected-panel > strong {
  font-size: 36px;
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
.image-credit {
  width: min(1120px, 100%);
  margin: 18px auto 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 12px;
  text-align: right;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
}
.image-credit a {
  color: white;
  font-weight: 700;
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
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
