<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useAuth } from "@/composables/useAuth";
const { user } = useAuth();
</script>

<template>
	<section class="p-4 min-h-full flex flex-col justify-center items-center gap-5">
		<div class="text-center mt-24">
			<p v-if="!user" class="text-2xl my-8">
				Bitte <router-link to="/auth/login" class="text-emerald-800 hover:underline hover:text-emerald-700" title="Login">logge Dich ein</router-link>
				oder <router-link to="/auth/register" title="Registrierung" class="text-emerald-800 hover:underline hover:text-emerald-700">registriere Dich</router-link>.
			</p>
			<p v-else class="text-2xl my-8 text-foreground">
				Willkommen zurück, <strong>{{ user.name }}</strong>.
			</p>
		</div>
	</section>
</template>
