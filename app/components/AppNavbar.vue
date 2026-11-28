<script setup lang="ts">
const links = [
  { label: 'home', to: '/' },
  { label: 'profile', to: '/profile' },
]
</script>

<template>
  <header class="border-b-2 border-ink">
    <nav class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-6 py-4">
      <NuxtLink to="/" class="title-xl text-2xl">Dea<span class="text-smoke-500">!</span></NuxtLink>
      <ul class="flex gap-2">
        <li v-for="l in links" :key="l.to">
          <NuxtLink :to="l.to" class="tag transition hover:bg-smoke-300" active-class="!bg-ink !text-paper">
            {{ l.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
