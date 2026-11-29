<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { ChevronRight, House } from "@lucide/vue";

const route = useRoute();

const breadcrumbs = computed(() => {
	const segments = route.path.split("/").filter(Boolean);

	return segments.map((segment, index) => {
		const path = "/" + segments.slice(0, index + 1).join("/");

		const label = decodeURIComponent(segment)
			.replace(/-/g, " ")
			.replace(/_/g, " ")
			.replace(/\b\w/g, char => char.toUpperCase());

		return {
			label,
			path
		};
	});
});
</script>

<template>
	<nav aria-label="Breadcrumb">
		<ol class="flex items-center gap-2 text-sm text-muted-foreground">
			<li>
				<RouterLink to="/" class="text-foreground">
					<House class="size-4" />
				</RouterLink>
			</li>

			<li v-for="(item, index) in breadcrumbs" :key="item.path" class="flex items-center gap-2">
				<ChevronRight class="size-4 shrink-0 text-foreground" />

				<RouterLink v-if="index !== breadcrumbs.length - 1" :to="item.path" class="text-foreground">
					{{ item.label }}
				</RouterLink>

				<span v-else class="font-medium text-foreground" aria-current="page">
					{{ item.label }}
				</span>
			</li>
		</ol>
	</nav>
</template>
