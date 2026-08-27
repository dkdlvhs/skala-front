<script setup>
import { ref, reactive, computed, watch, watchEffect } from 'vue'

const searchText = ref('')
const selectedCity = ref(null)
const showWeatherInfo = ref(true)

const weatherList = ref([
  { id: 'city_01', name: '서울', region: '서울특별시', temp: 28, feelsLike: 30, status: '맑음', icon: '☀️', humidity: 42, wind: 2.1, rain: 10 },
  { id: 'city_02', name: '부산', region: '부산광역시', temp: 26, feelsLike: 27, status: '흐림', icon: '☁️', humidity: 68, wind: 3.8, rain: 30 },
  { id: 'city_03', name: '수원', region: '경기도', temp: 23, feelsLike: 23, status: '구름 조금', icon: '⛅', humidity: 55, wind: 1.7, rain: 20 },
  { id: 'city_04', name: '제주', region: '제주특별자치도', temp: 25, feelsLike: 26, status: '비', icon: '🌧️', humidity: 81, wind: 5.2, rain: 80 },
  { id: 'city_05', name: '대전', region: '대전광역시', temp: 27, feelsLike: 29, status: '맑음', icon: '🌤️', humidity: 47, wind: 1.4, rain: 10 },
  { id: 'city_06', name: '강릉', region: '강원특별자치도', temp: 22, feelsLike: 21, status: '바람', icon: '🍃', humidity: 59, wind: 6.3, rain: 20 },
])

const showDetail = (city) => {
  alert(`${city.name}의 현재 날씨는 [${city.status}] 상태이며, 체감 온도는 ${city.feelsLike}°입니다.`)
}

const citySelectCount = reactive({})

const selectCity = (city) => {
  selectedCity.value = city

  citySelectCount[city.id] = (citySelectCount[city.id] ?? 0) + 1

  console.log(citySelectCount)
}

const filteredWeatherList = computed(() => {
  return weatherList.value.filter(city =>
    city.name.includes(searchText.value)
  )
})

