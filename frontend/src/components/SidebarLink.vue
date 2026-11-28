<script setup lang="ts">
import { RouterLink } from "vue-router";

defineProps<{
    to: string;
    title?: string;
    collapsed?: boolean;
}>();
</script>

<template>
    <RouterLink
        :to="to"
        :title="title"
        class="group flex items-center gap-3 w-full p-2 rounded-md text-white transition-colors duration-200 hover:bg-emerald-700"
        active-class="bg-emerald-700 font-semibold"
    >
        <!-- Icon -->
        <span
            class="flex shrink-0 items-center justify-center size-6"
        >
            <slot name="icon" />
        </span>

        <!-- Text -->
        <span
            v-if="!collapsed"
            class="sidebar-nav-item-text text-base whitespace-nowrap overflow-hidden transition-all duration-300"
        >
            <slot name="text" />
        </span>
    </RouterLink>
</template>
