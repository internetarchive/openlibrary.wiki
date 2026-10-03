<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";

// --- Types matching the GitHub search/issues response we use ---
interface GitHubAssignee {
  login: string;
  avatar_url: string;
}
interface GitHubIssue {
  number: number;
  title: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  comments: number;
  assignee: GitHubAssignee | null;
}
interface SearchResponse {
  total_count: number;
  items: GitHubIssue[];
}

// --- Configuration ---
// Two views, each with its own GitHub search query:
//  * open     -> unassigned issues flagged "Needs: Help" (the newcomer default)
//  * progress -> issues that already have an assignee (in-progress work)
// The "Good First Issue" label is required in both. The "Needs: Help" label is
// only required for the open view; in-progress drops it (see checkbox toggle).
const REPO = "internetarchive/openlibrary";
const PER_PAGE = 100;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const CACHE_PREFIX = "ol-wiki-gfi";

// Query fragments, encoded to match GitHub's web search URL style
// (colons as %3A, spaces as +, quotes as %22).
const REPO_Q = `repo%3A${REPO.replace("/", "%2F")}`;
const API_BASE = `${REPO_Q}+is%3Aissue+is%3Aopen`;
const LBL_GFI = "label%3A%22Good+First+Issue%22";
const LBL_HELP = "label%3A%22Needs%3A+Help%22";
const NO_ASSIGNEE = "no%3Aassignee";
const HAS_ASSIGNEE = "assignee%3A*"; // GitHub search qualifier for "has any assignee"

// The broad "all open Good First Issues" GitHub search, used as an escape
// from the empty state (where the current view's narrower query returns 0).
const BROAD_GITHUB_URL =
  `https://github.com/${REPO}/issues?q=is%3Aissue+is%3Aopen+${LBL_GFI}`;

interface Mode {
  key: string;
  apiQ: string;
  webQ: string;
  countLabel: (n: number) => string;
  emptyHint: string;
}

const MODES = {
  open: {
    key: "open",
    apiQ: `${API_BASE}+${LBL_GFI}+${LBL_HELP}+${NO_ASSIGNEE}`,
    webQ: `is%3Aissue+is%3Aopen+${LBL_GFI}+${LBL_HELP}+${NO_ASSIGNEE}`,
    countLabel: (n: number) =>
      `${n} unassigned ${n === 1 ? "issue" : "issues"} needing help`,
    emptyHint: "Try Show in progress to see issues with an assignee.",
  },
  progress: {
    key: "progress",
    apiQ: `${API_BASE}+${LBL_GFI}+${HAS_ASSIGNEE}`,
    webQ: `is%3Aissue+is%3Aopen+${LBL_GFI}+${HAS_ASSIGNEE}`,
    countLabel: (n: number) =>
      `${n} ${n === 1 ? "issue" : "issues"} in progress`,
    emptyHint: "Try the default view for unassigned issues needing help.",
  },
} satisfies Record<string, Mode>;

const apiFor = (m: Mode) =>
  `https://api.github.com/search/issues?q=${m.apiQ}&sort=created&order=desc&per_page=${PER_PAGE}`;
const webFor = (m: Mode) => `https://github.com/${REPO}/issues?q=${m.webQ}`;

// --- State ---
const showInProgress = ref(false);
const issues = ref<GitHubIssue[]>([]);
const totalCount = ref(0);
const loading = ref(true);
const refreshing = ref(false);
const error = ref<"network" | "rate-limited" | null>(null);

const currentMode = computed<Mode>(() =>
  showInProgress.value ? MODES.progress : MODES.open,
);
const searchUrl = computed(() => webFor(currentMode.value));

// --- Helpers ---
function cacheKey(mode: Mode) {
  return `${CACHE_PREFIX}:${mode.key}`;
}

function readCache(mode: Mode): SearchResponse | null {
  try {
    const raw = localStorage.getItem(cacheKey(mode));
    if (!raw) return null;
    const cached = JSON.parse(raw) as { ts: number; data: SearchResponse };
    if (typeof cached.ts !== "number" || !cached.data) return null;
    if (Date.now() - cached.ts > CACHE_TTL_MS) return null;
    return cached.data;
  } catch {
    return null;
  }
}

