# SKALA Weather Dashboard

Vue 3 Composition API와 Vue Router를 활용하여 전국 주요 도시의 날씨를 조회하는 SPA(Single Page Application)입니다. 도시 검색과 카드 선택, 상세 기상관측 조회, 도시별 선택 횟수 확인 기능을 제공합니다.

## 실행 방법

```sh
npm install
npm run dev
```

프로덕션 빌드는 다음 명령으로 확인할 수 있습니다.

```sh
npm run build
```

## 주요 구현 내용

### 1. Vue Router와 지연 로딩

모든 View 컴포넌트는 동적 `import()`를 사용해 해당 경로에 접근할 때 로드되도록 구성했습니다.

```js
{
  path: '/',
  name: 'home',
  component: () => import('@/views/WeatherHomeView.vue'),
}
```

정의되지 않은 주소는 Catch-all Route가 처리하며 `NotFoundView`를 표시합니다. Catch-all Route는 다른 경로보다 먼저 일치하지 않도록 라우트 배열의 마지막에 배치했습니다.

```js
{
  path: '/:pathMatch(.*)*',
  name: 'not-found',
  component: () => import('@/views/NotFoundView.vue'),
}
```

### 2. 라우팅 경로

| 경로 | View | 역할 |
| --- | --- | --- |
| `/` | `WeatherHomeView` | 도시 검색, 날씨 카드 목록 및 도시 선택 |
| `/weather/:cityId` | `WeatherDetailView` | 도시 ID에 해당하는 상세 기상관측 정보 표시 |
| `/select-count` | `SelectCountView` | 도시별 카드 선택 횟수 확인 및 초기화 |
| `/about` | `WeatherAboutView` | 서비스 소개와 메인 이동 링크 제공 |
| `/:pathMatch(.*)*` | `NotFoundView` | 존재하지 않는 경로의 404 안내 |

### 3. 공통 애플리케이션 레이아웃

`App.vue`는 페이지별 콘텐츠를 직접 포함하지 않고 전체 화면에서 사용하는 Navigation Bar와 `RouterView`를 담당합니다.

```vue
<nav>
  <RouterLink to="/">대시보드</RouterLink>
  <RouterLink to="/select-count">선택 기록</RouterLink>
  <RouterLink to="/about">소개</RouterLink>
</nav>

<RouterView />
```

현재 경로와 일치하는 메뉴에는 Vue Router가 제공하는 `router-link-exact-active` 클래스를 이용해 활성 스타일을 적용했습니다.

### 4. 메인 날씨 대시보드

기존 `WeatherParent`가 담당하던 기능을 `/` 경로의 `WeatherHomeView`로 옮겼습니다.

- 도시 이름 검색 및 검색 결과 필터링
- 날씨 지표 접기/펼치기
- 도시 카드 선택과 선택 상태 강조
- 선택한 도시의 날씨에 따른 배경 변경
- 도시 선택 횟수 증가
- 상세보기 버튼을 통한 상세 페이지 이동

상세보기 버튼을 누르면 기존 `window.alert()` 대신 Programmatic Navigation으로 이동합니다. 이름 기반 라우팅을 사용하여 URL 문자열에 직접 의존하지 않도록 했습니다.

```js
const showDetail = (city) => {
  router.push({
    name: 'weather-detail',
    params: { cityId: city.id },
  })
}
```

`WeatherCard`의 상세보기 버튼에는 `.stop`을 적용하여 상세보기 클릭이 카드 선택 이벤트로 전파되지 않도록 했습니다.

### 5. 동적 경로를 이용한 상세 페이지

상세 페이지는 `/weather/:cityId` 형태의 동적 경로를 사용합니다. 컴포넌트가 Mount될 때 `route.params.cityId`와 Mock Data의 도시 ID를 비교하여 표시할 도시 객체를 선택합니다.

```js
const route = useRoute()
const city = ref(null)

onMounted(() => {
  city.value = weatherList.find(
    (item) => item.id === route.params.cityId,
  ) ?? null
})
```

일치하는 도시가 있으면 현재 온도, 체감 온도, 날씨 상태, 습도, 풍속, 강수 확률을 표시합니다. 존재하지 않는 도시 ID라면 안내 문구와 메인 이동 링크를 보여줍니다.

### 6. Mock Data 공용화

