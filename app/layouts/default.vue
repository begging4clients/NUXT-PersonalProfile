<template>
  <div class="flex min-h-screen flex-col">
    <AppNavbar />
    <main class="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
      <slot />
    </main>
    <footer class="border-t-2 border-ink py-6 text-center text-base">
      <p>( made by Dea )</p>
      <p class="text-smoke-500">{{ new Date().getFullYear() }}</p>
    </footer>
  </div>
</template>
