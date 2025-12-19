<script setup>
function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link copied to clipboard");
}
</script>

<template>
  <button @click="copyLink" class="text-sm text-zinc-400 hover:text-indigo-400">
    Copy link
  </button>
</template>
