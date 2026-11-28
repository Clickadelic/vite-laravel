<script lang="ts">
export default {
	layout: "auth-layout"
};
</script>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "@/composables/useAuth";

const router = useRouter();
const { resetPassword } = useAuth();

const loading = ref(false);
const errorMessage = ref("");

const resetPasswordForm = reactive({
	email: ""
});

const handleResetPassword = async () => {
	loading.value = true;
	errorMessage.value = "";

	try {
		await resetPassword({ ...resetPasswordForm });
		await router.push("/auth/login");
	} catch (error: any) {
		errorMessage.value = error?.response?.data?.message ?? "Passwort zurücksetzen fehlgeschlagen.";
	} finally {
		loading.value = false;
	}
};
</script>

<template>
	<section class="w-full">

		<form @submit.prevent="handleResetPassword" class="flex flex-col gap-3 mb-3">
			<h2 class="text-center text-2xl font-medium mb-1">Passwort zurücksetzen</h2>
			<h3 class="text-center text-xl text-gray-500 mb-3">Gib deine Email-Adresse ein, um dein Passwort zurückzusetzen</h3>
			<div v-if="errorMessage" class="bg-rose-100 border border-rose-400 text-rose-700 px-4 py-3 rounded relative"><p class="error">{{ errorMessage }}</p></div>
			<input v-model="resetPasswordForm.email" class="p-2 border border-gray-300 rounded-lg" type="email" placeholder="Email" required />
			<button type="submit" :disabled="loading" class="bg-emerald-800 hover:bg-emerald-700 text-white hover:cursor-pointer border-gray-300 border px-3 py-2 rounded">Passwort zurücksetzen</button>
		</form>

		<p class="text-center mb-3">
			Noch kein Account? <router-link to="/auth/register" aria-label="Registrierung" title="Registrierung" class="text-emerald-800 hover:underline hover:text-emerald-700">Zur Registrierung</router-link>.
		</p>
		<p class="text-center text-sm">
			Passwort vergessen? <router-link to="/auth/passwort-zuruecksetzen" aria-label="Passwort zurücksetzen" title="Passwort zurücksetzen" class="underline">Passwort zurücksetzen</router-link>.
		</p>
	</section>
</template>
