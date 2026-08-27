import axios from 'axios'

const API_KEY = import.meta.env.VITE_PEXELS_API_KEY
const imageCache = new Map()
const pexelsClient = axios.create({
  baseURL: 'https://api.pexels.com/v1',
  timeout: 10000,
  headers: {
    Authorization: API_KEY,
  },
})

export async function getCityImage(query) {
  if (!API_KEY) throw new Error('VITE_PEXELS_API_KEY가 설정되지 않았습니다.')
  if (imageCache.has(query)) return imageCache.get(query)

  try {
    const response = await pexelsClient.get('/search', {
      params: {
        query,
        per_page: 1,
        orientation: 'landscape',
        locale: 'ko-KR',
      },
    })
    const photo = response.data.photos?.[0]
    if (!photo) return null

    const image = {
      id: photo.id,
      url: photo.src.landscape,
      alt: photo.alt ?? `${query}`,
      photographerName: photo.photographer,
      photographerUrl: photo.photographer_url,
      pexelsUrl: photo.url,
    }
    imageCache.set(query, image)
    return image
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Pexels API 키를 확인해 주세요.', { cause: error })
    }
    if (error.response?.status === 429) {
      throw new Error('Pexels API 호출 한도를 초과했습니다.', { cause: error })
    }
    throw new Error('도시 이미지를 불러오지 못했습니다.', { cause: error })
  }
}
