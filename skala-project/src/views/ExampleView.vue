<script setup>
import { RouterLink } from 'vue-router'

const examples = [
  {
    step: 'STEP 01',
    title: 'Weather Mockup',
    description: '하나의 컴포넌트에서 기본 날씨 화면과 선택 기능을 구현한 초기 버전입니다.',
    routeName: 'weather-mockup',
  },
  {
    step: 'STEP 02',
    title: 'Composition API',
    description: 'ref, reactive, computed, watch를 활용해 반응형 로직을 구성한 버전입니다.',
    routeName: 'weather-composition',
  },
  {
    step: 'STEP 03',
    title: 'Component Split',
    description: '화면을 역할별 자식 컴포넌트로 분리하고 props와 emit으로 연결한 버전입니다.',
    routeName: 'weather-component-split',
  },
]
</script>

<template>
  <main class="example-page">
    <section class="example-shell">
      <header class="example-header">
        <p>IMPLEMENTATION HISTORY</p>
        <h1>날씨 대시보드 예제</h1>
        <span>프로젝트가 발전해 온 단계별 컴포넌트를 확인해 보세요.</span>
      </header>

      <ol class="example-grid">
        <li v-for="example in examples" :key="example.routeName" class="example-card">
          <span class="step">{{ example.step }}</span>
          <h2>{{ example.title }}</h2>
          <p>{{ example.description }}</p>
          <RouterLink :to="{ name: example.routeName }">
            예제 보기 <span aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ol>
    </section>
  </main>
</template>

<style scoped>
.example-page {
  min-height: calc(100vh - 66px);
  padding: 64px 24px;
  background: radial-gradient(circle at 85% 0%, rgba(120, 193, 255, 0.28), transparent 30%), linear-gradient(180deg, #f7fbff, #eaf3fa);
}

.example-shell {
  width: min(1120px, 100%);
  margin: 0 auto;
}

.example-header {
  max-width: 650px;
  margin-bottom: 36px;
}

.example-header p,
.example-header h1 {
  margin: 0;
}

.example-header p {
  margin-bottom: 10px;
  color: #176fba;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.14em;
}

.example-header h1 {
  margin-bottom: 12px;
  color: #14263d;
  font-size: clamp(30px, 5vw, 44px);
}

.example-header > span {
  color: #647b8e;
  line-height: 1.7;
}

.example-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.example-card {
  display: flex;
  min-height: 260px;
  padding: 28px;
  flex-direction: column;
  border: 1px solid #dbe8f2;
  border-radius: 21px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 10px 28px rgba(43, 75, 105, 0.08);
}

.step {
  color: #74baff;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.12em;
}

.example-card h2 {
  margin: 18px 0 10px;
  color: #173b61;
  font-size: 22px;
}

.example-card p {
  margin: 0 0 24px;
  color: #647b8e;
  line-height: 1.7;
}

.example-card a {
  display: flex;
  margin-top: auto;
  padding-top: 18px;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #e5eef5;
  color: #176fba;
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
}

.example-card a:hover {
  color: #0d5592;
}

@media (max-width: 820px) {
  .example-grid { grid-template-columns: 1fr; }
  .example-card { min-height: 220px; }
}

@media (max-width: 560px) {
  .example-page { padding: 40px 14px; }
}
</style>
