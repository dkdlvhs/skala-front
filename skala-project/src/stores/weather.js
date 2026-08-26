import { reactive } from 'vue'
import { defineStore } from 'pinia'
import { weatherList } from '@/data/weather'

export const useWeatherStore = defineStore('weather', () => {
  const citySelectCount = reactive({})
  const increaseCount = (cityId) => {
    citySelectCount[cityId] = (citySelectCount[cityId] ?? 0) + 1
  }
  const resetCount = () => {
    weatherList.forEach((city) => { citySelectCount[city.id] = 0 })
  }
  return { citySelectCount, increaseCount, resetCount }
})