도시 날씨 데이터는 `src/data/weather.js`에서 관리합니다. 홈과 상세 페이지가 동일한 데이터를 가져다 사용하므로 데이터 중복을 제거했습니다.

```text
src/data/weather.js
```

각 도시 객체는 다음 정보를 가집니다.

```js
{
  id: 'city_01',
  name: '서울',
  region: '서울특별시',
  temp: 28,
  feelsLike: 30,
  status: '맑음',
  icon: '☀️',
  humidity: 42,
  wind: 2.1,
  rain: 10,
}
```

### 7. 추가 View: 도시 선택 기록

추가 View는 `SelectCountView`로 구현하고 `/select-count` 경로에 연결했습니다. 메인 화면에서 도시 카드를 누를 때마다 해당 도시의 선택 횟수가 증가하며, 선택 기록 페이지에서 전체 기록과 총 선택 횟수를 확인하거나 초기화할 수 있습니다.

페이지가 바뀌어도 선택 기록을 공유할 수 있도록 Pinia의 `weather` Store에서 상태를 관리합니다.

```js
export const useWeatherStore = defineStore('weather', () => {
  const citySelectCount = reactive({})

  const increaseCount = (cityId) => {
    citySelectCount[cityId] = (citySelectCount[cityId] ?? 0) + 1
  }

  return { citySelectCount, increaseCount, resetCount }
})
```

`SelectCountView`는 기존 `CitySelectCount` 컴포넌트를 재사용하여 표시와 초기화 이벤트 처리를 담당합니다.

### 8. 프로젝트 구조

```text
src/
├── components/
│   ├── BaseDashBoardCard.vue
│   ├── CitySelectCount.vue
│   ├── SearchBar.vue
│   └── WeatherCard.vue
├── data/
│   └── weather.js
├── router/
│   └── index.js
├── stores/
│   └── weather.js
├── views/
│   ├── NotFoundView.vue
│   ├── SelectCountView.vue
│   ├── WeatherAboutView.vue
│   ├── WeatherDetailView.vue
│   └── WeatherHomeView.vue
├── App.vue
└── main.js
```

## 이전 단계별 학습 내용

아래 내용은 현재 라우팅 구조로 확장하기 전 배열 렌더링, Composition API, 컴포넌트 분리를 단계별로 학습하며 정리한 기록입니다.

### Weather Mockup

#### 기본 과제 구현

##### 1. 배열 렌더링(v-for)

`weatherList`의 각 도시를 카드로 출력하고, `id`를 고유한 `key`로 사용했습니다.

```vue
<li v-for="city in weatherList" :key="city.id">
  {{ city.name }} / {{ city.temp }}° / {{ city.status }}
</li>
```
`v-for`의 `city`는 `weatherList` 배열 내부의 각 객체를 가리키므로 `city.name`, `city.temp`처럼 직접 속성에 접근할 수 있었습니다.

##### 2. 조건부 렌더링(v-if)

`v-if`를 이용해서 각 도시의 라벨을 조건별로 표시했습니다.
(`city.temp` >= 28 : 더움 / 28 > `city.temp` >= 24 : 선선함, `city.temp` <24 :쌀쌀함)

```vue
<span v-if="city.temp >= 28" class="temperature-label hot">더움 (28도 이상)</span>
<span v-else-if="city.temp >= 24" class="temperature-label cool">선선함 (24도 이상)</span>
<span v-else class="temperature-label cool">쌀쌀함 (24도 미만)</span>
```

##### 3. 양방향 바인딩 및 한글 처리 (:value, @input)

한글은 IME 조합 입력을 사용하기 때문에 v-model 사용 시 글자가 조합되는 동안에는 값이 즉시 반영되지 않고, 조합이 완료된 뒤 모델 값이 갱신될 수 있습니다. 이를 해결하기 위해 :value로 값을 바인딩하고 @input 이벤트에서 직접 입력값을 갱신하여 한글 조합 중에도 화면에 즉시 반영되도록 했습니다.

```vue
<input
  :value="searchText"
  @input="searchText = $event.target.value"
/>

<strong>{{ searchText || '입력 대기 중' }}</strong>
```

##### 4. 이벤트 및 수식어

상세보기 버튼에는 `.stop` 이벤트 수식어를 사용하여 버튼 클릭이 카드 클릭 이벤트로 전파되지 않도록 했습니다.

