<script>
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { course } from '$lib/courseData';

  onMount(() => {
    // Redirect to the first lesson of the first module
    const firstLessonId = course.modules[0].lessons[0].id;
    goto(`/lesson/${firstLessonId}`);
  });
</script>

<div class="flex items-center justify-center h-full">
  <p class="text-gray-500 text-lg">Loading course...</p>
</div>
