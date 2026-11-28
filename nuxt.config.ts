
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    baseURL: '/NUXT-PersonalProfile/',
    head: {
      title: 'Dea | Personal Profile',
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Poppins:wght@700;800&display=swap'
        }
      ],
      meta: [
        {
          name: 'description',
          content: 'Personal profile website built with Nuxt and Tailwind CSS.'
        }
      ],
    },
  },
})