```vue
<li @click="selectCity(city)">
  <button @click.stop="showDetail(city)">상세보기</button>
</li>
```

`showDetail`은 선택한 도시 객체를 전달받아 브라우저 알림을 출력하도록 했습니다.

```js
const showDetail = (city) => {
  alert(`${city.name}의 현재 날씨는 [${city.status}] 상태입니다.`)
}
```

#### 추가로 적용한 Vue 디렉티브

##### `v-show` — 날씨 지표 접기/펼치기

습도·바람·강수확률 영역을 버튼으로 숨기거나 다시 표시하도록 했습니다. `v-show`는 요소를 DOM에서 제거하지 않고 CSS의 `display`만 바꾸므로 자주 전환하는 UI에 적합하다는 개념을 배웠습니다.

```vue
<button @click="showWeatherInfo = !showWeatherInfo">
  날씨 지표 {{ showWeatherInfo ? '접기' : '펼치기' }}
</button>

<dl v-show="showWeatherInfo">
  <!-- 습도, 바람, 강수확률 -->
</dl>
```

##### `v-text` — 텍스트 콘텐츠 바인딩

텍스트 보간법({{ }}) 대신 `v-text`로 입력 중인 도시명을 출력합니다. 두 방식 모두 반응형 데이터가 변경되면 화면이 즉시 갱신됩니다.

```vue
<strong v-text="searchText || '입력 대기 중'"></strong>
```

##### `:class` — 선택 상태에 따른 클래스 바인딩

:class를 사용하여 선택된 카드에 selected 클래스를 동적으로 바인딩합니다. selected 클래스가 적용된 weather-card에는 CSS로 테두리를 추가하여, 현재 어떤 카드가 선택되었는지 시각적으로 강조했습니다.

```vue
<li :class="{ selected: selectedCity?.id === city.id }">
```

##### `@keydown.enter` — 키보드 이벤트 수식어

마우스뿐 아니라 키보드 Enter 키로도 도시를 선택할 수 있도록 했습니다.
`tabindex`를 지정하여 tab을 통해 각 카드 및 버튼을 이동가능하고 현재 위치의 카드에서 enter를 누르면 도시를 선택할 수 있습니다.

```vue
<li tabindex="0" @keydown.enter="selectCity(city)">
```

### Weather Composition

기존 Weather Mockup 화면에 Composition API의 `ref`, `reactive`, `computed`, `watch`, `watchEffect`를 추가로 적용했습니다.

#### 1. 반응형 상태 관리 (ref, reactive)

검색어와 선택된 도시는 하나의 값을 관리하기 때문에 `ref`를 사용했고, 날씨 목록도 반응형 배열로 선언했습니다.

```js
const searchText = ref('')
const selectedCity = ref(null)

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '부산', temp: 26, status: '흐림' },
  { id: 'city_03', name: '수원', temp: 23, status: '구름 조금' },
])
```

#### 2. 검색 도시 목록 계산 (computed)

`filteredWeatherList`는 전체 날씨 목록에서 도시 이름에 검색어가 포함된 데이터만 반환합니다. 검색어나 날씨 목록이 바뀔 때만 다시 계산되며, 그 외에는 기존 계산 결과를 재사용합니다.

```js
const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) =>
    city.name.includes(searchText.value),
  )
})
```

검색어가 빈 문자열일 때 `includes('')`의 결과는 항상 `true`이기 때문에 별도의 조건문 없이 전체 도시가 표시됩니다.

#### 3. 반응형 변수 변화 감시 (watch, watchEffect)

##### 선택된 도시 감시 (watch)

`watch`로 `selectedCity`의 변경 전 값과 변경 후 값을 받아서 어떤 도시로 선택이 변경되었는지 콘솔에 출력했습니다.

```js
watch(selectedCity, (newValue, oldValue) => {
  console.log(
    `선택된 도시가 ${oldValue != null ? oldValue.name : null}에서 ${newValue.name}로 변경되었습니다.`,
  )
})
```

처음에는 이전에 선택된 도시가 없기 때문에 `oldValue`가 `null`인지 먼저 확인했습니다.

##### 검색어 변화 감시 (watchEffect)

`watchEffect` 내부에서 `searchText.value`를 사용하면 Vue가 해당 값을 자동으로 추적합니다. 따라서 검색창에 글자를 입력할 때마다 현재 검색어가 콘솔에 출력됩니다.

