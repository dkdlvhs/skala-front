<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import CitySelectCount from '@/components/CitySelectCount.vue'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()

onMounted(() => {
  if (weatherStore.weatherList.length === 0) weatherStore.fetchDefaultWeather()
})
</script>

<template>
  <main class="view-page">
    <section class="view-shell">
      <header>
        <p>SELECT HISTORY</p>
        <h1>도시 선택 기록</h1>
        <span>대시보드에서 도시 카드를 선택한 횟수를 확인할 수 있습니다.</span>
      </header>
      <CitySelectCount
        :cities="weatherStore.weatherList"
        :counts="weatherStore.citySelectCount"
        @reset-count="weatherStore.resetCount"
      />
      <RouterLink class="back-link" to="/">메인 대시보드로 돌아가기</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.view-page {
  min-height: calc(100vh - 66px);
  padding: 48px 24px;
  background: linear-gradient(180deg, #f7fbff, #eaf3fa);
}
.view-shell {
  width: min(900px, 100%);
  margin: 0 auto;
}
.view-shell header {
  padding: 4px 2px 10px;
}
.view-shell header p {
  margin: 0 0 8px;
  color: #74baff;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.14em;
}
.view-shell h1 {
  margin: 0 0 8px;
}
.view-shell header span {
  color: #6d8293;
}
.back-link {
  display: inline-block;
  margin-top: 24px;
  color: #176fba;
  font-weight: 800;
  text-decoration: none;
}
</style>
