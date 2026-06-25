<script>
  import { page } from '$app/stores';
  import { getLesson } from '$lib/courseData';
  import { marked } from 'marked';
  import CodeMirror from 'svelte-codemirror-editor';
  import { javascript } from '@codemirror/lang-javascript';
  import { oneDark } from '@codemirror/theme-one-dark';

  $: lessonId = $page.params.id || '';
  $: lesson = getLesson(lessonId);
  $: htmlContent = lesson ? marked(lesson.content) : '';
  $: code = lesson ? lesson.code : '';

  let output = '';

  function runCode() {
    const originalLog = console.log;
    try {
      // Very basic execution (for demo only, avoid eval in production)
      /** @type {any[]} */
      let logs = [];
      console.log = (...args) => {
        logs.push(args.join(' '));
      };

      // Execute the code
      new Function(code)();

      output = logs.join('\n');
    } catch (err) {
      if (err instanceof Error) {
        output = err.toString();
      } else {
        output = String(err);
      }
    } finally {
      console.log = originalLog;
    }
  }
</script>

{#if lesson}
  <div class="flex flex-col lg:flex-row h-full">
    <!-- Content Pane (Markdown) -->
    <div class="w-full lg:w-1/2 p-8 overflow-y-auto border-b lg:border-b-0 lg:border-r border-gray-200 prose prose-indigo max-w-none">
      {@html htmlContent}
    </div>

    <!-- Code Editor & Output Pane -->
    <div class="w-full lg:w-1/2 flex flex-col h-full bg-gray-900 text-gray-300">
      <!-- Editor Header -->
      <div class="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700 shrink-0">
        <span class="text-xs font-mono text-gray-400">script.js</span>
        <button
          class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-1 px-3 rounded shadow"
          on:click={runCode}
        >
          Run Code
        </button>
      </div>

      <!-- CodeMirror Editor -->
      <div class="flex-1 overflow-hidden" style="font-size: 14px;">
        <CodeMirror
          bind:value={code}
          lang={javascript()}
          theme={oneDark}
          styles={{
            "&": {
              height: "100%",
            }
          }}
        />
      </div>

      <!-- Output Header -->
      <div class="flex items-center px-4 py-1 bg-gray-800 border-t border-b border-gray-700 shrink-0">
        <span class="text-xs font-mono text-gray-400">Output</span>
      </div>

      <!-- Terminal / Output -->
      <div class="h-1/3 min-h-[150px] p-4 bg-black overflow-y-auto font-mono text-sm">
        {#if output}
          <pre class="text-gray-300 whitespace-pre-wrap">{output}</pre>
        {:else}
          <div class="text-gray-600 italic">Run the code to see output here...</div>
        {/if}
      </div>
    </div>
  </div>
{:else}
  <div class="flex items-center justify-center h-full">
    <p class="text-gray-500 text-lg">Lesson not found.</p>
  </div>
{/if}
