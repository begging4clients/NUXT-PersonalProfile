<template>
  <div class="space-y-10">
    <section class="grid gap-6 sm:grid-cols-2">
      <img src="/me.jpg" alt="Profile avatar of Dea" class="aspect-square w-full object-cover" />
      <div class="flex flex-col justify-center gap-3">
        <h1 class="title-xl text-5xl">Dea<span class="text-smoke-500">!</span></h1>
        <p><span class="tag">Nur-Mehdea Atega</span></p>
        <p>✧ IT student</p>
        <p>
          somewhere between bugs, unfinished projects, gaming quests, and daydreams, you'll find a girl trying to make sense of life, one level at a time. ♡
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <NuxtLink to="/profile" class="border-2 border-ink bg-ink px-5 py-1 font-bold text-paper hover:bg-smoke-500">view profile</NuxtLink>        </div>
      </div>
    </section>

    <section class="rounded-2xl bg-smoke-200 px-6 py-5">
      <span class="title-xl mr-2 text-lg">Welcome :</span>
      thanks for stopping by! take a look around and learn more about my background, skills, and interests. ✧
    </section>

    <svg class="h-10 w-10" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#111" d="M1 0h1v1H1zM6 0h1v1H6zM1 1h6v1H1zM0 2h8v3H0zM1 5h6v1H1zM2 6h1v1H2zM5 6h1v1H5z" />
      <path fill="#fff" d="M2 3h1v1H2zM5 3h1v1H5z" />
    </svg>
  </div>
</template>