```js
watchEffect(() => {
  console.log(`현재 검색어 : ${searchText.value}`)
})
```

`watch`는 감시할 대상을 직접 지정하고 이전 값과 새로운 값을 사용할 수 있고, `watchEffect`는 함수 안에서 사용한 반응형 값을 자동으로 감시한다는 차이가 있었습니다.

#### 4. 검색 결과 표시

화면에는 원본 배열 대신 `filteredWeatherList`를 `v-for`로 출력했습니다.

```vue
<ul class="weather-grid">
  <li v-for="city in filteredWeatherList" :key="city.id">
    {{ city.name }}
  </li>
</ul>
```
```vue
<p v-if="filteredWeatherList.length === 0">
  검색 결과가 없습니다.
</p>
```

- 검색어가 비어 있으면 원본 날씨 데이터 전체가 표시됩니다.
- 검색어와 일치하는 도시가 있으면 해당 도시 카드만 표시됩니다.
- 검색 결과 배열의 길이가 0이면 안내 문구를 표시합니다.



#### 5. 추가로 구현한 반응형 기능

##### 도시별 카드 선택 횟수

추가로 도시별 선택 횟수는 도시 ID가 객체의 속성으로 계속 추가되는 형태이기 때문에 `reactive`를 사용했습니다.

```js
const citySelectCount = reactive({})

const selectCity = (city) => {
  selectedCity.value = city
  citySelectCount[city.id] = (citySelectCount[city.id] ?? 0) + 1
}
```

카드를 선택할 때마다 해당 도시의 선택 횟수가 1씩 증가하고, 각 카드에서 현재 선택 횟수를 확인할 수 있습니다.

각 도시 카드를 선택한 횟수를 `citySelectCount`에 저장했습니다. 객체의 key는 도시 ID이고 value는 선택 횟수입니다.

```vue
<p>선택 횟수: {{ citySelectCount[city.id] ?? 0 }}회</p>
```

아직 선택하지 않은 도시는 값이 없으므로 null 병합 연산자 `??`를 사용하여 0회로 표시했습니다.

##### 선택한 도시의 날씨에 따른 배경 변경

선택된 도시의 날씨 상태를 바탕으로 화면에 적용할 배경 클래스 이름을 `computed`로 계산했습니다.

```js
const weatherBackground = computed(() => {
  if (!selectedCity.value) return 'default'

  switch (selectedCity.value.status) {
    case '맑음':
      return 'sunny'
    case '흐림':
      return 'cloudy'
    case '비':
      return 'rainy'
    default:
      return 'default'
  }
})
```

계산된 클래스는 최상위 영역에 바인딩했습니다.

```vue
<main class="weather-page" :class="weatherBackground">
```

맑은 도시를 선택하면 밝은 노란색, 흐린 도시는 회색, 비가 오는 도시는 푸른색 계열로 배경이 변경되어 선택 결과를 시각적으로 확인할 수 있습니다.

### Weather Component

#### 1. 컴포넌트 역할 분리

화면을 다음과 같이 나누었습니다.

- `WeatherParent.vue`: 반응형 상태와 주요 로직 관리
- `BaseDashBoardCard.vue`: `<slot>`을 이용해 부모가 전달한 내용 표시
- `SearchBar.vue`: 검색어를 입력받고 부모에게 전달
- `WeatherCard.vue`: 도시 한 개의 날씨 정보 표시
- `CitySelectCount.vue`: 도시별 선택 횟수 표시 및 초기화 요청


#### 2. slot을 이용한 공통 구조 사용

`BaseDashBoardCard`는 내부에 어떤 내용이 들어올지 직접 결정하지 않고 `<slot>` 위치에 부모가 작성한 내용을 표시합니다.

```vue
<!-- BaseDashBoardCard.vue -->
<template>
  <div>
    <slot />
  </div>
</template>
```

부모에서는 같은 컴포넌트 안에 검색 영역과 날씨 목록처럼 서로 다른 내용을 전달할 수 있습니다.

```vue
<BaseDashBoardCard>
  <SearchBar
    :query="searchText"
    @update-query="handleSearchQuery"
  />
</BaseDashBoardCard>

<BaseDashBoardCard>
  <ul class="weather-grid">
    <!-- WeatherCard 목록 -->
  </ul>
</BaseDashBoardCard>
```

