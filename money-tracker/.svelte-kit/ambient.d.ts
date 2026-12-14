
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/private';
 * 
 * console.log(ENVIRONMENT); // => "production"
 * console.log(PUBLIC_BASE_URL); // => throws error during build
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/private' {
	export const npm_command: string;
	export const npm_config_yes: string;
	export const GHOSTTY_BIN_DIR: string;
	export const npm_config_userconfig: string;
	export const COLORTERM: string;
	export const CSF_MDTVTexturesDirectory: string;
	export const npm_config_cache: string;
	export const PIP_NO_INPUT: string;
	export const LESS: string;
	export const TERM_PROGRAM_VERSION: string;
	export const COMPOSER_NO_INTERACTION: string;
	export const CSF_DrawPluginDefaults: string;
	export const OMPCODE: string;
	export const QT_WAYLAND_DISABLE_WINDOWDECORATION: string;
	export const TF_IN_AUTOMATION: string;
	export const PNPM_UPDATE_NOTIFIER: string;
	export const NODE: string;
	export const VSSCRIPT_PATH: string;
	export const GLAB_PAGER: string;
	export const CSF_LANGUAGE: string;
	export const PI_TERMINAL_OWNER_PID: string;
	export const CSF_MIGRATION_TYPES: string;
	export const CLOUDSDK_CORE_DISABLE_PROMPTS: string;
	export const GRADLE_HOME: string;
	export const AGENT: string;
	export const MEMORY_PRESSURE_WRITE: string;
	export const COLOR: string;
	export const npm_config_local_prefix: string;
	export const PI_SESSION_FILE: string;
	export const DESKTOP_SESSION: string;
	export const CSF_OCCTResourcePath: string;
	export const npm_config_globalconfig: string;
	export const XCURSOR_SIZE: string;
	export const CSF_STEPDefaults: string;
	export const GPG_TTY: string;
	export const EDITOR: string;
	export const GH_PAGER: string;
	export const XDG_SEAT: string;
	export const GH_PROMPT_DISABLED: string;
	export const PWD: string;
	export const XDG_SESSION_DESKTOP: string;
	export const LOGNAME: string;
	export const QT_QPA_PLATFORMTHEME: string;
	export const XDG_SESSION_TYPE: string;
	export const DRAWHOME: string;
	export const PI_TOUCH_SYNC: string;
	export const GIT_SEQUENCE_EDITOR: string;
	export const PNPM_HOME: string;
	export const npm_config_init_module: string;
	export const SYSTEMD_EXEC_PID: string;
	export const CSF_StandardLiteDefaults: string;
	export const CLAUDECODE: string;
	export const MOTD_SHOWN: string;
	export const GHOSTTY_SHELL_FEATURES: string;
	export const HOME: string;
	export const DELTA_PAGER: string;
	export const SSH_ASKPASS: string;
	export const LANG: string;
	export const XDG_CURRENT_DESKTOP: string;
	export const npm_package_version: string;
	export const MEMORY_PRESSURE_WATCH: string;
	export const WAYLAND_DISPLAY: string;
	export const AWS_PAGER: string;
	export const YARN_ENABLE_PROGRESS_BARS: string;
	export const NIRI_SOCKET: string;
	export const MANAGERPID: string;
	export const INIT_CWD: string;
	export const CSF_ShadersDirectory: string;
	export const CSF_EXCEPTION_PROMPT: string;
	export const CSF_XmlOcafResource: string;
	export const QT_QPA_PLATFORM: string;
	export const PSQL_PAGER: string;
	export const npm_lifecycle_script: string;
	export const CSF_SHMessage: string;
	export const npm_config_npm_version: string;
	export const GHOSTTY_RESOURCES_DIR: string;
	export const OMP_BASH_SESSION: string;
	export const PI_TOUCH_ID: string;
	export const TERMINFO: string;
	export const TERM: string;
	export const npm_package_name: string;
	export const BAT_PAGER: string;
	export const npm_config_prefix: string;
	export const PI_TOUCH_SOCK: string;
	export const USER: string;
	export const YARN_ENABLE_TELEMETRY: string;
	export const GIT_PAGER: string;
	export const PIP_DISABLE_PIP_VERSION_CHECK: string;
	export const CUDA_PATH: string;
	export const CSF_StandardDefaults: string;
	export const CSF_IGESDefaults: string;
	export const MANPAGER: string;
	export const VISUAL: string;
	export const PI_SESSION_ID: string;
	export const DISPLAY: string;
	export const CSF_XCAFDefaults: string;
	export const npm_lifecycle_event: string;
	export const SHLVL: string;
	export const GIT_EDITOR: string;
	export const PAGER: string;
	export const npm_config_fund: string;
	export const SYSTEMD_PAGER: string;
	export const XDG_VTNR: string;
	export const PI_TOOL_CALL_ID: string;
	export const CSF_PluginDefaults: string;
	export const CSF_TObjMessage: string;
	export const XDG_SESSION_ID: string;
	export const MANAGERPIDFDID: string;
	export const npm_config_user_agent: string;
	export const NO_COLOR: string;
	export const CASROOT: string;
	export const CUDA_DISABLE_PERF_BOOST: string;
	export const ROCM_PATH: string;
	export const TF_INPUT: string;
	export const npm_execpath: string;
	export const npm_config_progress: string;
	export const XDG_RUNTIME_DIR: string;
	export const MYSQL_PAGER: string;
	export const HOMEBREW_PAGER: string;
	export const PNPM_DISABLE_SELF_UPDATE_CHECK: string;
	export const NVCC_CCBIN: string;
	export const DEBUGINFOD_URLS: string;
	export const npm_package_json: string;
	export const GCM_INTERACTIVE: string;
	export const LC_ALL: string;
	export const CARGO_TERM_PROGRESS_WHEN: string;
	export const CSF_XSMessage: string;
	export const XCURSOR_THEME: string;
	export const MMGT_CLEAR: string;
	export const XDG_DATA_DIRS: string;
	export const npm_config_noproxy: string;
	export const PATH: string;
	export const CSF_TObjDefaults: string;
	export const npm_config_node_gyp: string;
	export const CI: string;
	export const DBUS_SESSION_BUS_ADDRESS: string;
	export const npm_config_global_prefix: string;
	export const npm_config_update_notifier: string;
	export const MAIL: string;
	export const npm_config_global_ignore_file: string;
	export const npm_config_audit: string;
	export const DRAWDEFAULT: string;
	export const DEBIAN_FRONTEND: string;
	export const GIT_TERMINAL_PROMPT: string;
	export const npm_node_execpath: string;
	export const TERM_PROGRAM: string;
	export const GHOSTTY_SURFACE_ID: string;
	export const _: string;
	export const NODE_ENV: string;
}

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/public';
 * 
 * console.log(ENVIRONMENT); // => throws error during build
 * console.log(PUBLIC_BASE_URL); // => "http://site.com"
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * 
 * console.log(env.ENVIRONMENT); // => "production"
 * console.log(env.PUBLIC_BASE_URL); // => undefined
 * ```
 */
declare module '$env/dynamic/private' {
	export const env: {
		npm_command: string;
		npm_config_yes: string;
		GHOSTTY_BIN_DIR: string;
		npm_config_userconfig: string;
		COLORTERM: string;
		CSF_MDTVTexturesDirectory: string;
		npm_config_cache: string;
		PIP_NO_INPUT: string;
		LESS: string;
		TERM_PROGRAM_VERSION: string;
		COMPOSER_NO_INTERACTION: string;
		CSF_DrawPluginDefaults: string;
		OMPCODE: string;
		QT_WAYLAND_DISABLE_WINDOWDECORATION: string;
		TF_IN_AUTOMATION: string;
		PNPM_UPDATE_NOTIFIER: string;
		NODE: string;
		VSSCRIPT_PATH: string;
		GLAB_PAGER: string;
		CSF_LANGUAGE: string;
		PI_TERMINAL_OWNER_PID: string;
		CSF_MIGRATION_TYPES: string;
		CLOUDSDK_CORE_DISABLE_PROMPTS: string;
		GRADLE_HOME: string;
		AGENT: string;
		MEMORY_PRESSURE_WRITE: string;
		COLOR: string;
		npm_config_local_prefix: string;
		PI_SESSION_FILE: string;
		DESKTOP_SESSION: string;
		CSF_OCCTResourcePath: string;
		npm_config_globalconfig: string;
		XCURSOR_SIZE: string;
		CSF_STEPDefaults: string;
		GPG_TTY: string;
		EDITOR: string;
		GH_PAGER: string;
		XDG_SEAT: string;
		GH_PROMPT_DISABLED: string;
		PWD: string;
		XDG_SESSION_DESKTOP: string;
		LOGNAME: string;
		QT_QPA_PLATFORMTHEME: string;
		XDG_SESSION_TYPE: string;
		DRAWHOME: string;
		PI_TOUCH_SYNC: string;
		GIT_SEQUENCE_EDITOR: string;
		PNPM_HOME: string;
		npm_config_init_module: string;
		SYSTEMD_EXEC_PID: string;
		CSF_StandardLiteDefaults: string;
		CLAUDECODE: string;
		MOTD_SHOWN: string;
		GHOSTTY_SHELL_FEATURES: string;
		HOME: string;
		DELTA_PAGER: string;
		SSH_ASKPASS: string;
		LANG: string;
		XDG_CURRENT_DESKTOP: string;
		npm_package_version: string;
		MEMORY_PRESSURE_WATCH: string;
		WAYLAND_DISPLAY: string;
		AWS_PAGER: string;
		YARN_ENABLE_PROGRESS_BARS: string;
		NIRI_SOCKET: string;
		MANAGERPID: string;
		INIT_CWD: string;
		CSF_ShadersDirectory: string;
		CSF_EXCEPTION_PROMPT: string;
		CSF_XmlOcafResource: string;
		QT_QPA_PLATFORM: string;
		PSQL_PAGER: string;
		npm_lifecycle_script: string;
		CSF_SHMessage: string;
		npm_config_npm_version: string;
		GHOSTTY_RESOURCES_DIR: string;
		OMP_BASH_SESSION: string;
		PI_TOUCH_ID: string;
		TERMINFO: string;
		TERM: string;
		npm_package_name: string;
		BAT_PAGER: string;
		npm_config_prefix: string;
		PI_TOUCH_SOCK: string;
		USER: string;
		YARN_ENABLE_TELEMETRY: string;
		GIT_PAGER: string;
		PIP_DISABLE_PIP_VERSION_CHECK: string;
		CUDA_PATH: string;
		CSF_StandardDefaults: string;
		CSF_IGESDefaults: string;
		MANPAGER: string;
		VISUAL: string;
		PI_SESSION_ID: string;
		DISPLAY: string;
		CSF_XCAFDefaults: string;
		npm_lifecycle_event: string;
		SHLVL: string;
		GIT_EDITOR: string;
		PAGER: string;
		npm_config_fund: string;
		SYSTEMD_PAGER: string;
		XDG_VTNR: string;
		PI_TOOL_CALL_ID: string;
		CSF_PluginDefaults: string;
		CSF_TObjMessage: string;
		XDG_SESSION_ID: string;
		MANAGERPIDFDID: string;
		npm_config_user_agent: string;
		NO_COLOR: string;
		CASROOT: string;
		CUDA_DISABLE_PERF_BOOST: string;
		ROCM_PATH: string;
		TF_INPUT: string;
		npm_execpath: string;
		npm_config_progress: string;
		XDG_RUNTIME_DIR: string;
		MYSQL_PAGER: string;
		HOMEBREW_PAGER: string;
		PNPM_DISABLE_SELF_UPDATE_CHECK: string;
		NVCC_CCBIN: string;
		DEBUGINFOD_URLS: string;
		npm_package_json: string;
		GCM_INTERACTIVE: string;
		LC_ALL: string;
		CARGO_TERM_PROGRESS_WHEN: string;
		CSF_XSMessage: string;
		XCURSOR_THEME: string;
		MMGT_CLEAR: string;
		XDG_DATA_DIRS: string;
		npm_config_noproxy: string;
		PATH: string;
		CSF_TObjDefaults: string;
		npm_config_node_gyp: string;
		CI: string;
		DBUS_SESSION_BUS_ADDRESS: string;
		npm_config_global_prefix: string;
		npm_config_update_notifier: string;
		MAIL: string;
		npm_config_global_ignore_file: string;
		npm_config_audit: string;
		DRAWDEFAULT: string;
		DEBIAN_FRONTEND: string;
		GIT_TERMINAL_PROMPT: string;
		npm_node_execpath: string;
		TERM_PROGRAM: string;
		GHOSTTY_SURFACE_ID: string;
		_: string;
		NODE_ENV: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://example.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.ENVIRONMENT); // => undefined, not public
 * console.log(env.PUBLIC_BASE_URL); // => "http://example.com"
 * ```
 * 
 * ```
 * 
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
