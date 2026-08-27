<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggle">
    <span class="unit-label">날씨 단위</span>
    <button
      class="unit-button"
      type="button"
      :aria-label="`온도 단위를 ${configStore.unit === 'celsius' ? '화씨' : '섭씨'}로 변경`"
      @click="configStore.toggleUnit"
    >
      <span :class="{ active: configStore.unit === 'celsius' }">°C</span>
      <span :class="{ active: configStore.unit === 'fahrenheit' }">°F</span>
    </button>
  </div>
</template>

<style scoped>
.unit-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 4px;
  color: #6b8295;
  font-size: 12px;
  font-weight: 700;
}

.unit-button {
  display: flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid #c8ddeb;
  border-radius: 10px;
  background: #edf7fe;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.unit-button:hover {
  border-color: #74baff;
}

.unit-button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(23, 111, 186, 0.18);
}

.unit-button span {
  min-width: 30px;
  padding: 5px 7px;
  border-radius: 7px;
  color: #7890a4;
  line-height: 1;
  text-align: center;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.unit-button span.active {
  color: #fff;
  background: #176fba;
  box-shadow: 0 2px 6px rgba(23, 111, 186, 0.22);
}

@media (max-width: 720px) {
  .unit-label {
    display: none;
  }
}

@media (max-width: 560px) {
  .unit-toggle {
    margin-right: 0;
  }

  .unit-button span {
    min-width: 27px;
    padding-inline: 5px;
  }
}
</style>
