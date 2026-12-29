<script setup lang="ts">
const { data: home } = await useAsyncData('home', () => queryCollection('home').first())

const colorMode = useColorMode()
const toggleMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const toTop = () => scrollTo({ top: 0 })

async function findPosts() {
  if (!document.getElementById('q')) await navigateTo('/#posts')
  // The posts are there once the page's transition is over.
  for (let tries = 0; tries < 40 && !document.getElementById('q'); tries++) await new Promise(done => setTimeout(done, 25))
  const field = document.getElementById('q')
  field?.scrollIntoView({ block: 'center' })
  field?.focus({ preventScroll: true })
}
const year = new Date().getFullYear()
</script>

<template>
  <div>
    <a class="skip" href="#main">Skip to content</a>
    <PixelSprite />
    <header id="top" class="top in">
      <nav aria-label="Main">
        <NuxtLink to="/#posts">Posts</NuxtLink>
        <NuxtLink to="/#about">About</NuxtLink>
        <a href="#contact">Contact</a>
        <a href="/index.xml">RSS</a>
      </nav>
      <div class="tools">
        <button type="button" aria-label="Search posts" @click="findPosts">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3.5a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM15.6 15.6L21 21" /></svg>
        </button>
        <button type="button" aria-label="Toggle dark mode" @click="toggleMode">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path class="sun" d="M12 7.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 1 0 0-8.8zM12 1.8v2M12 20.2v2M1.8 12h2M20.2 12h2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4" />
            <path class="moon" d="M20.5 14.2A8.8 8.8 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7z" />
          </svg>
        </button>
      </div>
    </header>
    <main id="main" tabindex="-1"><slot /></main>
    <section v-if="home" id="contact" class="end">
      <div class="in">
        <PixelPortrait full class="full" />
        <div class="talk">
          <h2>{{ home.contact.heading }}</h2>
          <p>Find me on <a :href="home.contact.github">GitHub</a> or <a :href="home.contact.linkedin">LinkedIn</a>. {{ home.contact.text }}</p>
        </div>
      </div>
    </section>
    <footer>
      <div class="in">
        <span>© {{ year }} Eric Poirier</span>
        <nav aria-label="Footer"><a href="#top" @click.prevent="toTop">Back to top</a><a href="/index.xml">RSS</a></nav>
      </div>
    </footer>
  </div>
</template>
