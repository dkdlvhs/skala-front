// stores/configStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConfigStore = defineStore('config', () => {
  // state
  const unit = ref('celsius')

  // getter
  const temperatureUnit = computed(() => {
    return unit.value === 'celsius' ? '°C' : '°F'
  })

  // action
  function toggleUnit() {
    unit.value = unit.value === 'celsius'
      ? 'fahrenheit'
      : 'celsius'
  }

  // 섭씨 → 현재 설정 단위
  function convertTemperature(temp) {
    if (unit.value === 'celsius') {
      return Math.round(temp)
    }

    return Math.round((temp * 9) / 5 + 32)
  }

  return {
    unit,
    temperatureUnit,
    toggleUnit,
    convertTemperature
  }
})