watch(selectedCity, (newValue, oldValue) => {
  console.log(`선택된 도시가 ${oldValue!=null?oldValue.name:null}에서 ${newValue.name}로 변경되었습니다.`)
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
</script>

<template>
  <main class="weather-page" :class="weatherBackground">
    <section class="weather-shell">
      <header class="hero">
        <div>
          <p class="eyebrow">오늘의 날씨</p>
          <h1>어디의 날씨가 궁금하세요?</h1>
          <p class="hero-copy">도시를 검색하고 카드를 선택해 자세한 날씨를 확인하세요.</p>
        </div>
        <div class="hero-weather" aria-hidden="true">☀️</div>
      </header>

      <div class="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          :value="searchText"
          placeholder="도시 이름을 입력해 주세요"
          aria-label="도시 검색"
          @input="searchText = $event.target.value"
        />
      </div>

      <p class="search-preview">
        검색 중인 도시: <strong v-text="searchText || '검색 대기 중'"></strong>
      </p>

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
      <p v-if="filteredWeatherList.length === 0"> 검색 결과가 없습니다. </p>
      <ul class="weather-grid">
        <li v-for="city in filteredWeatherList" :key="city.id" class="weather-card" :class="{ selected: selectedCity?.id === city.id }" tabindex="0" @click="selectCity(city)" @keydown.enter="selectCity(city)">
          <div class="card-top">
            <div>
              <span v-if="city.temp >= 28" class="temperature-label hot">더움 (28도 이상)</span>
              <span v-else-if="city.temp >= 24" class="temperature-label cool">선선함 (24도 이상)</span>
              <span v-else class="temperature-label cool">쌀쌀함 (24도 미만)</span>
              <h3>{{ city.name }}</h3>
              <p>{{ city.region }}</p>
            </div>
            <span class="weather-icon" aria-hidden="true">{{ city.icon }}</span>
          </div>
          <p>
            선택 횟수: {{ citySelectCount[city.id] ?? 0 }}회
          </p>
          <div class="current-weather">
            <strong>{{ city.temp }}°</strong>
            <div><span>{{ city.status }}</span><small>체감 {{ city.feelsLike }}°</small></div>
          </div>
          <dl v-show="showWeatherInfo" class="weather-meta">
            <div><dt>습도</dt><dd>{{ city.humidity }}%</dd></div>
            <div><dt>바람</dt><dd>{{ city.wind }}m/s</dd></div>
            <div><dt>강수</dt><dd>{{ city.rain }}%</dd></div>
          </dl>
          <button class="detail-button" type="button" @click.stop="showDetail(city)">상세보기 <span aria-hidden="true">→</span></button>
        </li>
      </ul>

      <aside v-if="selectedCity" class="selected-panel">
        <div class="selected-icon" aria-hidden="true">{{ selectedCity.icon }}</div>
        <div class="selected-copy"><span>선택된 도시</span><h2>{{ selectedCity.name }}</h2><p>{{ selectedCity.status }} · 체감 {{ selectedCity.feelsLike }}°</p></div>
        <strong class="selected-temp">{{ selectedCity.temp }}°</strong>
      </aside>
    </section>
  </main>
</template>

<style scoped>
:global(*) { box-sizing: border-box; }
:global(body) { margin: 0; min-width: 320px; background: #eef5fb; color: #14263d; font-family: Inter, Pretendard, "Noto Sans KR", sans-serif; }
:global(button), :global(input) { font: inherit; }
.weather-page { min-height: 100vh; padding: 48px 24px 64px; background: radial-gradient(circle at 85% 0%, rgba(120, 193, 255, .32), transparent 28%), linear-gradient(180deg, #f7fbff 0%, #eaf3fa 100%); }
.weather-shell { width: min(1120px, 100%); margin: 0 auto; }
.hero { display: flex; align-items: center; justify-content: space-between; padding: 36px 42px; overflow: hidden; border-radius: 28px; background: linear-gradient(125deg, #1468c7, #53a9ec); color: white; box-shadow: 0 20px 45px rgba(27, 91, 151, .2); }
.eyebrow { margin: 0 0 8px; color: #74baff; font-size: 13px; font-weight: 800; letter-spacing: .12em; }
.hero .eyebrow { color: #d5ecff; }
.hero h1 { margin: 0; font-size: clamp(28px, 4vw, 44px); letter-spacing: -.04em; }
.hero-copy { margin: 12px 0 0; color: #e4f2ff; font-size: 16px; }
.hero-weather { display: grid; width: 120px; height: 120px; place-items: center; font-size: 72px; filter: drop-shadow(0 10px 14px rgba(31, 90, 142, .25)); }
.search-box { display: flex; align-items: center; gap: 12px; width: min(680px, calc(100% - 48px)); margin: -25px auto 12px; padding: 0 20px; position: relative; border: 1px solid rgba(35, 105, 168, .12); border-radius: 16px; background: white; box-shadow: 0 12px 32px rgba(37, 78, 118, .13); }
.search-box > span { color: #5294ce; font-size: 27px; transform: rotate(-20deg); }
.search-box input { width: 100%; height: 56px; border: 0; outline: 0; color: #162c43; background: transparent; font-size: 15px; }
.search-box input::placeholder { color: #91a2b2; }
.clear-button { padding: 7px 10px; border: 0; border-radius: 8px; color: #4d789e; background: #edf5fb; cursor: pointer; font-size: 12px; font-weight: 700; }
.search-preview { margin: 0 0 42px; color: #758a9d; text-align: center; font-size: 14px; }
.search-preview strong { color: #176fba; }
.section-heading { display: flex; align-items: end; justify-content: space-between; margin-bottom: 20px; }
.section-heading h2 { margin: 0; font-size: 25px; letter-spacing: -.03em; }
.heading-actions { display: flex; align-items: center; gap: 10px; }
.toggle-button { padding: 7px 11px; border: 1px solid #c8ddeb; border-radius: 9px; color: #47728f; background: rgba(255,255,255,.7); cursor: pointer; font-size: 12px; font-weight: 700; }
.toggle-button:hover { border-color: #73b5e7; color: #176fba; background: white; }
.result-count { padding: 7px 12px; border-radius: 999px; color: #377cad; background: #dceefa; font-size: 12px; font-weight: 800; }
.weather-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin: 0; padding: 0; list-style: none; }
.weather-card { padding: 24px; border: 1px solid #dbe8f2; border-radius: 21px; background: rgba(255, 255, 255, .9); box-shadow: 0 8px 24px rgba(43, 75, 105, .07); cursor: pointer; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
.weather-card:hover, .weather-card:focus-visible { transform: translateY(-4px); border-color: #73b5e7; box-shadow: 0 16px 32px rgba(43, 94, 139, .13); outline: none; }
.weather-card.selected { border-color: #2385d2; box-shadow: 0 0 0 3px rgba(35, 133, 210, .12), 0 16px 32px rgba(43, 94, 139, .13); }
.card-top { display: flex; align-items: flex-start; justify-content: space-between; }
.temperature-label { display: inline-block; margin-bottom: 10px; padding: 5px 9px; border-radius: 7px; color: #277bb7; background: #e5f3fc; font-size: 11px; font-weight: 800; }
.temperature-label.hot { color: #e0524d; background: #ffebe9; }
.temperature-label.cool { color: #267bb9; background: #e5f3fc; }
.temperature-label.cold { color: #12476d; background: #e5f3fc; }
.card-top h3 { margin: 0; font-size: 22px; }
.card-top p { margin: 5px 0 0; color: #8091a0; font-size: 13px; }
.weather-icon { font-size: 42px; }
.current-weather { display: flex; align-items: center; gap: 14px; margin: 25px 0 20px; }
.current-weather strong { font-size: 46px; line-height: 1; letter-spacing: -.07em; }
.current-weather div { display: grid; gap: 3px; }
.current-weather span { font-weight: 800; }
.current-weather small { color: #7e8f9e; }
.weather-meta { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0 0 20px; padding: 14px 0; border-block: 1px solid #e8eff5; }
.weather-meta div { display: grid; gap: 4px; text-align: center; }
.weather-meta div + div { border-left: 1px solid #e8eff5; }
.weather-meta dt { color: #8b9aa7; font-size: 11px; }
.weather-meta dd { margin: 0; color: #38536c; font-size: 13px; font-weight: 800; }
.detail-button { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 0; border: 0; color: #2578b7; background: transparent; cursor: pointer; font-size: 13px; font-weight: 800; }
.selected-panel { display: flex; align-items: center; gap: 18px; margin-top: 26px; padding: 22px 28px; border-radius: 20px; color: white; background: #173b61; box-shadow: 0 16px 34px rgba(24, 59, 96, .17); }
.selected-icon { display: grid; width: 54px; height: 54px; place-items: center; border-radius: 15px; background: rgba(255,255,255,.12); font-size: 30px; }
.selected-copy { flex: 1; }
.selected-copy span { color: #91c9ee; font-size: 11px; font-weight: 800; letter-spacing: .08em; }
.selected-copy h2 { margin: 3px 0 2px; font-size: 22px; }
.selected-copy p { margin: 0; color: #bdd4e5; font-size: 13px; }
.selected-temp { font-size: 36px; letter-spacing: -.05em; }

.weather-page.sunny {background: #fff4c2;}
.weather-page.cloudy {background: #dce3e8;}
.weather-page.rainy {background: #bccde0;}

@media (max-width: 820px) { .weather-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .weather-page { padding: 20px 14px 40px; } .hero { padding: 28px 24px 52px; } .hero-weather { display: none; } .hero-copy { font-size: 14px; } .search-box { width: calc(100% - 24px); margin-bottom: 38px; } .weather-grid { grid-template-columns: 1fr; } .section-heading { align-items: center; } .selected-panel { padding: 18px; } }
</style>
