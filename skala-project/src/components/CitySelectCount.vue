<script setup>
defineProps({
  cities: { type: Array, required: true },
  counts: { type: Object, required: true },
})

defineEmits(['reset-count'])
</script>

<template>
  <section class="count-board">
    <div class="count-heading">
      <div>
        <p>선택 기록</p>
        <h2>도시별 선택 횟수</h2>
      </div>
      <button type="button" @click="$emit('reset-count')">횟수 초기화</button>
    </div>
    <ul>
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
}
.count-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}
.count-heading p {
  margin: 0 0 5px;
  color: #74baff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.count-heading h2 {
  margin: 0;
  font-size: 18px;
}
button {
  padding: 7px 12px;
  border: 1px solid #c8ddeb;
  border-radius: 9px;
  color: #47728f;
  background: #f7fbfe;
  cursor: pointer;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  padding: 11px 13px;
  justify-content: space-between;
  border-radius: 12px;
  color: #526a7f;
  background: #f3f8fc;
}
li strong {
  color: #176fba;
}
@media (max-width: 820px) {
  ul {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  ul {
    grid-template-columns: 1fr;
  }
  .count-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
