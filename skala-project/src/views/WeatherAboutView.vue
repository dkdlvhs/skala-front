<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="simple-page">
    <section>
      <p class="eyebrow">ABOUT</p>
      <h1>SKALA Weather 소개</h1>
      <p>
        전국 주요 도시의 현재 온도, 체감 온도, 습도, 풍속과 강수 확률을 한눈에 확인하는 날씨
        대시보드입니다.
      </p>
      <RouterLink to="/">메인 대시보드로 돌아가기</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.simple-page {
  min-height: calc(100vh - 66px);
  display: grid;
  padding: 24px;
  place-items: center;
}
.simple-page section {
  width: min(620px, 100%);
  padding: 38px;
  border: 1px solid #dbe8f2;
  border-radius: 22px;
  background: white;
  box-shadow: 0 12px 32px rgba(43, 75, 105, 0.08);
}
.eyebrow {
  color: #74baff;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.14em;
}
.simple-page h1 {
  margin-bottom: 12px;
}
.simple-page section > p:not(.eyebrow) {
  color: #647b8e;
  line-height: 1.8;
}
.simple-page a {
  display: inline-block;
  margin-top: 15px;
  color: #176fba;
  font-weight: 800;
  text-decoration: none;
}
</style>
