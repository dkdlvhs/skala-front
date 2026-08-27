<script setup>
defineProps({
  query: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update-query'])

const sendToParent = (query) => {
  emit('update-query', query)
}
</script>

<template>
  <header class="hero">
    <div>
      <p class="eyebrow">오늘의 날씨</p>
      <h1>어디의 날씨가 궁금하세요?</h1>
      <p class="hero-copy">현재 추가된 도시를 빠르게 찾아보세요.</p>
    </div>
    <div class="hero-weather" aria-hidden="true">☀️</div>
  </header>

  <div class="search-box">
    <span aria-hidden="true">⌕</span>
    <input
      type="search"
      :value="query"
      placeholder="추가된 도시 이름으로 필터링"
      aria-label="도시 카드 필터"
      @input="sendToParent($event.target.value)"
    />
    <button v-if="query" class="clear-button" type="button" @click="emit('update-query', '')">
      초기화
    </button>
  </div>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 36px 42px;
  overflow: hidden;
  border-radius: 28px;
  background: linear-gradient(125deg, #1468c7, #53a9ec);
  color: white;
  box-shadow: 0 20px 45px rgba(27, 91, 151, 0.2);
}
.eyebrow {
  margin: 0 0 8px;
  color: #74baff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.hero .eyebrow {
  color: #d5ecff;
}
.hero h1 {
  margin: 0;
  font-size: clamp(28px, 4vw, 44px);
  letter-spacing: -0.04em;
}
.hero-copy {
  margin: 12px 0 0;
  color: #e4f2ff;
  font-size: 16px;
}
.hero-weather {
  display: grid;
  width: 120px;
  height: 120px;
  place-items: center;
  font-size: 72px;
  filter: drop-shadow(0 10px 14px rgba(31, 90, 142, 0.25));
}
.search-box {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(680px, calc(100% - 48px));
  margin: -25px auto 12px;
  padding: 0 20px;
  position: relative;
  border: 1px solid rgba(35, 105, 168, 0.12);
  border-radius: 16px;
  background: white;
  box-shadow: 0 12px 32px rgba(37, 78, 118, 0.13);
}
.search-box > span {
  color: #5294ce;
  font-size: 27px;
  transform: rotate(-20deg);
}
.search-box input {
  width: 100%;
  height: 56px;
  border: 0;
  outline: 0;
  color: #162c43;
  background: transparent;
  font-size: 15px;
}
.search-box input::placeholder {
  color: #91a2b2;
}
.clear-button {
  padding: 7px 10px;
  border: 0;
  border-radius: 8px;
  color: #4d789e;
  background: #edf5fb;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}
.search-box + * {
  margin-top: 42px;
}

@media (max-width: 560px) {
  .hero {
    padding: 28px 24px 52px;
  }
  .hero-weather {
    display: none;
  }
  .hero-copy {
    font-size: 14px;
  }
  .search-box {
    width: calc(100% - 24px);
    margin-bottom: 38px;
  }
}
</style>
