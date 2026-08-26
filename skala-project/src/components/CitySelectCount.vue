<script setup>
defineProps({
  cities: {
    type: Array,
    required: true,
  },
  counts: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['reset-count'])
</script>

<template>
  <section class="count-board">
    <div class="count-heading">
      <div>
        <p class="eyebrow">선택 기록</p>
        <h2>도시별 선택 횟수</h2>
      </div>
      <div class="count-actions">
        <button class="reset-button" type="button" @click="emit('reset-count')">
          횟수 초기화
        </button>
        <span class="total-count">
          총 {{ Object.values(counts).reduce((total, count) => total + count, 0) }}회
        </span>
      </div>
    </div>

    <ul class="count-list">
      <li v-for="city in cities" :key="city.id">
        <span>{{ city.icon }} {{ city.name }}</span>
        <strong>{{ counts[city.id] ?? 0 }}회</strong>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.count-board {
  margin-top: 26px;
  padding: 22px 28px;
  border: 1px solid #dbe8f2;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 8px 24px rgba(43, 75, 105, 0.07);
}
.count-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}
.eyebrow {
  margin: 0 0 5px;
  color: #74baff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.count-heading h2 {
  margin: 0;
  font-size: 18px;
  letter-spacing: -0.03em;
}
.count-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.reset-button {
  padding: 7px 12px;
  border: 1px solid #c8ddeb;
  border-radius: 9px;
  color: #47728f;
  background: #f7fbfe;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}
.reset-button:hover {
  border-color: #73b5e7;
  color: #176fba;
  background: #edf7fe;
  transform: translateY(-1px);
}
.reset-button:focus-visible {
  outline: 3px solid rgba(35, 133, 210, 0.18);
  outline-offset: 2px;
}
.reset-button:active {
  transform: translateY(0);
}
.total-count {
  padding: 7px 12px;
  border-radius: 999px;
  color: #377cad;
  background: #dceefa;
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}
.count-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.count-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 12px;
  color: #526a7f;
  background: #f3f8fc;
  font-size: 13px;
}
.count-list strong {
  color: #176fba;
  font-size: 13px;
}

@media (max-width: 820px) {
  .count-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .count-board {
    padding: 18px;
  }
  .count-heading {
    align-items: flex-start;
    flex-direction: column;
  }
  .count-actions {
    width: 100%;
    justify-content: space-between;
  }
  .count-list {
    grid-template-columns: 1fr;
  }
}
</style>