function writeCache(mode: Mode, data: SearchResponse) {
  try {
    localStorage.setItem(
      cacheKey(mode),
      JSON.stringify({ ts: Date.now(), data }),
    );
  } catch {
    // localStorage unavailable (private mode / quota) — skip caching silently.
  }
}

function applyData(data: SearchResponse) {
  issues.value = data.items;
  totalCount.value = data.total_count;
}

async function load(mode: Mode, force = false) {
  error.value = null;
  if (force) {
    refreshing.value = true;
  } else {
    // Try the cache first so switching views / navigating feels instant.
    const cached = readCache(mode);
    if (cached) {
      applyData(cached);
      loading.value = false;
      return;
    }
    // Clear the previous view's list so we don't show stale rows under the new heading.
    issues.value = [];
    totalCount.value = 0;
    loading.value = true;
  }

  try {
    const res = await fetch(apiFor(mode), {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (res.status === 403 || res.status === 429) {
      throw new Error("rate-limited");
    }
    if (!res.ok) {
      throw new Error(`http-${res.status}`);
    }
    const data = (await res.json()) as SearchResponse;
    applyData(data);
    writeCache(mode, data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    error.value = msg === "rate-limited" ? "rate-limited" : "network";
  } finally {
    loading.value = false;
    refreshing.value = false;
  }
}

// --- Time formatting ---
function relTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const secs = Math.max(0, (Date.now() - then) / 1000);
  const mins = Math.floor(secs / 60);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (days > 30) {
    const months = Math.floor(days / 30);
    if (months >= 12) {
      const yrs = Math.floor(months / 12);
      return `${yrs} year${yrs > 1 ? "s" : ""} ago`;
    }
    return `${months} month${months > 1 ? "s" : ""} ago`;
  }
  if (days >= 1) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (hrs >= 1) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  if (mins >= 1) return `${mins} minute${mins > 1 ? "s" : ""} ago`;
  return "just now";
}

onMounted(() => void load(currentMode.value));

// When the checkbox flips the view, load that view (cached if available).
watch(showInProgress, () => void load(currentMode.value));

function refresh() {
  void load(currentMode.value, true);
}
</script>

<template>
  <div class="gfi">
    <!-- View toggle + actions -->
    <div class="gfi__header">
      <label class="gfi__toggle">
        <input
          type="checkbox"
          v-model="showInProgress"
          class="gfi__toggle-input"
          aria-label="Show in-progress issues with an assignee"
        />
        <span class="gfi__toggle-text">Show in progress</span>
      </label>
      <div class="gfi__actions">
        <button
          type="button"
          class="gfi__refresh"
          :disabled="loading || refreshing"
          @click="refresh"
        >
          {{ refreshing ? "Refreshing…" : "Refresh" }}
        </button>
        <a :href="searchUrl" class="gfi__gh-link" rel="noopener">
          View on GitHub ↗
        </a>
      </div>
    </div>

    <!-- Count line -->
    <p v-if="!loading && !error" class="gfi__count">
      <strong>{{ currentMode.countLabel(totalCount) }}</strong>
    </p>
    <p v-else-if="loading && !refreshing" class="gfi__count gfi__count--muted">
      Loading…
    </p>

    <!-- Loading skeleton -->
    <ul v-if="loading && !refreshing" class="gfi__list" aria-hidden="true">
      <li v-for="n in 5" :key="n" class="gfi__item gfi__item--skeleton">
        <div class="gfi__skeleton-line" />
        <div class="gfi__skeleton-line gfi__skeleton-line--short" />
      </li>
    </ul>

    <!-- Error state -->
    <div v-else-if="error" class="gfi__error">
      <p class="gfi__error-title">
        {{
          error === "rate-limited"
            ? "GitHub API rate limit reached"
            : "Couldn't load Good First Issues"
        }}
      </p>
      <p class="gfi__error-detail">
        {{
          error === "rate-limited"
            ? "The unauthenticated GitHub API allows 60 requests per hour per IP address. Try again in a few minutes, or browse the issues on GitHub."
            : "Check your connection and try again. You can also browse the issues on GitHub."
        }}
      </p>
      <div class="gfi__error-actions">
        <button type="button" class="gfi__refresh" @click="refresh">
          Try again
        </button>
        <a :href="searchUrl" class="gfi__gh-link" rel="noopener">
          Browse on GitHub ↗
        </a>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else-if="issues.length === 0" class="gfi__empty">
      <p>{{ currentMode.emptyHint }}</p>
      <p>
        <a :href="BROAD_GITHUB_URL" rel="noopener">Browse all Good First Issues on GitHub ↗</a>
      </p>
    </div>

    <!-- Issue list -->
    <ul v-else class="gfi__list">
      <li v-for="issue in issues" :key="issue.number" class="gfi__item">
        <div class="gfi__item-main">
          <a :href="issue.html_url" class="gfi__title" rel="noopener">
            {{ issue.title }}
          </a>
          <span class="gfi__number">#{{ issue.number }}</span>
        </div>
        <div class="gfi__meta">
          <span :title="'Opened ' + issue.created_at">
            opened {{ relTime(issue.created_at) }}
          </span>
          <span v-if="issue.comments > 0" class="gfi__comments">
            💬 {{ issue.comments }}
          </span>
          <span v-if="issue.assignee" class="gfi__assignee">
            <img
              :src="issue.assignee.avatar_url"
              :alt="'@' + issue.assignee.login"
              class="gfi__avatar"
              loading="lazy"
              width="16"
              height="16"
            />
            @{{ issue.assignee.login }}
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.gfi {
  margin: 1rem 0;
}

/* Header: toggle + actions */
.gfi__header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
.gfi__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}
.gfi__toggle-input {
  width: 1rem;
  height: 1rem;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}
.gfi__actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

/* Count */
.gfi__count {
  margin: 0 0 1rem;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
}
.gfi__count strong {
  color: var(--vp-c-text-1);
}
.gfi__count--muted {
  color: var(--vp-c-text-3);
}

/* Buttons + links */
.gfi__refresh {
  appearance: none;
  cursor: pointer;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border-radius: 8px;
  padding: 0.3rem 0.7rem;
  font-size: 0.85rem;
  transition: border-color 0.15s, opacity 0.15s;
}
.gfi__refresh:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.gfi__refresh:disabled {
  opacity: 0.6;
  cursor: default;
}
.gfi__gh-link {
  font-size: 0.85rem;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}
.gfi__gh-link:hover {
  text-decoration: underline;
}

/* List */
.gfi__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.gfi__item {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  background: var(--vp-c-bg);
  transition: border-color 0.15s;
}
.gfi__item:hover {
  border-color: var(--vp-c-brand-1);
}
.gfi__item-main {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.gfi__title {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.gfi__title:hover {
  text-decoration: underline;
}
.gfi__number {
  color: var(--vp-c-text-3);
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

/* Meta row */
.gfi__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 0.6rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  align-items: center;
}
.gfi__assignee {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--vp-c-text-2);
}
.gfi__avatar {
  border-radius: 50%;
  vertical-align: middle;
}
.gfi__comments {
  font-variant-numeric: tabular-nums;
}

/* Error + empty states */
.gfi__error,
.gfi__empty {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 1.25rem;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
}
.gfi__error-title {
  margin: 0 0 0.35rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.gfi__error-detail {
  margin: 0 0 0.85rem;
  font-size: 0.9rem;
}
.gfi__error-actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}
.gfi__empty p {
  margin: 0.2rem 0;
}
.gfi__empty a {
  color: var(--vp-c-brand-1);
}

/* Skeleton loading */
.gfi__item--skeleton {
  pointer-events: none;
}
.gfi__skeleton-line {
  height: 0.9rem;
  width: 60%;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--vp-c-divider) 25%,
    var(--vp-c-bg-alt) 50%,
    var(--vp-c-divider) 75%
  );
  background-size: 200% 100%;
  animation: gfi-shimmer 1.4s ease-in-out infinite;
}
.gfi__skeleton-line--short {
  width: 30%;
  margin-top: 0.6rem;
}
@keyframes gfi-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 480px) {
  .gfi__header {
    flex-direction: column;
    align-items: stretch;
  }
  .gfi__actions {
    justify-content: space-between;
  }
}
</style>
