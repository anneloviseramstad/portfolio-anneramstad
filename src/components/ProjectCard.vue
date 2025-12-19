<script setup>
defineProps({
  project: Object,
});
</script>

<template>
  <RouterLink
    :to="`/projects/${project.slug}`"
    class="block rounded-xl overflow-hidden border border-gray-200 shadow hover:shadow-lg transition transform hover:-translate-y-1"
  >
    <img
      :src="project.image"
      :alt="project.title"
      class="w-full h-48 object-cover"
    />
    <div class="p-5">
      <h3 class="text-xl font-semibold text-text-dark mb-2">
        {{ project.title }}
      </h3>
      <p class="text-text-muted text-sm line-clamp-2 pt-2">
        {{ project.caption }}
      </p>
      <span class="mt-3 inline-block text-[#237588] font-medium"
        >→ Read more</span
      >
    </div>
  </RouterLink>
</template>
