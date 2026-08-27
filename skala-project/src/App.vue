<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggle from './components/UnitToggle.vue'
</script>

<template>
  <header class="app-header">
    <nav class="navigation" aria-label="주요 메뉴">
      <RouterLink class="brand" to="/">SKALA Weather</RouterLink>
      <div class="navigation-links">
        <RouterLink to="/">대시보드</RouterLink>
        <RouterLink to="/select-count">선택 기록</RouterLink>
        <RouterLink to="/examples">예제</RouterLink>
        <RouterLink to="/about">소개</RouterLink>
        <UnitToggle />
      </div>
    </nav>
  </header>

  <RouterView />
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  min-width: 320px;
  color: #14263d;
  background: #eef5fb;
  font-family: Inter, Pretendard, 'Noto Sans KR', sans-serif;
}
button,
input {
  font: inherit;
}
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid #dbe8f2;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
}
.navigation {
  display: flex;
  width: min(1120px, calc(100% - 48px));
  min-height: 66px;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.navigation a {
  color: #526a7f;
  text-decoration: none;
  font-weight: 700;
}
.navigation .brand {
  color: #176fba;
  font-size: 18px;
  font-weight: 900;
}
.navigation-links {
  display: flex;
  align-items: center;
  gap: 8px;
}
.navigation-links a {
  padding: 9px 13px;
  border-radius: 9px;
  font-size: 14px;
}
.navigation-links a:hover,
.navigation-links a.router-link-exact-active {
  color: #176fba;
  background: #e8f4fc;
}
@media (max-width: 560px) {
  .navigation {
    width: calc(100% - 28px);
  }
  .brand {
    display: none;
  }
  .navigation-links {
    width: 100%;
    justify-content: center;
    gap: 2px;
  }
  .navigation-links a {
    padding-inline: 8px;
    font-size: 13px;
  }
}
</style>
