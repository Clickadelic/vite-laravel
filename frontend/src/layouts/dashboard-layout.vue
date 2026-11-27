<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useAuth } from "@/composables/useAuth";

const { user } = useAuth();
const toggleSidebar = () => {
	const sidebar = document.querySelector(".sidebar").classList;
	const header = document.querySelector(".header").classList;
	if (sidebar.contains("w-64")) {
		sidebar.remove("w-64");
		sidebar.add("w-16");
	} else {
		sidebar.remove("w-16");
		sidebar.add("w-64");
	}
	if (header.contains("left-64")) {
		header.remove("left-64");
		header.add("left-16");
	} else {
		header.remove("left-16");
		header.add("left-64");
	}
};
</script>
<template>
	<aside class="sidebar fixed top-0 left-0 bg-emerald-800 min-h-screen w-64 transition-width duration-300">
		<h1 class="my-3 text-center font-bold"><RouterLink to="/" class="text-white hover:text-neutral-300" title="Vue Todo" aria-label="Vue Todo">Vue Todo</RouterLink></h1>
		<div class="absolute bottom-0 left-0 w-full h-24" v-if="user">
			<nav>
				<ul>
					<li>
						<RouterLink to="/dashboard/profile/{{ user.id }}" class="block p-2 text-white hover:bg-neutral-300">{{ user.name }}</RouterLink>
					</li>
				</ul>
			</nav>
		</div>
	</aside>
	<header class="header fixed w-full top-0 h-16 left-64 p-2 bg-emerald-800 flex justify-between items-center gap-3 transition-width duration-300">
		<div class="flex justify-between items-center gap-3">
			<button class="bg-white rounded p-2 cursor-pointer size-8" @click="toggleSidebar">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="lucide lucide-list-indent-decrease"
				>
					<path d="M21 5H11" />
					<path d="M21 12H11" />
					<path d="M21 19H11" />
					<path d="m7 8-4 4 4 4" />
				</svg>
			</button>
			<form><input type="text" name="search" class="bg-white rounded px-3 py-1 w-96 border border-gray-300" placeholder="Search" /></form>
		</div>
		<nav class="bg-emerald-800">
			<ul>
				<li><RouterLink class="text-neutral-100" to="/">Home</RouterLink></li>
				<template v-if="user">
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/dashboard">Dashboard</router-link></li>
				</template>
				<template v-else>
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/auth/login">Login</router-link></li>
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/auth/register">Register</router-link></li>
				</template>
				<li><RouterLink class="text-neutral-100" to="/">Dashboard</RouterLink></li>
			</ul>
		</nav>
	</header>
	<main class="w-auto ml-72 mt-24 bg-white text-gray-800"><router-view /></main>
</template>
