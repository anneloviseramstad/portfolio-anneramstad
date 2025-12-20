<script setup>
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard.vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="bg-bg-dark">
    <div
      class="container mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-20 pb-12 md:pb-0"
    >
      <div class="col-span-4 flex justify-start">
        <img
          src="@/assets/portfolio-portrait.png"
          alt="Anne Portrait"
          class="w-full max-w-xs lg:max-w-sm"
        />
      </div>
      <div class="col-span-8 text-center md:text-left space-y-6">
        <h1 class="text-5xl md:text-6xl font-extrabold text-text-main">
          Hi, I'm Anne 👋
        </h1>
        <p class="text-lg md:text-xl text-text-muted max-w-lg pb-8">
          I build user-friendly web solutions that help clients share their
          ideas with the world, combining clean code with thoughtful design.
        </p>
        <RouterLink to="#projects" class="btn"> See my work </RouterLink>
      </div>
    </div>
  </section>
  <section id="projects" class="bg-bg-soft py-20 px-6 md:px-16">
    <div class="container mx-auto">
      <h2 class="text-4xl font-bold text-text-dark text-center pb-8">
        Featured Projects
      </h2>
      <div class="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="project in projects"
          :key="project.slug"
          :project="project"
        />
      </div>
    </div>
  </section>
  <section id="tech" class="bg-bg-dark py-20 px-6 md:px-16">
    <div class="container mx-auto text-center">
      <h2 class="text-4xl font-bold text-text-main pb-12">
        Technologies I Use
      </h2>
      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8"
      >
        <div class="flex flex-col items-center space-y-2">
          <img src="../assets/html5.svg" alt="HTML" class="w-12 h-12" />
          <p class="text-text-muted text-sm">HTML</p>
        </div>
        <div class="flex flex-col items-center space-y-2">
          <img src="../assets/css3.svg" alt="CSS" class="w-12 h-12" />
          <p class="text-text-muted text-sm">CSS</p>
        </div>
        <div class="flex flex-col items-center space-y-2">
          <img src="../assets/js.svg" alt="JavaScript" class="w-12 h-12" />
          <p class="text-text-muted text-sm">JavaScript</p>
        </div>
        <div class="flex flex-col items-center space-y-2">
          <img src="../assets/vuejs.svg" alt="Vue" class="w-12 h-12" />
          <p class="text-text-muted text-sm">Vue 3</p>
        </div>
        <div class="flex flex-col items-center space-y-2">
          <img
            src="../assets/tailwindcss.svg"
            alt="Tailwind CSS"
            class="w-12 h-12"
          />
          <p class="text-text-muted text-sm">Tailwind CSS</p>
        </div>
        <div class="flex flex-col items-center space-y-2">
          <img src="../assets/vitejs.png" alt="Vite" class="w-12 h-12" />
          <p class="text-text-muted text-sm">Vite</p>
        </div>
      </div>
    </div>
  </section>

  <section id="about" class="bg-bg-soft py-20 px-6 md:px-16">
    <div class="container flex justify-center">
      <div class="text-center">
        <h2 class="text-4xl font-bold text-text-dark mb-4">About Me</h2>
        <p class="text-lg text-text-dark mb-4 max-w-lg">
          Hi! I'm Anne Lovise, a 28-year-old front-end developer based in
          Ålesund. I recently completed a two-year full-time program at Noroff
          School of Technology and Media, where I immersed myself in modern web
          development.
        </p>
        <p class="text-lg text-text-dark mb-4 max-w-lg">
          I’m passionate about building intuitive, efficient, and user-friendly
          digital solutions. Every project is an opportunity to create something
          meaningful for clients, helping their ideas come to life on the web.
        </p>
        <p class="text-lg text-text-dark max-w-lg">
          When I’m not coding, I enjoy exploring design trends, learning new
          technologies, and finding ways to make digital experiences more
          enjoyable for everyone.
        </p>
      </div>
    </div>
  </section>
</template>
