<script>
  import '../app.css';
  import { course } from '$lib/courseData';
  import { page } from '$app/stores';

  $: currentPath = $page.url.pathname;
</script>

<div class="flex h-screen bg-gray-50 text-gray-900 font-sans">
  <!-- Sidebar Navigation -->
  <aside class="w-64 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
    <div class="p-4 border-b border-gray-200">
      <h1 class="text-xl font-bold text-indigo-600">{course.title}</h1>
      <p class="text-sm text-gray-500 mt-1">{course.description}</p>
    </div>

    <div class="flex-1 overflow-y-auto p-4">
      {#each course.modules as module}
        <div class="mb-6">
          <h2 class="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-3">
            {module.title}
          </h2>
          <ul class="space-y-1">
            {#each module.lessons as lesson}
              <li>
                <a
                  href={`/lesson/${lesson.id}`}
                  class={`block px-3 py-2 rounded-md text-sm transition-colors ${
                    currentPath === `/lesson/${lesson.id}`
                      ? 'bg-indigo-50 text-indigo-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {lesson.title}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <div class="p-4 border-t border-gray-200 text-xs text-gray-400 text-center">
      LMS Demo
    </div>
  </aside>

  <!-- Main Content Area -->
  <main class="flex-1 h-full overflow-hidden flex flex-col bg-white">
    <!-- Top Header -->
    <header class="h-14 border-b border-gray-200 flex items-center px-6 bg-white shrink-0">
      <div class="flex items-center text-sm text-gray-500">
        <span>Course</span>
        <span class="mx-2">/</span>
        <span class="font-medium text-gray-900">Current Lesson</span>
      </div>
    </header>

    <!-- Render specific route contents -->
    <div class="flex-1 overflow-hidden relative">
      <slot />
    </div>
  </main>
</div>
