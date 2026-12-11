import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";

function warnAboutDevPlaceholders(): Plugin {
	let isProductionBuild = false;

	return {
		name: "warn-about-dev-placeholders",
		enforce: "pre",
		apply: "build",
		configResolved(config) {
			isProductionBuild = config.mode === "production";
		},
		transform(code, id) {
			if (!isProductionBuild || !id.includes("/src/")) {
				return null;
			}

			const count = code.match(/<DevPlaceholder\b/g)?.length ?? 0;
			if (count > 0) {
				this.warn(
					`${count} DevPlaceholder component(s) found in ${id}. Remove them before production.`,
				);
			}

			return null;
		},
	};
}

// https://vite.dev/config/
export default defineConfig({
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	server: {
		host: "0.0.0.0",
		proxy: {
			"/api": {
				target: "http://localhost:3000",
			},
		},
	},
	devtools: {
		// Remove this `apply` property to enable devtools for build as well
		apply: "serve",
	},
	plugins: [react(), warnAboutDevPlaceholders()],
});
