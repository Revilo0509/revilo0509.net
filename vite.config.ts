import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
    staged: {
        "*": "vp check --fix",
    },
    lint: {
        jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
        categories: {
            correctness: "error",
        },
        rules: {
            "no-empty": "error",
            "no-fallthrough": "error",
            "no-var": "error",
            "prefer-const": "error",
            "typescript/ban-ts-comment": "error",
            "typescript/no-explicit-any": "error",
            "vite-plus/prefer-vite-plus-imports": "error",
        },
        options: {
            typeAware: true,
        },
    },
    fmt: {
        useTabs: false,
        tabWidth: 4,
        singleQuote: false,
        trailingComma: "es5",
        printWidth: 200,
        sortTailwindcss: {
            stylesheet: "./src/routes/layout.css",
        },
        sortPackageJson: false,
        ignorePatterns: ["package-lock.json", "pnpm-lock.yaml", "yarn.lock", "bun.lock", "bun.lockb", "/static/"],
    },
    plugins: [
        tailwindcss(),
        sveltekit({
            compilerOptions: {
                // Force runes mode, except for libraries.
                runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true),
            },
            adapter: adapter(),
        }),
    ],
});
