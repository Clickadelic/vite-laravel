<script setup lang="ts">
import Breadcrumb from "@/components/Breadcrumbs.vue";
import { RouterLink } from "vue-router";
import { useAuth } from "@/composables/useAuth";
import { House, PanelLeft, User, CheckCircle2 } from '@lucide/vue';
// Custom Element
import SidebarLink from "@/components/SidebarLink.vue";
import SidebarLogo from "@/components/SidebarLogo.vue";
import ThemeToggle from "@/components/ThemeToggle.vue";
// Functions
const { user } = useAuth();
const toggleSidebar = () => {
    const logo = document.querySelector(".logo-text");
    const sidebar = document.querySelector(".sidebar");
    const header = document.querySelector(".header");
    const content = document.querySelector(".content");
	const navItems = document.querySelectorAll(".sidebar-nav-item-text");
    const collapsed = sidebar?.classList.contains("w-64");

    sidebar?.classList.toggle("w-64", !collapsed);
    sidebar?.classList.toggle("w-16", collapsed);

    header?.classList.toggle("left-64", !collapsed);
    header?.classList.toggle("left-16", collapsed);

    logo?.classList.toggle("inline-flex", !collapsed);
    logo?.classList.toggle("hidden", collapsed);
	navItems.forEach(item => {
		item.classList.toggle("hidden", collapsed);
		item.classList.toggle("inline-flex", !collapsed);
	});

    content?.classList.toggle("ml-72", !collapsed);
    content?.classList.toggle("ml-24", collapsed);
};

</script>
<template>
	<aside class="sidebar flex flex-col items-center justify-start fixed top-0 left-0 bg-emerald-800 min-h-screen w-64 transition-width duration-300">
		<SidebarLogo />
		<div class=" w-full min-h-full flex grow" v-if="user">
			<nav class="w-full">
				<ul class="m-3 space-y-1">
					<li>
						<SidebarLink to="/" title="Home" :collapsed="false">
							<template #icon>
								<House class="size-4" />
							</template>
							<template #text>
								Home
							</template>
						</SidebarLink>
					</li>
					<li>
						<SidebarLink to="/dashboard/todos" title="Todos" :collapsed="false">
							<template #icon>
								<CheckCircle2 class="size-4" />
							</template>
							<template #text>
								Todos
							</template>
						</SidebarLink>
					</li>
				</ul>
			</nav>
		</div>
		<div class="w-full" v-if="user">
			<nav>
				<ul>
					<li>
						<li>
						<SidebarLink to="/dashboard/profile/{{ user.id }}" title="Profile" :collapsed="false">
							<template #icon>
								<User class="size-4" />
							</template>
							<template #text>
								{{ user.name }}
							</template>
						</SidebarLink>
					</li>
					</li>
				</ul>
			</nav>
		</div>
	</aside>
	<header class="header fixed pr-5 top-0 left-64 right-0 p-2 bg-emerald-800 flex justify-between items-center gap-3 transition-all duration-300">
		<div class="flex justify-between items-center gap-3">
			<button class="rounded p-1 cursor-pointer bg-emerald-700 size-8" @click="toggleSidebar">
				<PanelLeft class="size-6 text-white" />
			</button>
			<form>
				<input type="text" name="search" class="bg-white rounded px-3 py-1 w-96 border border-gray-300" placeholder="Search" />
			</form>
		</div>
		<nav class="bg-emerald-800">
			<ul class="flex items-center justify-start gap-2">
				<template v-if="user">
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/dashboard/profile/{{ user.id }}">{{ user.name }}</router-link></li>
				</template>
				<template v-else>
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/auth/login">Login</router-link></li>
					<li><router-link class="text-neutral-100 hover:text-slate-300" to="/auth/register">Register</router-link></li>
				</template>
				<li><ThemeToggle /></li>
			</ul>
		</nav>
	</header>
	<main class="content w-auto ml-72 mt-20 mr-6 bg-neutral-200 dark:bg-neutral-800 text-gray-800 flex flex-col items-center justify-between grow transition-width duration-300">
		<Breadcrumb class="w-full mb-6" />
		<router-view />
	</main>
</template>
