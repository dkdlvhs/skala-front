<script setup>
import { ref } from 'vue'
import { ElAutocomplete, ElEmpty } from 'element-plus'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()
const query = ref('')
const hasSearched = ref(false)

const emit = defineEmits(['select-location'])

const fetchCitySuggestions = async (queryString, callback) => {
  if (!queryString.trim()) {
    callback([])
    return
  }

  await weatherStore.searchCities(queryString)
  hasSearched.value = true
  callback(weatherStore.searchResults.map((location) => ({ ...location, value: location.name })))
}
</script>

<template>
  <section class="add-panel">
    <p class="guide">OpenWeather에서 추가할 도시를 검색합니다.</p>
    <ElAutocomplete
      v-model="query"
      class="city-autocomplete"
      :fetch-suggestions="fetchCitySuggestions"
      :debounce="400"
      :trigger-on-focus="false"
      placeholder="추가할 도시 이름을 입력하세요"
      clearable
      autofocus
      @input="hasSearched = false"
      @select="emit('select-location', $event)"
    >
      <template #default="{ item }">
        <div class="suggestion-item">
          <span><strong>{{ item.name }}</strong><small>{{ item.country }}</small></span>
          <span class="add-label">추가</span>
        </div>
      </template>
    </ElAutocomplete>

    <p v-if="weatherStore.error && query" class="feedback error">{{ weatherStore.error }}</p>
    <ElEmpty
      v-else-if="hasSearched && weatherStore.searchResults.length === 0"
      :image-size="70"
      description="검색된 도시가 없습니다."
    />
  </section>
</template>

<style scoped>
.add-panel {
  padding-bottom: 8px;
}
.guide { margin: 0 0 14px; color: #647b8e; font-size: 14px; }
.city-autocomplete { width: 100%; }
.suggestion-item { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 16px; }
.suggestion-item > span:first-child { display: flex; flex-direction: column; line-height: 1.35; }
.suggestion-item small { color: #8091a0; }
.feedback {
  margin: 14px 2px 0;
  color: #7890a4;
  font-size: 13px;
}
.feedback.error {
  color: #d0524d;
}
.add-label {
  color: #176fba;
  font-size: 12px;
  font-weight: 800;
}
</style>
