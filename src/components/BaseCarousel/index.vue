<template>
  <el-card class="w-full h-full !border-0 !shadow-none" body-style="padding:0; height:100%">
    <el-scrollbar ref="scrollbarRef" :height="height" @scroll="onManualScroll" @mouseenter="pauseAutoScroll" @mouseleave="resumeAutoScroll">
      <!-- 顶部插槽（可选） -->
      <slot name="header" />

      <!-- 主要内容 -->
      <div v-if="mode === 'scroll'">
        <slot />
      </div>
      <div v-else ref="marqueeContent">
        <div class="marquee-block">
          <slot />
        </div>
        <div class="marquee-block">
          <slot />
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="!hasContent && !isLoading" class="py-8 flex items-center justify-center text-gray-500">
        <slot name="empty">
          <empty description="暂无数据" />
        </slot>
      </div>

      <!-- 加载中 -->
      <div v-show="isLoading" class="py-4 flex items-center justify-center">
        <slot name="loading">
          <el-icon class="is-loading mr-2">
            <Loading />
          </el-icon>
          正在加载...
        </slot>
      </div>

      <!-- 加载完成 -->
      <div v-if="!hasMore && hasContent && mode === 'scroll'" class="py-6 text-center text-gray-400">
        <slot name="finished">没有更多了</slot>
      </div>

      <!-- sentinel 仅在 scroll 模式下生效 -->
      <div v-if="mode === 'scroll'" ref="sentinelRef" style="height: 1px" />
    </el-scrollbar>
  </el-card>
</template>

<script setup lang="ts">
import { ElScrollbar } from "element-plus";
import { Loading } from "@element-plus/icons-vue";

interface Props {
  hasMore: boolean;
  loadMore?: () => Promise<void> | void;
  height?: string | number;
  threshold?: number;
  immediate?: boolean;
  manualTriggerOffset?: number;
  debounceMs?: number;
  hasContent?: boolean;
  /** 自动滚动的间隔(ms)，0 = 不启用 */
  autoScrollInterval?: number;
  /** 每次自动滚动的像素步长 */
  autoScrollStep?: number;
  /** 模式: scroll = 无限滚动, marquee = 走马灯 */
  mode?: "scroll" | "marquee";
}

const props = withDefaults(defineProps<Props>(), {
  height: "100%",
  threshold: 200,
  immediate: true,
  manualTriggerOffset: 80,
  debounceMs: 150,
  hasContent: true,
  autoScrollInterval: 50,
  autoScrollStep: 1,
  mode: "marquee",
});

const { hasMore } = toRefs(props);

const scrollbarRef = ref<InstanceType<typeof ElScrollbar> | null>(null);
const sentinelRef = ref<HTMLDivElement | null>(null);
const marqueeContent = ref<HTMLDivElement | null>(null);
const observer = ref<IntersectionObserver | null>(null);

const isLoading = ref(false);
const hasContent = computed(() => props.hasContent);

let debounceTimer: number | undefined;
let autoScrollTimer: number | undefined;
let isPaused = false;

function debounce(fn: () => void, delay: number) {
  window.clearTimeout(debounceTimer);
  debounceTimer = window.setTimeout(fn, delay);
}

async function tryLoadMore(_: "observer" | "scroll" | "immediate") {
  if (!hasMore.value || isLoading.value || props.mode !== "scroll") return;
  isLoading.value = true;
  try {
    props.loadMore && (await props.loadMore());
  } finally {
    isLoading.value = false;
  }
}

function onManualScroll({ scrollTop }: { scrollTop: number }) {
  if (props.mode !== "scroll") return;
  const wrap = scrollbarRef.value?.wrapRef;
  if (!wrap) return;

  const { scrollHeight, clientHeight } = wrap;
  const distanceToBottom = scrollHeight - (scrollTop + clientHeight);

  if (distanceToBottom <= props.manualTriggerOffset) {
    debounce(() => tryLoadMore("scroll"), props.debounceMs);
  }
}

function setupObserver() {
  if (props.mode !== "scroll" || !sentinelRef.value) return;
  const root = scrollbarRef.value?.wrapRef || undefined;
  observer.value = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        debounce(() => tryLoadMore("observer"), props.debounceMs);
      }
    },
    {
      root,
      rootMargin: `0px 0px ${props.threshold}px 0px`,
      threshold: 0.01,
    }
  );
  observer.value.observe(sentinelRef.value);
}

function destroyObserver() {
  observer.value?.disconnect();
  observer.value = null;
}

async function ensureImmediateLoad() {
  if (!props.immediate || props.mode !== "scroll") return;
  await nextTick();
  const wrap = scrollbarRef.value?.wrapRef;
  if (!wrap) return;
  const needLoad = wrap.scrollHeight <= wrap.clientHeight + props.threshold;
  if (needLoad) {
    tryLoadMore("immediate");
  }
}

// 自动滚动（支持 scroll / marquee）
function startAutoScroll() {
  if (props.autoScrollInterval <= 0) return;
  stopAutoScroll();

  autoScrollTimer = window.setInterval(() => {
    if (isPaused) return;
    const wrap = scrollbarRef.value?.wrapRef;
    if (!wrap) return;

    wrap.scrollTop += props.autoScrollStep;

    if (props.mode === "scroll") {
      // === scroll 模式到底再回顶部 ===
      if (wrap.scrollTop + wrap.clientHeight >= wrap.scrollHeight - 2) {
        stopAutoScroll();
        setTimeout(() => {
          wrap.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => {
            startAutoScroll();
          }, 1000);
        }, 1000);
      }
    } else if (props.mode === "marquee") {
      // === marquee 模式：无缝循环 ===
      const content = marqueeContent.value;
      if (content && wrap.scrollTop >= content.scrollHeight / 2) {
        wrap.scrollTop = 0; // 重置位置无缝衔接
      }
    }
  }, props.autoScrollInterval);
}

function stopAutoScroll() {
  if (autoScrollTimer) {
    window.clearInterval(autoScrollTimer);
    autoScrollTimer = undefined;
  }
}

function pauseAutoScroll() {
  isPaused = true;
}

function resumeAutoScroll() {
  isPaused = false;
}

onMounted(async () => {
  setupObserver();
  await ensureImmediateLoad();
  startAutoScroll();
});

onBeforeUnmount(() => {
  destroyObserver();
  window.clearTimeout(debounceTimer);
  stopAutoScroll();
});

watch(hasMore, (val) => {
  if (val && props.mode === "scroll") ensureImmediateLoad();
});

function scrollToTop(smooth = true) {
  const wrap = scrollbarRef.value?.wrapRef;
  if (!wrap) return;
  wrap.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
}

function scrollToBottom(smooth = true) {
  const wrap = scrollbarRef.value?.wrapRef;
  if (!wrap) return;
  wrap.scrollTo({ top: wrap.scrollHeight, behavior: smooth ? "smooth" : "auto" });
}

function getWrap() {
  return scrollbarRef.value?.wrapRef ?? null;
}

defineExpose({
  scrollToTop,
  scrollToBottom,
  getWrap,
  pauseAutoScroll,
  resumeAutoScroll,
});
</script>

<style scoped>
.is-loading {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.marquee-block {
  display: block;
}
</style>
