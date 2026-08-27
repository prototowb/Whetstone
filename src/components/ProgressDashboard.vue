<template>
  <div v-if="hasActivity" class="py-12 sm:py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-8 sm:mb-12">
        <h2 class="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-2">
          Your Progress
        </h2>
        <p class="text-gray-600">Keep going — consistency beats intensity.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-3xl mx-auto mb-8">
        <div class="bg-blue-50 rounded-xl p-4 text-center">
          <div class="text-2xl sm:text-3xl font-bold text-blue-600">{{ stats.totalAttempts }}</div>
          <div class="text-xs sm:text-sm text-blue-700 mt-1">Answered</div>
        </div>
        <div class="bg-green-50 rounded-xl p-4 text-center">
          <div class="text-2xl sm:text-3xl font-bold text-green-600">{{ accuracyPct }}%</div>
          <div class="text-xs sm:text-sm text-green-700 mt-1">Accuracy</div>
        </div>
        <div class="bg-amber-50 rounded-xl p-4 text-center">
          <div class="text-2xl sm:text-3xl font-bold text-amber-600">{{ stats.streak }}</div>
          <div class="text-xs sm:text-sm text-amber-700 mt-1">Streak</div>
        </div>
        <div class="bg-purple-50 rounded-xl p-4 text-center">
          <div class="text-2xl sm:text-3xl font-bold text-purple-600">{{ masteredCount }}</div>
          <div class="text-xs sm:text-sm text-purple-700 mt-1">Mastered</div>
        </div>
      </div>

      <!-- Mastery Breakdown Bar -->
      <div class="max-w-xl mx-auto mb-8">
        <div class="flex justify-between text-xs text-gray-500 mb-1.5">
          <span>{{ uniqueCount }} questions attempted</span>
          <span>{{ masteredCount }} mastered</span>
        </div>
        <div class="w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
          <div class="bg-green-500 h-full transition-all" :style="{ width: masteredPct + '%' }" title="Mastered"></div>
          <div class="bg-blue-400 h-full transition-all" :style="{ width: familiarPct + '%' }" title="Familiar"></div>
          <div class="bg-amber-400 h-full transition-all" :style="{ width: learningPct + '%' }" title="Learning"></div>
        </div>
        <div class="flex gap-4 justify-center mt-2 text-xs text-gray-500">
          <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-green-500 inline-block"></span> Mastered</span>
          <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-blue-400 inline-block"></span> Familiar</span>
          <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amber-400 inline-block"></span> Learning</span>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <a v-if="mistakeCount > 0" href="/quiz" class="inline-flex items-center justify-center gap-2 bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-red-600 transition-colors text-sm">
          &#x274c; Review {{ mistakeCount }} Mistakes
        </a>
        <a v-if="unseenCount > 0" href="/quiz" class="inline-flex items-center justify-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm">
          &#x1f195; {{ unseenCount }} Unseen Questions
        </a>
        <button @click="handleReset" class="inline-flex items-center justify-center gap-2 text-gray-500 hover:text-red-500 text-sm transition-colors">
          Reset Progress
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { loadProgress, getLastIncorrectIds, getUnseenIds, resetProgress } from '../lib/progress';
import { fetchQuestions } from '../lib/data';

const stats = ref(loadProgress().stats);
const records = ref(loadProgress().questions);
const mistakeCount = ref(0);
const unseenCount = ref(0);

const hasActivity = computed(() => stats.value.totalAttempts > 0);
const uniqueCount = computed(() => Object.keys(records.value).length);

const accuracyPct = computed(() => {
  if (stats.value.totalAttempts === 0) return 0;
  return Math.round((stats.value.totalCorrect / stats.value.totalAttempts) * 100);
});

// Mastery counts
const masteredCount = computed(() => Object.values(records.value).filter(r => r.mastery === 3).length);
const familiarCount = computed(() => Object.values(records.value).filter(r => r.mastery === 2).length);
const learningCount = computed(() => Object.values(records.value).filter(r => r.mastery === 1).length);

const masteredPct = computed(() => uniqueCount.value ? (masteredCount.value / uniqueCount.value) * 100 : 0);
const familiarPct = computed(() => uniqueCount.value ? (familiarCount.value / uniqueCount.value) * 100 : 0);
const learningPct = computed(() => uniqueCount.value ? (learningCount.value / uniqueCount.value) * 100 : 0);

function refresh() {
  const p = loadProgress();
  stats.value = p.stats;
  records.value = p.questions;
  mistakeCount.value = getLastIncorrectIds().length;
}

onMounted(async () => {
  refresh();
  try {
    const d = await fetchQuestions({ limit: 1000 });
    unseenCount.value = getUnseenIds(d.items.map(q => q._id)).length;
  } catch { /* ignore */ }
});

function handleReset() {
  if (confirm('Reset all your progress data? This cannot be undone.')) {
    resetProgress();
    refresh();
    unseenCount.value = 0;
  }
}
</script>
