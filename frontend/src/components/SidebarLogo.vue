<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
	<h1 class="my-3 text-center font-bold">
		<RouterLink to="/" class="logo-link flex gap-2 items-center justify-center text-white hover:text-neutral-300" title="Vue Todo" aria-label="Vue Todo">
			<img src="/favicon.svg" class="size-7" alt="Vue Todo" />
			<span class="logo-text inline-flex transform duration-300 text-xl">Toby's Dashboard</span>
		</RouterLink>
	</h1>
</template>