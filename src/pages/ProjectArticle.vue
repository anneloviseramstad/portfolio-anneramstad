<script setup>
import { useRoute } from "vue-router";
import { projects } from "@/data/projects";
import ShareLink from "@/components/ShareLink.vue";

const route = useRoute();
const project = projects.find((p) => p.slug === route.params.slug);
</script>

<template>
  <section v-if="project" class="max-w-6xl mx-auto px-6 py-12">
    <header
      class="flex flex-col md:flex-row items-start justify-between gap-4 mb-8"
    >
      <h1 class="text-4xl font-bold text-text-main">{{ project.title }}</h1>
      <ShareLink />
    </header>
    <figure class="mb-10">
      <img :src="project.image" :alt="project.title" class="mb-2" />
      <figcaption class="text-sm text-text-main">
        {{ project.caption }}
      </figcaption>
    </figure>
    <div class="flex flex-wrap gap-4 mb-10">
      <a
        :href="project.liveUrl"
        target="_blank"
        rel="noopener"
        class="btn bg-accent hover:bg-accent-light"
      >
        Live site
      </a>
      <a
        :href="project.githubUrl"
        target="_blank"
        rel="noopener"
        class="btn bg-bg-soft text-text-main border border-gray-300 hover:bg-[#e2e8f0]"
      >
        GitHub README
      </a>
    </div>
    <article class="prose max-w-none text-text-main">
      <p v-for="(paragraph, i) in project.content.split('\n\n')" :key="i">
        {{ paragraph }}
      </p>
    </article>
  </section>
</template>
