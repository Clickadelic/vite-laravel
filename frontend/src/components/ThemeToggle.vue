<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Sun, Moon } from "@lucide/vue";

const isDark = ref(false);

function toggleTheme() {
	isDark.value = !isDark.value;

	document.documentElement.classList.toggle("dark", isDark.value);

	localStorage.setItem("theme", isDark.value ? "dark" : "light");
}

onMounted(() => {
	const savedTheme = localStorage.getItem("theme");

	isDark.value = savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

	document.documentElement.classList.toggle("dark", isDark.value);
});
</script>

<template>
	<button
		type="button"
		@click="toggleTheme"
		class="inline-flex size-9 items-center justify-center text-white transition-colors hover:bg-accent hover:text-accent-foreground"
		:aria-label="isDark ? 'Lightmode aktivieren' : 'Darkmode aktivieren'"
	>
		<Sun v-if="isDark" class="size-4" />
		<Moon v-else class="size-4" />
	</button>
</template>
