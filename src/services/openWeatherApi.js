import axios from 'axios'

const API_BASE_URL = 'https://api.openweathermap.org'
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const openWeatherClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

function requireApiKey() {
  if (!API_KEY) throw new Error('VITE_OPENWEATHER_API_KEY가 설정되지 않았습니다.')
}

async function request(path, params) {
  requireApiKey()
  try {
    const response = await openWeatherClient.get(path, {
      params: { ...params, appid: API_KEY },
    })
    return response.data
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('OpenWeather API 키를 확인해 주세요.', { cause: error })
    }
    if (error.response?.status === 429) {
      throw new Error('OpenWeather API 호출 한도를 초과했습니다.', { cause: error })
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('날씨 요청 시간이 초과되었습니다.', { cause: error })
    }
    throw new Error('날씨 정보를 불러오지 못했습니다.', { cause: error })
  }
}

export function searchLocations(query) {
  return request('/geo/1.0/direct', { q: `${query},KR`, limit: '5' })
}

export function getCurrentWeather(lat, lon) {
  return request('/data/2.5/weather', {
    lat: String(lat),
    lon: String(lon),
    units: 'metric',
    lang: 'kr',
  })
}
