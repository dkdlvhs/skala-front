<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="not-found">
    <section>
      <strong>404</strong>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <p>입력한 주소가 올바른지 확인해 주세요.</p>
      <RouterLink to="/">메인으로 돌아가기</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.not-found {
  min-height: calc(100vh - 66px);
  display: grid;
  padding: 24px;
  text-align: center;
  place-items: center;
}
.not-found strong {
  color: #74baff;
  font-size: 72px;
}
.not-found h1 {
  margin: 8px 0;
}
.not-found p {
  color: #6d8293;
}
.not-found a {
  display: inline-block;
  margin-top: 16px;
  padding: 11px 16px;
  border-radius: 10px;
  color: white;
  background: #176fba;
  font-weight: 800;
  text-decoration: none;
}
</style>
