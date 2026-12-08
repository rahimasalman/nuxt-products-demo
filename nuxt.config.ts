// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: {enabled: true},
	modules: ["@nuxtjs/tailwindcss"],
	app: {
		head: {
			title: "Nuxt Products Demo",
			meta: [
				{name: "description", content: "Everything about Nuxt 4, it is a simple Nuxt 4 page about some products"}
			],
			link: [
				{rel: "stylesheet", href: "https://fonts.googleapis.com/icon?family=Material+Icons"}
			]
		}
	},
	runtimeConfig: {
		currencyKey: process.env.CURRENCY_API_KEY
	}
});
