<script setup lang="ts">
const info = [
  { label: 'full name', value: 'Nur-Mehdea Atega' },
  { label: 'nickname', value: 'Dea' },
  { label: 'age', value: '23' },
  { label: 'location', value: 'Cabadbaran City, Philippines' },
  { label: 'email', value: 'ariganuri@gmail.com' },
]

const education = [
  { level: 'college', school: 'Caraga State University', detail: 'BSIT - 3rd year', years: '2024 - present' },
  { level: 'senior high school', school: 'University of Cebu', detail: '', years: '2018 - 2020' },
  { level: 'junior high school', school: 'Cabadbaran City National High School', detail: '', years: '2014 - 2018' },
]

const skills = ['problem-solving', 'logical thinking', 'team leadership', 'digital illustration', 'time management']
const interests = ['technology', 'gaming', 'psychology']
const hobbies = ['playing Genshin Impact', 'digital drawing', 'listening to music', 'listening to horror stories']
</script>

<template>
  <div class="space-y-10">
    <!-- Top -->
    <section class="grid gap-6 sm:grid-cols-[14rem_1fr]">
      <img src="/me.jpg" alt="Dea avatar" class="aspect-square w-full object-cover" />
      <div class="flex flex-col justify-center gap-2">
        <h1 class="title-xl text-5xl">Dea<span class="text-smoke-500">!</span></h1>
        <p><span class="tag">IT student</span> <span class="tag">gamer</span> <span class="tag">digital artist</span></p>
        <p>✧ my profile</p>
      </div>
    </section>

    <!-- Info + education -->
    <section class="grid gap-6 sm:grid-cols-2">
      <div>
        <div class="bar-head">&bull; personal information</div>
        <div class="bar-body space-y-1">
          <p v-for="i in info" :key="i.label"><span class="text-smoke-500">{{ i.label }}:</span> {{ i.value }}</p>
        </div>
      </div>
      <div>
        <div class="bar-head">&bull; educational background</div>
        <div class="bar-body space-y-3">
          <div v-for="e in education" :key="e.level">
            <p class="font-bold">{{ e.level }}</p>
            <p>{{ e.school }}</p>
            <p v-if="e.detail" class="text-smoke-500">{{ e.detail }}</p>
            <p v-if="e.years" class="text-smoke-500">{{ e.years }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills / interests -->
    <section class="grid gap-8 sm:grid-cols-2">
      <div>
        <p>✧ <span class="underline-label">skills</span></p>
        <p class="mt-2">{{ skills.join(' , ') }}</p>
        <p class="mt-5">✧ <span class="underline-label">interests</span></p>
        <p class="mt-2">{{ interests.join(' , ') }}</p>
      </div>
      <div>
        <p>✧ <span class="underline-label">hobbies</span></p>
        <p class="mt-2">{{ hobbies.join(' . ') }}</p>
      </div>
    </section>

    <section class="rounded-2xl bg-smoke-200 px-6 py-5">
      <span class="title-xl mr-2 text-lg">Fun fact :</span>
      i'm more likely to finish a game quest than my school requirements ; ?! :(
    </section>

    <NuxtLink to="/" class="inline-block border-2 border-ink px-5 py-1 font-bold hover:bg-smoke-100">back home</NuxtLink>
  </div>
</template>
