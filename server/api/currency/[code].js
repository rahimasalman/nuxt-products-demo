export default defineEventHandler(async (event) => {

	const code = getRouterParam(event, "code");
	const {currencyKey} = useRuntimeConfig(event);

	const {data} = await $fetch("https://api.currencyapi.com/v3/latest", {
		query: {apiKey: currencyKey, currencies: code}
	});
	return data;
});
