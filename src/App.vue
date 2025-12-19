<script setup>
import { RouterView, RouterLink } from "vue-router";
</script>

<template>
  <div class="flex flex-col min-h-screen bg-bg-dark text-text-main">
    <header class="bg-bg-dark shadow-sm sticky top-0 z-50">
      <div class="container flex justify-between items-center py-4">
        <RouterLink to="/" class="text-2xl font-bold text-text-main">
          Anne Lovise Ramstad
        </RouterLink>

        <nav class="flex gap-6 text-text-muted text-sm md:text-base">
          <RouterLink to="/#about" class="hover:text-accent">About</RouterLink>
          <RouterLink to="/#projects" class="hover:text-accent"
            >Projects</RouterLink
          >
          <RouterLink to="/#contact" class="hover:text-accent"
            >Contact</RouterLink
          >
        </nav>
      </div>
    </header>
    <main class="flex-1 w-full">
      <RouterView />
    </main>
    <footer class="bg-bg-dark py-20">
      <div class="container mx-auto text-center space-y-6 py-12" id="contact">
        <h2 class="text-4xl font-bold text-text-main">Get in Touch</h2>
        <h3 class="text-2xl text-text-main font-semibold">
          Let's Build Something Great Together
        </h3>
        <p class="text-lg text-text-main max-w-xl mx-auto">
          I’m always excited to collaborate on interesting projects, discuss
          ideas, or just have a friendly chat about web development and design.
          Whether you have a startup, a creative idea, or just want to say hi,
          I’d love to hear from you.
        </p>
        <p class="text-lg text-text-main max-w-xl mx-auto">
          Feel free to reach out via email or connect with me on LinkedIn. I aim
          to respond within 24 hours!
        </p>
        <a
          href="mailto:anne_ramstad@hotmail.com"
          class="inline-block px-8 py-4 rounded-full bg-accent text-bg-dark font-semibold hover:bg-accent-light transition"
        >
          Contact Me
        </a>
      </div>
      <hr class="border-text-muted my-8" />
      <p class="text-text-muted text-sm text-center">
        © {{ new Date().getFullYear() }} Anne Lovise Ramstad
      </p>
    </footer>
  </div>
</template>