이를 통해 `slot`은 자식 컴포넌트의 고정된 위치에 부모가 원하는 내용을 삽입할 때 사용할 수 있다는 점을 학습했습니다. 

그러나 이번 실습에서는 slot을 잘 활용했다고는 생각하지 않았습니다. BaseDashBoardCard에 slot을 이용한 활용이 많지 않아서 정확히 어떤 경우에 slot이 주로 활용되는지 궁금해졌습니다.


#### 3. props를 이용한 부모에서 자식으로의 데이터 전달

##### 검색어 전달

부모가 관리하는 `searchText`를 `query`라는 prop으로 `SearchBar`에 전달했습니다.

```vue
<SearchBar
  :query="searchText"
  @update-query="handleSearchQuery"
/>
```

자식에서는 `defineProps`로 전달받을 값의 타입과 기본값을 선언했습니다.

```js
defineProps({
  query: {
    type: String,
    default: '',
  },
})
```

##### 날씨 카드 데이터 전달

부모가 `v-for`를 수행하고, 각 도시 객체와 화면 상태를 `WeatherCard`에 전달했습니다.

```vue
<WeatherCard
  v-for="city in filteredWeatherList"
  :key="city.id"
  :city="city"
  :selected="selectedCity?.id === city.id"
  :show-weather-info="showWeatherInfo"
  @select-card="selectCity"
  @click-detail="showDetail"
/>
```

`WeatherCard`는 전달받은 값을 이용해 화면을 표시할 뿐, `selectedCity`나 `showWeatherInfo`를 직접 변경하지 않습니다. 이를 통해 상태를 소유한 컴포넌트와 상태를 표현하는 컴포넌트의 역할을 구분했습니다.

#### 4. emits를 이용한 자식에서 부모로의 이벤트 전달

`props`가 부모에서 자식으로 데이터를 전달한다면, `emits`는 자식에서 발생한 사용자 동작을 부모에게 전달합니다.

##### 검색어 변경 이벤트

`SearchBar`는 input에서 발생한 실제 입력값인 `$event.target.value`를 부모에게 전달합니다.

```vue
<input
  :value="query"
  @input="sendToParent($event.target.value)"
/>
```

```js
const sendToParent = (query) => {
  emit('update-query', query)
}
```

부모는 `update-query` 이벤트를 받아 자신이 소유한 `searchText`를 변경합니다.

```js
const handleSearchQuery = (query) => {
  searchText.value = query
}
```

처음에는 기존 prop인 `query`를 그대로 emit하여 새 입력값이 전달되지 않았습니다. 이벤트 객체의 `target.value`를 전달해야 현재 입력값이 부모에 반영된다는 점을 확인했습니다.

##### 카드 선택과 상세보기 이벤트

`WeatherCard`는 카드 선택과 상세보기 버튼 클릭을 서로 다른 이벤트로 전달합니다.

```vue
<li @click="emit('select-card', city)">
  <button @click.stop="emit('click-detail', city)">
    상세보기
  </button>
</li>
```

상세보기 버튼에는 `.stop`을 사용했기 때문에 버튼을 클릭해도 카드의 `select-card` 이벤트가 함께 발생하지 않습니다.

#### 5. 추가 Component - 선택 횟수 컴포넌트와 상태 초기화

도시별 선택 횟수를 카드에서 분리하여 `CitySelectCount`에서 한 번에 확인할 수 있도록 했습니다.

```vue
<CitySelectCount
  :cities="weatherList"
  :counts="citySelectCount"
  @reset-count="resetCount"
/>
```

`CitySelectCount`는 도시 목록과 횟수 객체를 props로 받아 표시하고, 초기화 버튼이 눌리면 상태를 직접 변경하지 않고 부모에게 이벤트만 전달합니다.

```vue
<button type="button" @click="emit('reset-count')">
  횟수 초기화
</button>
```

실제 초기화는 `citySelectCount`를 소유한 부모에서 처리합니다.

```js
const resetCount = () => {
  weatherList.value.forEach((city) => {
    citySelectCount[city.id] = 0
  })
}
```

`citySelectCount`는 `reactive`로 만든 객체이므로 객체 자체를 새 객체로 교체하지 않고, 기존 객체의 각 속성을 `0`으로 변경했습니다. 이를 통해 반응형 객체의 참조를 유지하면서 값을 갱신할 수 있었습니다.
