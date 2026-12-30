import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "ee-bbb",
		compatibilityDate: "2025-09-27",
		compatibilityFlags: [
			"nodejs_compat",
			"global_fetch_strictly_public",
		],
		entrypoint: "src/server/index.tsx",
		observability: {
			enabled: true,
		},
		env: {
			DEV: bindings.text("false"),
			ASSETS: bindings.assets(),
		},
	},
});
