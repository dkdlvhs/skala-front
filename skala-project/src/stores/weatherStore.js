import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { defaultCities } from '@/data/defaultCities'
import { getCurrentWeather, searchLocations } from '@/services/openWeatherApi'
import { getCityImage } from '@/services/pexelsApi'

const SAME_CITY_COORDINATE_RANGE = 0.02
const getCityId = (lat, lon) => `${Number(lat).toFixed(4)}_${Number(lon).toFixed(4)}`

const isSameCity = (city, location, id) =>
  city.id === id ||
  (Math.abs(city.lat - location.lat) < SAME_CITY_COORDINATE_RANGE &&
    Math.abs(city.lon - location.lon) < SAME_CITY_COORDINATE_RANGE)

const getWeatherIcon = (weatherCode) => {
  if (weatherCode >= 200 && weatherCode < 600) return '🌧️'
  if (weatherCode >= 600 && weatherCode < 700) return '🌨️'
  if (weatherCode >= 700 && weatherCode < 800) return '🌫️'
  if (weatherCode === 800) return '☀️'
  return '☁️'
}

const normalizeWeather = (data, location = {}, cityId, image) => {
  const weather = data.weather?.[0] ?? {}
  return {
    id: cityId,
    name: location.name ?? data.name,
    country: location.country ?? data.sys?.country ?? '',
    lat: location.lat ?? data.coord.lat,
    lon: location.lon ?? data.coord.lon,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    status: weather.description ?? '정보 없음',
    icon: getWeatherIcon(weather.id),
    humidity: data.main.humidity,
    wind: data.wind.speed,
    rain: data.rain?.['1h'] ?? 0,
    image,
  }
}

export const useWeatherStore = defineStore('weather', () => {
  const weatherList = ref([])
  const searchResults = ref([])
  const citySelectCount = reactive({})
  const isLoading = ref(false)
  const isSearching = ref(false)
  const error = ref(null)

  async function fetchWeather(location) {
    const id = getCityId(location.lat, location.lon)
    const [weatherData, image] = await Promise.all([
      getCurrentWeather(location.lat, location.lon),
      getCityImage(location.imageQuery ?? `${location.name}`).catch(
        () => null,
      ),
    ])
    const city = normalizeWeather(weatherData, location, id, image)

    const index = weatherList.value.findIndex((item) => isSameCity(item, location, id))
    if (index === -1) weatherList.value.push(city)
    else {
      city.id = weatherList.value[index].id
      weatherList.value[index] = city
    }

    return city
  }

  async function fetchDefaultWeather() {
    isLoading.value = true
    error.value = null
    try {
      await Promise.all(defaultCities.map((city) => fetchWeather(city)))
    } catch (requestError) {
      error.value = requestError.message
    } finally {
      isLoading.value = false
    }
  }

  async function searchCities(query) {
    const keyword = query.trim()
    if (!keyword) {
      searchResults.value = []
      return
    }
    isSearching.value = true
    error.value = null
    try {
      const locations = await searchLocations(keyword)
      searchResults.value = locations.map((location) => ({
        id: getCityId(location.lat, location.lon),
        name: location.local_names?.ko ?? location.name,
        country: location.country,
        imageQuery: `${location.name} ${location.country} city`,
        lat: location.lat,
        lon: location.lon,
      }))
    } catch (requestError) {
      searchResults.value = []
      error.value = requestError.message
    } finally {
      isSearching.value = false
    }
  }

  async function fetchWeatherById(id) {
    const existing = weatherList.value.find((city) => city.id === id)
    if (existing) return existing
    const [lat, lon] = id.split('_').map(Number)
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
    return fetchWeather({ lat, lon })
  }

  function clearSearchResults() {
    searchResults.value = []
  }

  function increaseCount(cityId) {
    citySelectCount[cityId] = (citySelectCount[cityId] ?? 0) + 1
  }

  function resetCount() {
    weatherList.value.forEach((city) => {
      citySelectCount[city.id] = 0
    })
  }

  return {
    weatherList,
    searchResults,
    citySelectCount,
    isLoading,
    isSearching,
    error,
    fetchDefaultWeather,
    fetchWeather,
    fetchWeatherById,
    searchCities,
    clearSearchResults,
    increaseCount,
    resetCount,
  }
})
