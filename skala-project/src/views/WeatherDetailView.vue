<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { weatherList } from '@/data/weather'

const route = useRoute()
const city = ref(null)

onMounted(() => {
  city.value = weatherList.find((item) => item.id === route.params.cityId) ?? null
})
</script>

<template>
  <main class="view-page">
    <article v-if="city" class="content-card">
      <div class="title-row">
        <span>{{ city.icon }}</span>
        <div><p>{{ city.region }}</p><h1>{{ city.name }} 상세 기상관측</h1></div>
      </div>
      <dl class="detail-grid">
        <div><dt>현재 온도</dt><dd>{{ city.temp }}°</dd></div>
        <div><dt>체감 온도</dt><dd>{{ city.feelsLike }}°</dd></div>
        <div><dt>날씨 상태</dt><dd>{{ city.status }}</dd></div>
        <div><dt>습도</dt><dd>{{ city.humidity }}%</dd></div>
        <div><dt>풍속</dt><dd>{{ city.wind }}m/s</dd></div>
        <div><dt>강수 확률</dt><dd>{{ city.rain }}%</dd></div>
      </dl>
      <RouterLink class="back-link" to="/">메인 대시보드로 돌아가기</RouterLink>
    </article>
    <article v-else class="content-card">
      <h1>도시 정보를 찾을 수 없습니다.</h1>
      <RouterLink class="back-link" to="/">메인으로 돌아가기</RouterLink>
    </article>
  </main>
</template>

<style scoped>
.view-page { min-height: calc(100vh - 66px); padding: 48px 24px; }
.content-card { width: min(760px, 100%); margin: 0 auto; padding: 34px; border: 1px solid #dbe8f2; border-radius: 22px; background: white; box-shadow: 0 12px 32px rgba(43,75,105,.08); }
.title-row { display: flex; align-items: center; gap: 18px; }.title-row > span { font-size: 56px; }.title-row p { margin: 0; color: #8091a0; }.title-row h1 { margin: 4px 0 0; }
.detail-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin: 32px 0; }.detail-grid div { padding: 18px; border-radius: 14px; background: #f3f8fc; }.detail-grid dt { color: #8091a0; font-size: 13px; }.detail-grid dd { margin: 7px 0 0; color: #176fba; font-size: 20px; font-weight: 800; }
.back-link { display: inline-block; color: #176fba; font-weight: 800; text-decoration: none; }
@media (max-width: 560px) { .detail-grid { grid-template-columns: repeat(2,1fr); } }
</style>
