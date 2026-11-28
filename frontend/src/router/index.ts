import { createRouter, createWebHistory } from "vue-router";
import { createRouterLayout } from "vue-router-layout";
import { useAuth } from "@/composables/useAuth";

import IndexPage from "@/pages/dashboard/IndexPage.vue";
import TodosIndexPage from "@/pages/dashboard/todos/IndexPage.vue";
import HomePage from "@/pages/HomePage.vue";
import LoginPage from "@/pages/auth/LoginPage.vue";
import RegisterPage from "@/pages/auth/RegisterPage.vue";
import ProfilePage from "@/pages/dashboard/profile/[id]/IndexPage.vue";

declare module "vue-router" {
	interface RouteMeta {
		requiresAuth?: boolean;
		guestOnly?: boolean;
	}
}

// Resolves a page's `layout: '...'` option (see src/layouts/*.vue) to the
// matching layout component. Pages that don't set `layout` fall back to the
// literal name 'default', which is hardcoded by vue-router-layout itself -
// alias it here to our default-layout.vue file.
const RouterLayout = createRouterLayout(layout => {
	const file = layout === "default" ? "default-layout" : layout;
	return import(`../layouts/${file}.vue`);
});

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: "/",
			component: RouterLayout,
			children: [
				{ path: "", name: "home", component: HomePage, meta: { title: "Vue Todo" } },
				{ path: "auth/login", name: "login", component: () => import("@/pages/auth/LoginPage.vue"), meta: { title: "Login", guestOnly: true } },
				{ path: "auth/register", name: "register", component: () => import("@/pages/auth/RegisterPage.vue"), meta: { title: "Registrierung", guestOnly: true } },
				{ path: "auth/passwort-zuruecksetzen", name: "resetPassword", component: () => import("@/pages/auth/ResetPasswordPage.vue"), meta: { title: "Passwort zurücksetzen", guestOnly: true } },
				{ path: "dashboard", name: "dashboard", component: () => import("@/pages/dashboard/IndexPage.vue"), meta: { title: "Dashboard", requiresAuth: true } },
				{ path: "todos", name: "todos", component: () => import("@/pages/dashboard/todos/IndexPage.vue"), meta: { title: "Todos", requiresAuth: true } },
				{ path: "dashboard/profile/:id", name: "userProfile", component: () => import("@/pages/dashboard/profile/[id]/IndexPage.vue"), meta: { title: "Profil", requiresAuth: true } }
			]
		}
	]
});

/*
 * The current user's session is only known after the first `fetchUser()`
 * call resolves, so the very first navigation waits for it before any
 * auth-gated redirect decisions are made. Subsequent navigations reuse the
 * already-resolved `user` state instead of re-fetching every time.
 */
let authChecked = false;

router.beforeEach(async to => {
	const { user, fetchUser } = useAuth();

	if (!authChecked) {
		await fetchUser();
		authChecked = true;
	}

	if (to.meta.requiresAuth && !user.value) {
		return { name: "login" };
	}

	if (to.meta.guestOnly && user.value) {
		return { name: "dashboard" };
	}

	return true;
});

router.afterEach(to => {
	document.title = `${to.meta.title} | Toby's Vue Dashboard`;
});

export default router;
