<template>
  <div>
    <!-- Category Filter -->
    <div class="mb-6 sm:mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
      <div class="filter-scroll justify-start sm:justify-center sm:flex-wrap">
        <button
          @click="selectedCategory = null"
          :class="[
            'px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap',
            selectedCategory === null
              ? 'bg-primary text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          ]"
        >
          All
        </button>
        <button
          v-for="category in props.categories"
          :key="category._id"
          @click="selectedCategory = category._id"
          :class="[
            'px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap',
            selectedCategory === category._id
              ? 'bg-primary text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          ]"
        >
          {{ category.name }}
          <span class="ml-1 opacity-75">({{ category.questionCount }})</span>
        </button>
      </div>
    </div>

    <!-- Search & Pool Filter -->
    <div class="mb-6 sm:mb-8">
      <div class="max-w-3xl mx-auto flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-4">
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search questions..."
            class="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary text-base"
          />
        </div>
        <div>
          <select
            v-model="selectedPool"
            class="block w-full px-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-base"
          >
            <option value="all">All Questions</option>
            <option value="with-explanation">With Explanation</option>
            <option value="without-explanation">Without Explanation</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Questions Grid -->
    <div class="grid gap-4 sm:gap-6">
      <div
        v-for="question in filteredQuestions"
        :key="question._id"
        class="card !p-4 sm:!p-6"
      >
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
          <div>
            <h3 class="text-base sm:text-lg font-heading font-semibold text-gray-900 mb-1.5 leading-snug">
              {{ question.title }}
              <span v-if="question.isMultipleChoice" class="ml-2 text-sm text-blue-600 font-normal">
                (Multiple Answers)
              </span>
            </h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-if="question.category"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                :style="{ backgroundColor: question.category.color + '20', color: question.category.color }"
              >
                {{ question.category.name }}
              </span>
              <span
                v-if="question.isMultipleChoice"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {{ question.correctAnswers.length }} correct answers
              </span>
            </div>
          </div>
          <span
            :class="[
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              question.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
              question.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            ]"
          >
            {{ question.difficulty }}
          </span>
        </div>

        <!-- Voting -->
        <div class="mb-4 flex items-center gap-3">
          <button
            class="inline-flex items-center justify-center rounded-md border px-2 py-1 text-sm transition-colors"
            :class="userVotes[question._id] === 1 ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'"
            @click="onVoteClick(question, 1)"
            aria-label="Upvote"
          >
            ▲
          </button>
          <span class="min-w-[3rem] text-center font-medium" :class="(question.voteScore || 0) >= 0 ? 'text-gray-900' : 'text-gray-700'">
            {{ question.voteScore ?? 0 }}
          </span>
          <button
            class="inline-flex items-center justify-center rounded-md border px-2 py-1 text-sm transition-colors"
            :class="userVotes[question._id] === -1 ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'"
            @click="onVoteClick(question, -1)"
            aria-label="Downvote"
          >
            ▼
          </button>
          <span class="ml-2 text-xs text-gray-500">
            {{ question.upvotes ?? 0 }} up • {{ question.downvotes ?? 0 }} down
          </span>
        </div>

        <div class="mb-4">
          <div class="space-y-2">
            <div
              v-for="(option, index) in question.options"
              :key="index"
              :class="[
                'p-3 rounded-lg border-2',
                question.correctAnswers.includes(index)
                  ? 'border-green-500 bg-green-50 text-green-800'
                  : 'border-gray-200 bg-gray-50'
              ]"
            >
              <span class="font-medium">{{ String.fromCharCode(65 + index) }}.</span>
              {{ option }}
              <span v-if="question.correctAnswers.includes(index)" class="ml-2 text-green-600">✓</span>
            </div>
          </div>
        </div>

        <div v-if="question.explanation" class="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 class="font-medium text-blue-900 mb-2">Explanation:</h4>
          <p class="text-blue-800">{{ question.explanation }}</p>
        </div>

        <div v-if="question.tags && question.tags.length > 0" class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="tag in question.tags"
            :key="tag"
            class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
          >
            {{ tag }}
          </span>
        </div>

        <div v-if="question.references && question.references.length > 0" class="mt-3">
          <h4 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Further reading</h4>
          <ul class="space-y-1">
            <li v-for="ref in question.references" :key="ref.text" class="text-sm">
              <a
                v-if="ref.url"
                :href="ref.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-primary hover:underline break-words"
              >{{ ref.text }}</a>
              <span v-else class="text-gray-600">{{ ref.text }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="!isLoading && filteredQuestions.length === 0" class="text-center py-12">
        <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No Questions Found</h3>
        <p class="text-gray-600">Try adjusting your search or filter criteria.</p>
      </div>
      
      <div v-if="isLoading" class="text-center py-6 text-gray-500">Loading...</div>
      
      <div class="text-center mt-4" v-if="hasMore && !isLoading">
        <button @click="loadMore" class="px-4 py-2 rounded-lg bg-white text-gray-700 border border-gray-200 hover:bg-gray-50">
          Load more
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import type { Question, Category } from '../lib/sanity';
import { fetchQuestions as fetchQuestionsApi, submitVote } from '../lib/data';

// Props from parent component
interface Props {
  categories: Category[];
}

const props = defineProps<Props>();

const selectedCategory = ref<string | null>(null);
const selectedPool = ref<'all' | 'with-explanation' | 'without-explanation'>('all');
const searchQuery = ref('');
const questions = ref<Question[]>([]);
const offset = ref(0);
const limit = 5;
const hasMore = ref(true);
const isLoading = ref(false);
const userVotes = ref<Record<string, 1 | -1 | 0>>({});
const sessionId = ref<string>('');

function loadStoredVotes() {
  try {
    const raw = localStorage.getItem('whetstone:votes');
    userVotes.value = raw ? JSON.parse(raw) : {};
  } catch {
    userVotes.value = {};
  }
}

function persistVotes() {
  try {
    localStorage.setItem('whetstone:votes', JSON.stringify(userVotes.value));
  } catch {}
}

function getOrCreateSessionId(): string {
  try {
    const stored = localStorage.getItem('whetstone:sessionId');
    if (stored) return stored;
    const sid = (globalThis as any).crypto?.randomUUID?.() || `sess_${Math.random().toString(36).slice(2)}${Date.now()}`;
    localStorage.setItem('whetstone:sessionId', sid);
    return sid;
  } catch {
    return `sess_${Date.now()}`;
  }
}

onMounted(() => {
  loadStoredVotes();
  sessionId.value = getOrCreateSessionId();
});

async function onVoteClick(question: Question, targetValue: 1 | -1) {
  const current = userVotes.value[question._id] || 0;
  const next: 1 | -1 | 0 = current === targetValue ? 0 : targetValue;

  // Optimistic update
  applyVoteLocally(question, current, next);
  userVotes.value[question._id] = next;
  persistVotes();

  try {
    await submitVote(question._id, next, sessionId.value);
  } catch {
    // Revert on failure
    applyVoteLocally(question, next, current);
    userVotes.value[question._id] = current;
    persistVotes();
  }
}

function applyVoteLocally(question: Question, prev: 1 | -1 | 0, next: 1 | -1 | 0) {
  const up = question.upvotes ?? 0;
  const down = question.downvotes ?? 0;
  let newUp = up;
  let newDown = down;

  if (prev === 1) newUp -= 1;
  if (prev === -1) newDown -= 1;
  if (next === 1) newUp += 1;
  if (next === -1) newDown += 1;

  question.upvotes = Math.max(0, newUp);
  question.downvotes = Math.max(0, newDown);
  question.voteScore = (question.upvotes || 0) - (question.downvotes || 0);
}

const filteredQuestions = computed(() => {
  let filtered = questions.value;
  
  if (selectedCategory.value) {
    filtered = filtered.filter(q => q.category._id === selectedCategory.value);
  }

  if (selectedPool.value === 'with-explanation') {
    filtered = filtered.filter(q => Boolean(q.explanation && q.explanation.trim()));
  }
  if (selectedPool.value === 'without-explanation') {
    filtered = filtered.filter(q => !q.explanation || !q.explanation.trim());
  }
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(q => 
      q.title.toLowerCase().includes(query) ||
      q.question.toLowerCase().includes(query) ||
      q.options.some(option => option.toLowerCase().includes(query))
    );
  }
  
  return filtered;
});

async function fetchQuestionsPage(reset = false) {
  if (isLoading.value) return;
  isLoading.value = true;
  try {
    const data = await fetchQuestionsApi({
      offset: reset ? 0 : offset.value,
      limit,
      categoryId: selectedCategory.value || undefined,
      search: searchQuery.value.trim() || undefined,
      pool: selectedPool.value,
    });
    if (reset) questions.value = [];
    questions.value = [...questions.value, ...data.items];
    offset.value = (reset ? 0 : offset.value) + data.items.length;
    hasMore.value = data.hasMore;
  } finally {
    isLoading.value = false;
  }
}

function loadMore() {
  fetchQuestionsPage(false);
}

watch([selectedCategory, searchQuery, selectedPool], () => {
  offset.value = 0;
  hasMore.value = true;
  fetchQuestionsPage(true);
});

onMounted(() => {
  fetchQuestionsPage(true);
});
</script>