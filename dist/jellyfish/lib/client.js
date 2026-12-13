window.__ModuleLoader__.load({
	id: "dsh-background-style-plugin",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");

		const css = ".JJnuNG_row{border-bottom:.5px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);gap:16px;min-width:0;padding:18px 0;display:grid}.JJnuNG_header,.JJnuNG_footer,.JJnuNG_controlHeading{justify-content:space-between;align-items:center;gap:12px;display:flex}.JJnuNG_copy{gap:4px;min-width:0;display:grid}.JJnuNG_title{font-size:14px;font-weight:600;line-height:20px}.JJnuNG_description,.JJnuNG_savedHint{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.JJnuNG_toggle{flex-shrink:0;width:38px;height:22px;position:relative}.JJnuNG_toggle input{opacity:0;cursor:pointer;z-index:1;width:100%;height:100%;margin:0;position:absolute;inset:0}.JJnuNG_switchTrack{background:var(--dsw-alias-border-l4);border-radius:20px;transition:background .16s;position:absolute;inset:0}.JJnuNG_switchTrack:after{content:\"\";background:#fff;border-radius:50%;width:16px;height:16px;transition:transform .16s;position:absolute;top:3px;left:3px;box-shadow:0 1px 3px #0000002e}.JJnuNG_toggle input:checked+.JJnuNG_switchTrack{background:var(--dsw-alias-brand-primary)}.JJnuNG_toggle input:checked+.JJnuNG_switchTrack:after{transform:translate(16px)}.JJnuNG_toggle input:focus-visible+.JJnuNG_switchTrack{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:3px}.JJnuNG_modelSelector{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);border-radius:10px;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;padding:3px;display:grid}.JJnuNG_modelOption{appearance:none;min-width:0;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:7px;padding:7px 5px;font-family:inherit;font-size:12px;line-height:18px}.JJnuNG_modelOption[aria-pressed=true]{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:0 1px 4px #00000014}.JJnuNG_modelOption:hover{color:var(--dsw-alias-label-primary)}.JJnuNG_modelHint{color:var(--dsw-alias-label-tertiary);font-size:10px}.JJnuNG_presets{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.JJnuNG_preset{appearance:none;text-align:left;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);min-width:0;color:inherit;cursor:pointer;border-radius:11px;gap:4px;padding:7px;font-family:inherit;transition:border-color .16s,background .16s;display:grid}.JJnuNG_preset:hover,.JJnuNG_preset[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary)}.JJnuNG_preset[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover)}.JJnuNG_preset:focus-visible,.JJnuNG_reset:focus-visible,.JJnuNG_modelOption:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}.JJnuNG_presetArt{background:radial-gradient(circle at 18% 25%,#a4d9ff 0 .6px,#0000 1px),radial-gradient(circle at 78% 42%,#b9dbff 0 .7px,#0000 1px),radial-gradient(circle at 54% 76%,#96bcec 0 .7px,#0000 1px),linear-gradient(160deg,#020915,#0e2a48);border-radius:6px;height:46px;margin-bottom:3px;display:block;position:relative;overflow:hidden}.JJnuNG_jellyBell,.JJnuNG_jellySmall{background:linear-gradient(#95c8ff99,#6bb0ee40 75%,#f7d396b3);border-radius:60% 60% 35% 35%;width:20px;height:15px;position:absolute;top:8px;left:30%;box-shadow:0 0 13px #64afff59}.JJnuNG_jellyBell:after,.JJnuNG_jellySmall:after{content:\"\";border-left:1px dotted #a7d8ffbf;border-right:1px dotted #f3b0dc8c;width:12px;height:14px;position:absolute;top:14px;left:3px;transform:skew(-8deg)}.JJnuNG_jellySmall{opacity:.65;top:20px;left:68%;transform:scale(.55)}.JJnuNG_preset[data-preset=dream] .JJnuNG_presetArt{background:radial-gradient(at 40%,#26305b,#0a1737 80%)}.JJnuNG_preset[data-preset=dream] .JJnuNG_jellyBell{left:40%;transform:scale(1.2);box-shadow:0 0 18px #9d9eff99}.JJnuNG_preset[data-preset=minimal] .JJnuNG_jellyBell,.JJnuNG_preset[data-preset=minimal] .JJnuNG_jellySmall{display:none}.JJnuNG_presetTitle{overflow-wrap:anywhere;font-size:12px;font-weight:600;line-height:17px}.JJnuNG_presetHint{color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px}.JJnuNG_controls{grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:16px 22px;display:grid}.JJnuNG_control{gap:6px;min-width:0;font-size:12px;line-height:18px;display:grid}.JJnuNG_controlHeading output{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:11px}.JJnuNG_control input{width:100%;min-width:0;height:16px;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;margin:0}.JJnuNG_hint{color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:14px}.JJnuNG_footer{align-items:flex-start;padding-top:2px}.JJnuNG_savedHint{font-size:10px;line-height:16px}.JJnuNG_reset{appearance:none;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:3px;flex-shrink:0;padding:2px 0;font-size:11px;line-height:16px}.JJnuNG_reset:hover{color:var(--dsw-alias-brand-primary)}@media (prefers-reduced-motion:reduce){.JJnuNG_switchTrack,.JJnuNG_switchTrack:after,.JJnuNG_preset{transition:none}}";
		const tagId = "dsh-background-style-plugin/BackgroundSettingsRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-background-style-plugin";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var BackgroundSettingsRow_module_css_default = {
			"control": "JJnuNG_control",
			"controlHeading": "JJnuNG_controlHeading",
			"controls": "JJnuNG_controls",
			"copy": "JJnuNG_copy",
			"description": "JJnuNG_description",
			"footer": "JJnuNG_footer",
			"header": "JJnuNG_header",
			"hint": "JJnuNG_hint",
			"jellyBell": "JJnuNG_jellyBell",
			"jellySmall": "JJnuNG_jellySmall",
			"modelHint": "JJnuNG_modelHint",
			"modelOption": "JJnuNG_modelOption",
			"modelSelector": "JJnuNG_modelSelector",
			"preset": "JJnuNG_preset",
			"presetArt": "JJnuNG_presetArt",
			"presetHint": "JJnuNG_presetHint",
			"presetTitle": "JJnuNG_presetTitle",
			"presets": "JJnuNG_presets",
			"reset": "JJnuNG_reset",
			"row": "JJnuNG_row",
			"savedHint": "JJnuNG_savedHint",
			"switchTrack": "JJnuNG_switchTrack",
			"title": "JJnuNG_title",
			"toggle": "JJnuNG_toggle"
		};
		const DEFAULT_PREFERENCES = Object.freeze({
			enabled: true,
			model: "2.0",
			intensity: 100,
			count: 6,
			brightness: 80,
			size: 100,
			stars: 60,
			transparency: 70
		});
		function bounded(value, minimum, maximum, fallback) {
			return typeof value === "number" && Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, Math.round(value))) : fallback;
		}
		function isRecord(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		function normalizeIntensity(value) {
			return bounded(value, 0, 200, 100);
		}
		function normalizeCount(value) {
			return bounded(value, 0, 12, 6);
		}
		/** Normalize current settings without applying a legacy speed conversion. */
		function normalizePreferences(value) {
			const record = isRecord(value) ? value : {};
			return {
				enabled: record.enabled === void 0 ? DEFAULT_PREFERENCES.enabled : record.enabled === true,
				model: record.model === "1.0" || record.model === "2.0" ? record.model : DEFAULT_PREFERENCES.model,
				intensity: normalizeIntensity(record.intensity),
				count: normalizeCount(record.count),
				brightness: bounded(record.brightness, 0, 100, 80),
				size: bounded(record.size, 50, 150, 100),
				stars: bounded(record.stars, 0, 100, 60),
				transparency: bounded(record.transparency, 0, 100, 70)
			};
		}
		/** Read versioned settings and migrate the original combined motion-strength control. */
		function parsePreferences(raw) {
			if (raw === null) return { ...DEFAULT_PREFERENCES };
			try {
				const parsed = JSON.parse(raw);
				if (isRecord(parsed)) {
					if (parsed.version === 2 || [
						"model",
						"brightness",
						"size",
						"stars",
						"transparency"
					].some((key) => Object.hasOwn(parsed, key))) return normalizePreferences(parsed);
					const oldStrength = bounded(parsed.intensity, 0, 100, 65);
					return normalizePreferences({
						...parsed,
						enabled: parsed.enabled === true,
						model: "1.0",
						intensity: oldStrength === 0 ? 0 : Math.round((.4 + .008 * oldStrength) * 100),
						brightness: Math.min(100, Math.round((.26 + .0072 * oldStrength) / .728 * 80))
					});
				}
			} catch {}
			return {
				...DEFAULT_PREFERENCES,
				enabled: false
			};
		}


		const PRESETS = [
			{
				id: "quiet",
				title: "presetQuiet",
				hint: "presetQuietHint",
				settings: {
					enabled: true,
					intensity: 60,
					count: 4,
					brightness: 60,
					size: 100,
					stars: 40,
					transparency: 70
				}
			},
			{
				id: "dream",
				title: "presetDream",
				hint: "presetDreamHint",
				settings: {
					enabled: true,
					intensity: 100,
					count: 9,
					brightness: 95,
					size: 110,
					stars: 75,
					transparency: 80
				}
			},
			{
				id: "minimal",
				title: "presetMinimal",
				hint: "presetMinimalHint",
				settings: {
					enabled: true,
					intensity: 35,
					count: 0,
					brightness: 60,
					size: 100,
					stars: 45,
					transparency: 55
				}
			}
		];
		const CONTROLS = [
			{
				field: "count",
				hint: "countHint",
				min: 0,
				max: 12,
				unit: ""
			},
			{
				field: "intensity",
				hint: "intensityHint",
				min: 0,
				max: 200,
				unit: "%"
			},
			{
				field: "brightness",
				hint: "brightnessHint",
				min: 0,
				max: 100,
				unit: "%"
			},
			{
				field: "size",
				hint: "sizeHint",
				min: 50,
				max: 150,
				unit: "%"
			},
			{
				field: "stars",
				hint: "starsHint",
				min: 0,
				max: 100,
				unit: "%"
			},
			{
				field: "transparency",
				hint: "transparencyHint",
				min: 0,
				max: 100,
				unit: "%"
			}
		];
		/** Compact, responsive atmosphere presets and independent scene controls. */
		function BackgroundSettingsRow({ t, useStore, update }) {
			const settings = useStore((state) => state);
			return (0, react_jsx_runtime.jsxs)("section", {
				className: BackgroundSettingsRow_module_css_default.row,
				"aria-label": t("title"),
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						className: BackgroundSettingsRow_module_css_default.header,
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: BackgroundSettingsRow_module_css_default.copy,
							children: [(0, react_jsx_runtime.jsx)("div", {
								className: BackgroundSettingsRow_module_css_default.title,
								children: t("title")
							}), (0, react_jsx_runtime.jsx)("div", {
								className: BackgroundSettingsRow_module_css_default.description,
								children: t("description")
							})]
						}), (0, react_jsx_runtime.jsxs)("label", {
							className: BackgroundSettingsRow_module_css_default.toggle,
							children: [(0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: settings.enabled,
								"aria-label": t("enable"),
								onChange: (event) => {
									update({ enabled: event.currentTarget.checked });
								}
							}), (0, react_jsx_runtime.jsx)("span", {
								className: BackgroundSettingsRow_module_css_default.switchTrack,
								"aria-hidden": "true"
							})]
						})]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: BackgroundSettingsRow_module_css_default.modelSelector,
						role: "group",
						"aria-label": t("model"),
						children: [(0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: BackgroundSettingsRow_module_css_default.modelOption,
							"aria-pressed": settings.model === "1.0",
							onClick: () => {
								update({ model: "1.0" });
							},
							children: [(0, react_jsx_runtime.jsx)("span", { children: t("modelClassic") }), (0, react_jsx_runtime.jsxs)("span", {
								className: BackgroundSettingsRow_module_css_default.modelHint,
								children: [" · ", t("modelClassicHint")]
							})]
						}), (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: BackgroundSettingsRow_module_css_default.modelOption,
							"aria-pressed": settings.model === "2.0",
							onClick: () => {
								update({ model: "2.0" });
							},
							children: [(0, react_jsx_runtime.jsx)("span", { children: t("modelFlow") }), (0, react_jsx_runtime.jsxs)("span", {
								className: BackgroundSettingsRow_module_css_default.modelHint,
								children: [" · ", t("modelFlowHint")]
							})]
						})]
					}),
					(0, react_jsx_runtime.jsx)("div", {
						className: BackgroundSettingsRow_module_css_default.presets,
						role: "group",
						"aria-label": t("presets"),
						children: PRESETS.map((preset) => {
							const selected = Object.entries(preset.settings).every(([key, value]) => settings[key] === value);
							return (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: BackgroundSettingsRow_module_css_default.preset,
								"data-preset": preset.id,
								"aria-pressed": selected,
								onClick: () => {
									update({ ...preset.settings });
								},
								children: [
									(0, react_jsx_runtime.jsxs)("span", {
										className: BackgroundSettingsRow_module_css_default.presetArt,
										"aria-hidden": "true",
										children: [(0, react_jsx_runtime.jsx)("span", { className: BackgroundSettingsRow_module_css_default.jellyBell }), (0, react_jsx_runtime.jsx)("span", { className: BackgroundSettingsRow_module_css_default.jellySmall })]
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: BackgroundSettingsRow_module_css_default.presetTitle,
										children: t(preset.title)
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: BackgroundSettingsRow_module_css_default.presetHint,
										children: t(preset.hint)
									})
								]
							}, preset.id);
						})
					}),
					(0, react_jsx_runtime.jsx)("div", {
						className: BackgroundSettingsRow_module_css_default.controls,
						children: CONTROLS.map((control) => (0, react_jsx_runtime.jsxs)("label", {
							className: BackgroundSettingsRow_module_css_default.control,
							children: [
								(0, react_jsx_runtime.jsxs)("span", {
									className: BackgroundSettingsRow_module_css_default.controlHeading,
									children: [(0, react_jsx_runtime.jsx)("span", { children: t(control.field) }), (0, react_jsx_runtime.jsxs)("output", { children: [settings[control.field], control.unit] })]
								}),
								(0, react_jsx_runtime.jsx)("input", {
									type: "range",
									min: control.min,
									max: control.max,
									step: "1",
									value: settings[control.field],
									"aria-label": t(control.field),
									onChange: (event) => {
										update({ [control.field]: Number(event.currentTarget.value) });
									}
								}),
								(0, react_jsx_runtime.jsx)("span", {
									className: BackgroundSettingsRow_module_css_default.hint,
									children: t(control.hint)
								})
							]
						}, control.field))
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: BackgroundSettingsRow_module_css_default.footer,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: BackgroundSettingsRow_module_css_default.savedHint,
							children: t("savedHint")
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: BackgroundSettingsRow_module_css_default.reset,
							title: t("resetHint"),
							onClick: () => {
								update({
									...DEFAULT_PREFERENCES,
									enabled: settings.enabled,
									model: settings.model
								});
							},
							children: t("reset")
						})]
					})
				]
			});
		}


		/** Declare the settings row's only write path. */
		function createBackgroundSettingsStore() {
			return (0, _deepseek_ai_dsh_client_store.defineStore)({
				init: () => ({
					...DEFAULT_PREFERENCES,
					enabled: false
				}),
				actions: { sync: (draft, settings) => {
					Object.assign(draft, settings);
				} }
			});
		}


		/** Chinese copy for the feature-owned General settings row. */
		const zh = {
			title: "深海字符水母",
			description: "为整个界面添一片会呼吸的深海。",
			enable: "启用深海背景",
			model: "水母形态",
			modelClassic: "水母 1.0",
			modelClassicHint: "经典",
			modelFlow: "水母 2.0",
			modelFlowHint: "流光",
			presets: "选择氛围",
			presetQuiet: "静谧深海",
			presetQuietHint: "慢游 · 柔光",
			presetDream: "梦幻水族馆",
			presetDreamHint: "丰盈 · 明亮",
			presetMinimal: "极简星空",
			presetMinimalHint: "星点 · 留白",
			intensity: "游动速度",
			intensityHint: "0 时画面静止",
			count: "水母数量",
			countHint: "0 时仅保留星点",
			brightness: "水母亮度",
			brightnessHint: "柔和到明亮",
			size: "水母大小",
			sizeHint: "以默认大小为 100%",
			stars: "星点密度",
			starsHint: "0 时隐藏星点",
			transparency: "面板透明度",
			transparencyHint: "越高，背景越清晰",
			reset: "重置参数",
			resetHint: "恢复默认参数，保留水母形态与背景开关",
			savedHint: "调整即时生效，并在此浏览器中保存。"
		};
		/** English copy with the same keys. */
		const en = {
			title: "Deep-sea ASCII jellyfish",
			description: "A softly breathing ocean across your entire workspace.",
			enable: "Enable deep-sea background",
			model: "Jellyfish model",
			modelClassic: "Jellyfish 1.0",
			modelClassicHint: "Classic",
			modelFlow: "Jellyfish 2.0",
			modelFlowHint: "Luminous",
			presets: "Choose an atmosphere",
			presetQuiet: "Quiet ocean",
			presetQuietHint: "Slow · Soft",
			presetDream: "Dream aquarium",
			presetDreamHint: "Full · Luminous",
			presetMinimal: "Minimal stars",
			presetMinimalHint: "Stars · Space",
			intensity: "Swimming speed",
			intensityHint: "0 keeps the scene still",
			count: "Jellyfish count",
			countHint: "0 keeps only the stars",
			brightness: "Jellyfish brightness",
			brightnessHint: "Soft to luminous",
			size: "Jellyfish size",
			sizeHint: "100% is the original size",
			stars: "Star density",
			starsHint: "0 hides the stars",
			transparency: "Panel transparency",
			transparencyHint: "Higher reveals more background",
			reset: "Reset controls",
			resetHint: "Restore default controls and keep the current model and background on or off",
			savedHint: "Changes apply instantly and are saved in this browser."
		};


		/** Canvas scene kept separate from the DSH UI tree and all pointer handling. */
		const JELLYFISH = [
			{
				x: .24,
				y: .42,
				size: .115,
				speed: 9,
				phase: .08,
				tint: 0
			},
			{
				x: .71,
				y: .27,
				size: .16,
				speed: 12,
				phase: .47,
				tint: 1
			},
			{
				x: .89,
				y: .81,
				size: .09,
				speed: 7,
				phase: .7,
				tint: 0
			},
			{
				x: .42,
				y: .94,
				size: .072,
				speed: 6,
				phase: .25,
				tint: 1
			},
			{
				x: .06,
				y: .08,
				size: .082,
				speed: 8,
				phase: .85,
				tint: 1
			},
			{
				x: .58,
				y: .63,
				size: .058,
				speed: 5,
				phase: .61,
				tint: 0
			},
			...Array.from({ length: 6 }, (_, index) => ({
				x: (.35 + index * .61803398875) % 1,
				y: .05 + random(index + 1300) * .85,
				size: .052 + random(index + 1400) * .045,
				speed: 5 + random(index + 1500) * 5,
				phase: random(index + 1600),
				tint: index % 2
			}))
		];
		const DENSE = "S%X8@#";
		const SPARSE = "'.:o";
		const STAR_CAPACITY = 240;
		const STARS = Array.from({ length: STAR_CAPACITY }, (_, index) => ({
			x: random(index + 11),
			y: random(index + 1e3),
			speed: 1.4 + random(index + 400) * 3,
			twinkle: .45 + random(index + 70) * .8,
			glyph: index % 17 === 0 ? "*" : index % 11 === 0 ? "+" : index % 4 === 0 ? "·" : "."
		}));
		const BELL_CELLS = JELLYFISH.map((_, index) => {
			const cells = [];
			for (let row = 0; row <= 12; row += 1) {
				const y = -1 + row / 10;
				for (let column = 0; column <= 24; column += 1) {
					const x = -1 + column / 12;
					const radius = x * x + ((y + .16) / .84) ** 2;
					if (radius > 1 || random(index * 3e3 + row * 103 + column) < .045) continue;
					cells.push({
						x,
						y,
						edge: radius > .76,
						gold: Math.max(0, 1 - Math.abs(y - (-.18 + x * x * .38)) * 6.5) * (1 - Math.abs(x) ** 4),
						glint: Math.exp(-((x + .29) ** 2 * 8 + (y + .65) ** 2 * 28)),
						light: clamp(1 - radius * .55 + random(row * 67 + column * 41) * .16, 0, 1),
						glyph: Math.floor(random(index * 7e3 + row * 137 + column * 23) * 24),
						sparkle: radius < .76 && random(row * 331 + column * 719 + index * 7) > .98
					});
				}
			}
			return cells;
		});
		function random(seed) {
			const value = Math.sin(seed * 127.1 + 78.233) * 43758.5453;
			return value - Math.floor(value);
		}
		function clamp(value, low, high) {
			return Math.min(high, Math.max(low, value));
		}
		function ease(t) {
			return t * t * (3 - 2 * t);
		}
		function appearance(options) {
			const bounded = (value, fallback, low, high) => typeof value === "number" && Number.isFinite(value) ? clamp(value, low, high) : fallback;
			return {
				brightness: bounded(options?.brightness, 80, 0, 100),
				size: bounded(options?.size, 100, 50, 150),
				stars: bounded(options?.stars, 60, 0, 100),
				model: options?.model === "1.0" ? "1.0" : "2.0"
			};
		}
		/** Owns one fixed canvas, its animation frame, and all environment listeners. */
		var AbyssScene = class {
			canvas;
			context;
			background;
			backgroundContext;
			halos;
			motion = matchMedia("(prefers-reduced-motion: reduce)");
			frame = 0;
			lastTick = 0;
			lastPaint = 0;
			seconds = 0;
			width = 0;
			height = 0;
			intensity;
			count;
			appearance;
			readingShade;
			onResize = () => {
				this.resize();
			};
			onVisibility = () => {
				this.resume();
			};
			onMotion = () => {
				this.resume();
			};
			tick = (now) => {
				const delta = this.lastTick === 0 ? 0 : clamp((now - this.lastTick) / 1e3, 0, .1);
				this.lastTick = now;
				this.seconds += delta * this.intensity / 100;
				if (now - this.lastPaint >= 30) {
					this.lastPaint = now;
					this.paint();
				}
				this.frame = requestAnimationFrame(this.tick);
			};
			/** Mount the background canvas and start only when motion is allowed. */
			constructor(intensity = 100, count = 6, options) {
				this.intensity = normalizeIntensity(intensity);
				this.count = normalizeCount(count);
				this.appearance = appearance(options);
				this.canvas = document.createElement("canvas");
				this.background = document.createElement("canvas");
				this.canvas.dataset.dshAbyssCanvas = "";
				this.canvas.setAttribute("aria-hidden", "true");
				const context = this.canvas.getContext("2d", { alpha: false });
				const backgroundContext = this.background.getContext("2d", { alpha: false });
				if (context === null || backgroundContext === null) throw new Error("The deep-sea background needs a 2D canvas context");
				this.context = context;
				this.backgroundContext = backgroundContext;
				this.halos = ["111, 189, 255", "164, 148, 255"].map((color) => {
					const halo = document.createElement("canvas");
					halo.width = 128;
					halo.height = 128;
					const haloContext = halo.getContext("2d");
					if (haloContext === null) throw new Error("The deep-sea background needs a 2D canvas context");
					const glow = haloContext.createRadialGradient(64, 64, 0, 64, 64, 64);
					glow.addColorStop(0, `rgba(${color}, 0.3)`);
					glow.addColorStop(.4, `rgba(${color}, 0.12)`);
					glow.addColorStop(1, `rgba(${color}, 0)`);
					haloContext.fillStyle = glow;
					haloContext.fillRect(0, 0, 128, 128);
					return halo;
				});
				document.body.append(this.canvas);
				window.addEventListener("resize", this.onResize);
				document.addEventListener("visibilitychange", this.onVisibility);
				this.motion.addEventListener("change", this.onMotion);
				this.resize();
				this.resume();
			}
			/** Change only animation speed, preserving its current phase. */
			setIntensity(intensity) {
				this.intensity = normalizeIntensity(intensity);
				this.refresh();
			}
			/** Repaint visual choices without changing animation time or mounting canvases. */
			setAppearance(options) {
				const previousModel = this.appearance.model;
				this.appearance = appearance(options);
				if (this.appearance.model !== previousModel) this.cacheBackground();
				this.refresh();
			}
			/** Update the population immediately while keeping existing paths and phases. */
			setCount(count) {
				this.count = normalizeCount(count);
				this.refresh();
			}
			/** Remove every resource owned by this plugin instance. */
			dispose() {
				cancelAnimationFrame(this.frame);
				window.removeEventListener("resize", this.onResize);
				document.removeEventListener("visibilitychange", this.onVisibility);
				this.motion.removeEventListener("change", this.onMotion);
				this.canvas.remove();
				this.background.width = 0;
				this.background.height = 0;
				for (const halo of this.halos) {
					halo.width = 0;
					halo.height = 0;
				}
			}
			resize() {
				this.width = Math.max(1, window.innerWidth);
				this.height = Math.max(1, window.innerHeight);
				const ratio = Math.min(window.devicePixelRatio || 1, 2);
				this.canvas.width = Math.round(this.width * ratio);
				this.canvas.height = Math.round(this.height * ratio);
				this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
				this.cacheBackground();
				if (!document.hidden) this.paint();
			}
			canAnimate() {
				return !this.motion.matches && this.intensity > 0 && (this.appearance.stars > 0 || this.count > 0 && this.appearance.brightness > 0);
			}
			/** Keep the running clock intact while adjusting visible settings. */
			refresh() {
				if (document.hidden) return;
				if (this.frame !== 0 && this.canAnimate()) {
					this.paint();
					return;
				}
				this.resume();
			}
			resume() {
				cancelAnimationFrame(this.frame);
				this.frame = 0;
				this.lastTick = 0;
				this.lastPaint = 0;
				if (document.hidden) return;
				this.paint();
				if (!this.canAnimate()) return;
				this.frame = requestAnimationFrame(this.tick);
			}
			/** Cache static colors and grid at CSS resolution to limit extra canvas memory. */
			cacheBackground() {
				this.background.width = this.width;
				this.background.height = this.height;
				const ctx = this.backgroundContext;
				const { width, height } = this;
				const legacy = this.appearance.model === "1.0";
				const bottomGlow = ctx.createRadialGradient(width * .5, height * 1.03, 0, width * .5, height * 1.03, Math.max(width, height) * .92);
				bottomGlow.addColorStop(0, legacy ? "#123d66" : "#163c61");
				bottomGlow.addColorStop(.55, legacy ? "#0a2346" : "#091f3d");
				bottomGlow.addColorStop(1, legacy ? "#030817" : "#030918");
				ctx.fillStyle = bottomGlow;
				ctx.fillRect(0, 0, width, height);
				ctx.strokeStyle = legacy ? "rgba(132, 185, 245, 0.025)" : "rgba(132, 185, 245, 0.035)";
				ctx.lineWidth = 1;
				ctx.beginPath();
				for (let x = 0; x < width; x += 27) {
					ctx.moveTo(x + .5, 0);
					ctx.lineTo(x + .5, height);
				}
				for (let y = 0; y < height; y += 27) {
					ctx.moveTo(0, y + .5);
					ctx.lineTo(width, y + .5);
				}
				ctx.stroke();
				this.readingShade = this.context.createRadialGradient(width * .52, height * .48, 35, width * .52, height * .48, Math.max(280, width * .38));
				this.readingShade.addColorStop(0, legacy ? "rgba(3, 8, 23, 0.37)" : "rgba(3, 8, 23, 0.08)");
				this.readingShade.addColorStop(1, "rgba(3, 8, 23, 0)");
			}
			paint() {
				const ctx = this.context;
				const { width, height } = this;
				ctx.drawImage(this.background, 0, 0, width, height);
				const legacy = this.appearance.model === "1.0";
				if (legacy) this.drawLegacyStars(this.seconds / .92);
				else this.drawStars(this.seconds);
				if (this.appearance.brightness > 0) for (let i = 0; i < this.count; i += 1) {
					const jellyfish = JELLYFISH[i];
					if (jellyfish === void 0) continue;
					if (legacy) this.drawLegacyJellyfish(jellyfish, i, this.seconds);
					else this.drawJellyfish(jellyfish, i, this.seconds);
				}
				if (this.readingShade !== void 0) {
					ctx.fillStyle = this.readingShade;
					ctx.fillRect(0, 0, width, height);
				}
			}
			drawLegacyStars(seconds) {
				const ctx = this.context;
				const strength = .7549999999999999;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.font = "10px monospace";
				for (let i = 0; i < Math.round(125 * this.appearance.stars / 60); i += 1) {
					const x = random(i + 11) * this.width;
					const shift = seconds * (1.4 + random(i + 400) * 3);
					const y = ((random(i + 1e3) * this.height - shift) % this.height + this.height) % this.height;
					ctx.fillStyle = `rgba(189, 222, 255, ${(.08 + .22 * (.55 + .45 * Math.sin(seconds * (.5 + random(i + 70)) + i))) * strength})`;
					ctx.fillText(i % 13 === 0 ? "*" : i % 9 === 0 ? "-" : i % 4 === 0 ? "·" : ".", x, y);
				}
			}
			drawLegacyJellyfish(jellyfish, index, seconds) {
				const ctx = this.context;
				const size = Math.max(42, Math.min(this.width, this.height) * jellyfish.size) * this.appearance.size / 100;
				const cycleProgress = seconds / (4.3 + index * .37) + jellyfish.phase;
				const cycle = cycleProgress % 1;
				const contraction = cycle < .23 ? ease(cycle / .23) : 1 - ease((cycle - .23) / .77);
				const bellWidth = size * (1 - contraction * .19);
				const bellHeight = size * .76 * (1 + contraction * .19);
				const driftX = Math.sin(seconds * .19 + index * 2.7) * size * .2;
				const span = this.height + size * 3;
				const pulseTravel = size * .2;
				const pulsePhase = cycle < .23 ? ease(cycle / .23) * .72 : .72 + (1 - (1 - (cycle - .23) / .77) ** 2) * .28;
				const pulseOffset = (Math.floor(cycleProgress) + pulsePhase) * pulseTravel;
				const y = ((jellyfish.y * this.height - seconds * jellyfish.speed - pulseOffset + size * 1.5) % span + span) % span - size * 1.5;
				const x = jellyfish.x * this.width + driftX;
				const cell = Math.max(5, size / 12);
				const strength = .728 * (this.appearance.brightness / 80) * (jellyfish.size < .08 ? .68 : 1);
				ctx.save();
				ctx.translate(x, y);
				ctx.globalAlpha = strength * (1 - contraction * .17);
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				const halo = ctx.createRadialGradient(0, -bellHeight * .25, 0, 0, -bellHeight * .25, bellWidth * 1.55);
				halo.addColorStop(0, jellyfish.tint === 0 ? "rgba(108, 176, 255, 0.12)" : "rgba(139, 142, 255, 0.12)");
				halo.addColorStop(1, "rgba(58, 106, 204, 0)");
				ctx.fillStyle = halo;
				ctx.fillRect(-bellWidth * 1.6, -bellHeight * 1.8, bellWidth * 3.2, bellHeight * 3);
				const rows = Math.ceil(bellHeight * 1.25 / cell);
				const columns = Math.ceil(bellWidth * 2 / cell);
				ctx.font = `${Math.max(5, cell * .61)}px monospace`;
				for (let row = 0; row <= rows; row += 1) {
					const cy = -bellHeight + row * cell;
					if (cy > bellHeight * .22) break;
					for (let column = 0; column <= columns; column += 1) {
						const cx = -bellWidth + column * cell;
						const nx = cx / bellWidth;
						const ny = (cy + bellHeight * .16) / (bellHeight * .84);
						const radius = nx * nx + ny * ny;
						if (radius > 1 || random(index * 3e3 + row * 103 + column) < .075) continue;
						const edge = radius > .74;
						const light = clamp(1 - radius * .65 + random(row * 67 + column * 41) * .18, 0, 1);
						const gold = cy > -bellHeight * .02 && cy < bellHeight * .17 && Math.abs(nx) < .68;
						const blue = jellyfish.tint === 0 ? "130, 185, 255" : "160, 160, 255";
						ctx.fillStyle = gold ? `rgba(241, 202, 136, ${.12 + light * .34 + contraction * .1})` : `rgba(${blue}, ${edge ? .1 + light * .22 : .14 + light * .34})`;
						if (!edge) ctx.fillRect(cx - cell * .43, cy - cell * .43, cell * .86, cell * .86);
						const glyphs = edge ? SPARSE : DENSE;
						const choice = Math.floor(random(index * 7e3 + row * 137 + column * 23 + Math.floor(seconds * .42)) * glyphs.length);
						ctx.fillStyle = gold ? "rgba(255, 230, 177, 0.7)" : `rgba(218, 238, 255, ${edge ? .25 : .41 + light * .37})`;
						ctx.fillText(glyphs[choice] ?? ".", cx, cy);
						if (!edge && random(row * 331 + column * 719 + index * 7) > .988) {
							ctx.shadowColor = "#dcefff";
							ctx.shadowBlur = 10;
							ctx.fillStyle = "rgba(248, 252, 255, 0.9)";
							ctx.fillText(random(row + column) > .5 ? "*" : "+", cx, cy);
							ctx.shadowBlur = 0;
						}
					}
				}
				const tentacleCount = 11;
				ctx.font = `${Math.max(5, cell * .66)}px monospace`;
				for (let arm = 0; arm < tentacleCount; arm += 1) {
					const startX = (arm / (tentacleCount - 1) - .5) * bellWidth * 1.55;
					const length = bellHeight * (.65 + random(index * 30 + arm) * .9);
					const pink = arm % 3 === 0;
					for (let step = 0; step < length / cell; step += 1) {
						const progress = step * cell / length;
						const tx = startX + Math.sin((seconds - progress * .75) * .95 + arm * .67 + progress * 5) * cell * progress * 1.7 + Math.sin(progress * 3 + index) * progress * cell;
						const ty = bellHeight * .2 + step * cell;
						ctx.fillStyle = pink ? `rgba(245, 184, 223, ${.5 * (1 - progress)})` : `rgba(166, 222, 255, ${.6 * (1 - progress)})`;
						ctx.fillText(step % 5 === 0 ? "o" : step % 2 === 0 ? ":" : ".", tx, ty);
					}
				}
				ctx.restore();
			}
			drawStars(seconds) {
				const ctx = this.context;
				const strength = .65;
				const count = Math.round(STAR_CAPACITY * this.appearance.stars / 100);
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.font = "10px monospace";
				for (let i = 0; i < count; i += 1) {
					const star = STARS[i];
					if (star === void 0) continue;
					const x = star.x * this.width;
					const y = ((star.y * this.height - seconds * star.speed) % this.height + this.height) % this.height;
					const blink = .5 + .5 * Math.sin(seconds * star.twinkle + i);
					ctx.fillStyle = `rgba(189, 222, 255, ${(.12 + .7 * blink * blink) * strength})`;
					ctx.fillText(star.glyph, x, y);
				}
			}
			drawJellyfish(jellyfish, index, seconds) {
				const ctx = this.context;
				const baseSize = Math.max(42, Math.min(this.width, this.height) * jellyfish.size);
				const size = baseSize * this.appearance.size / 100;
				const cycleProgress = seconds / (4.3 + index * .37) + jellyfish.phase;
				const cycle = cycleProgress % 1;
				const contraction = cycle < .23 ? ease(cycle / .23) : 1 - ease((cycle - .23) / .77);
				const bellWidth = size * (1 - contraction * .22);
				const bellHeight = size * .76 * (1 + contraction * .25);
				const driftX = Math.sin(seconds * .15 + index * 2.7) * baseSize * .42 + Math.sin(seconds * .037 + index * 1.6) * this.width * .024;
				const padding = baseSize * 1.8;
				const span = this.height + padding * 2;
				const pulseTravel = baseSize * .3;
				const pulsePhase = cycle < .23 ? ease(cycle / .23) * .72 : .72 + (1 - (1 - (cycle - .23) / .77) ** 2) * .28;
				const pulseOffset = (Math.floor(cycleProgress) + pulsePhase) * pulseTravel;
				const y = ((jellyfish.y * this.height - seconds * jellyfish.speed - pulseOffset + padding) % span + span) % span - padding;
				const x = jellyfish.x * this.width + driftX;
				if (y + size * 2.8 < 0 || y - size * 2 > this.height) return;
				const cell = size / 12;
				const boundaryFade = ease(clamp(Math.min((y + padding) / (baseSize * .9), (this.height + padding - y) / (baseSize * .8)), 0, 1));
				const strength = this.appearance.brightness / 100 * (jellyfish.size < .08 ? .88 : 1) * boundaryFade;
				ctx.save();
				ctx.translate(x, y);
				ctx.globalAlpha = strength;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				const halo = this.halos[jellyfish.tint];
				if (halo !== void 0) ctx.drawImage(halo, -bellWidth * 1.8, -bellHeight * 1.9, bellWidth * 3.6, bellHeight * 3.4);
				const cells = BELL_CELLS[index] ?? [];
				const breathe = .6 + contraction * .4;
				const glyphStep = Math.floor(seconds * .55 + jellyfish.phase);
				ctx.font = `${Math.max(5, cell * .74)}px monospace`;
				for (const point of cells) {
					const cx = point.x * bellWidth;
					const cy = point.y * bellHeight;
					const { gold, glint } = point;
					const blue = jellyfish.tint === 0 ? "111, 176, 255" : "141, 143, 255";
					if (!point.edge) {
						ctx.fillStyle = glint > .24 ? `rgba(189, 226, 255, ${.42 + glint * .45})` : `rgba(${blue}, ${.13 + point.light * .41})`;
						const w = bellWidth / 12 * .86;
						const h = bellHeight * .086;
						ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
						if (gold > 0) {
							ctx.fillStyle = `rgba(255, 202, 124, ${gold * (.46 + breathe * .47)})`;
							ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
						}
					}
					const glyphs = point.edge ? SPARSE : DENSE;
					const choice = (point.glyph + glyphStep) % glyphs.length;
					ctx.fillStyle = gold > .31 ? `rgba(255, 232, 181, ${.78 + contraction * .22})` : `rgba(226, 246, 255, ${point.edge ? .66 : .62 + point.light * .36})`;
					ctx.fillText(glyphs[choice] ?? ".", cx, cy);
					if (point.sparkle) {
						ctx.shadowColor = "#dcefff";
						ctx.shadowBlur = 7;
						ctx.fillStyle = `rgba(248, 252, 255, ${.65 + contraction * .35})`;
						ctx.fillText(point.glyph % 2 === 0 ? "*" : "+", cx, cy);
						ctx.shadowBlur = 0;
					}
				}
				const tentacleCount = 11;
				ctx.font = `${Math.max(5, cell * .84)}px monospace`;
				for (let arm = 0; arm < tentacleCount; arm += 1) {
					const startX = (arm / (tentacleCount - 1) - .5) * bellWidth * 1.55;
					const length = bellHeight * (.95 + random(index * 30 + arm) * 1.05);
					const pink = arm % 3 === 0;
					const spacing = cell * .8;
					ctx.beginPath();
					ctx.moveTo(startX, bellHeight * .15);
					for (let step = 0; step < length / spacing; step += 1) {
						const progress = step * spacing / length;
						const tx = startX + Math.sin(seconds * 1.05 - progress * 4.2 + arm * .67) * cell * (.2 + progress * 2.7) + Math.sin(progress * 3 + index) * progress * cell * 1.2;
						const ty = bellHeight * .2 + step * spacing;
						if (progress < .87) ctx.lineTo(tx, ty);
						ctx.fillStyle = pink ? `rgba(255, 195, 229, ${.85 * (1 - progress) ** .65})` : `rgba(181, 232, 255, ${.95 * (1 - progress) ** .65})`;
						ctx.fillText(step % 7 === 0 ? "o" : step % 2 === 0 ? ":" : ".", tx, ty);
					}
					ctx.lineWidth = Math.min(1.15, cell * .105);
					ctx.strokeStyle = pink ? "rgba(255, 181, 231, 0.28)" : "rgba(148, 222, 255, 0.32)";
					ctx.stroke();
				}
				ctx.restore();
			}
		};


		const THEME_ID = "dsh-abyss-jellyfish";
		const STORAGE_KEY = "dsh-background-style-plugin:settings";
		function readSettings() {
			try {
				return parsePreferences(typeof localStorage === "undefined" ? null : localStorage.getItem(STORAGE_KEY));
			} catch {
				return {
					...DEFAULT_PREFERENCES,
					enabled: false
				};
			}
		}
		function writeSettings(settings) {
			try {
				if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify({
					version: 2,
					...settings
				}));
			} catch {}
		}
		/** Keep requested settings independent from the time at which DSH finishes loading. */
		function createController(deps) {
			const { theme } = deps;
			let settings = deps.initial;
			let ready = false;
			let active = false;
			let disposed = false;
			let restoring = false;
			let previous = "system";
			let scene;
			const sync = () => {
				deps.sync(settings);
			};
			const disable = () => {
				if (!active) return;
				active = false;
				scene?.dispose();
				scene = void 0;
				deps.clearAppearance();
				const current = theme.getTheme();
				if (current.active.id === "dsh-abyss-jellyfish") theme.setTheme(current.themes.some((entry) => entry.id === previous) ? previous : "system");
			};
			const reconcile = (before) => {
				if (!ready || disposed) return;
				if (!settings.enabled) return disable();
				if (!active) {
					const current = theme.getTheme();
					previous = current.active.id === "dsh-abyss-jellyfish" ? "system" : current.preference;
					scene = deps.mount(settings);
					active = true;
					deps.applyTransparency(settings.transparency, settings.model);
					theme.setTheme(THEME_ID);
					return;
				}
				if (settings.transparency !== before.transparency || settings.model !== before.model) deps.applyTransparency(settings.transparency, settings.model);
				if (settings.intensity !== before.intensity) scene?.setIntensity(settings.intensity);
				if (settings.count !== before.count) scene?.setCount(settings.count);
				if (settings.model !== before.model || settings.brightness !== before.brightness || settings.size !== before.size || settings.stars !== before.stars) scene?.setAppearance(settings);
			};
			return {
				sync,
				start() {
					if (ready || disposed) return;
					ready = true;
					reconcile(settings);
					sync();
				},
				update(patch, save = true) {
					if (disposed) return;
					const before = settings;
					settings = normalizePreferences({
						...before,
						...patch
					});
					reconcile(before);
					sync();
					if (save) deps.save(settings);
				},
				onThemeChange(snapshot) {
					if (!active || snapshot.active.id === "dsh-abyss-jellyfish") return;
					previous = snapshot.preference;
					if (restoring) return;
					restoring = true;
					queueMicrotask(() => {
						restoring = false;
						if (active && theme.getTheme().active.id !== "dsh-abyss-jellyfish") theme.setTheme(THEME_ID);
					});
				},
				dispose() {
					disposed = true;
					disable();
				}
			};
		}


		const THEME_TOKENS = {
			"--dsw-alias-bg-base": "rgb(5 14 34 / var(--abyss-base, 0.24))",
			"--dsw-alias-bg-layer-1": "rgb(9 22 47 / var(--abyss-panel, 0.74))",
			"--dsw-alias-bg-layer-2": "rgb(12 27 55 / 0.8)",
			"--dsw-alias-bg-layer-3": "rgb(15 31 58 / 0.87)",
			"--dsw-alias-bg-overlay": "rgb(14 26 50 / 0.95)",
			"--dsw-alias-bg-module-platform": "rgb(17 34 62 / 0.82)",
			"--dsw-alias-bg-document-preview": "rgb(10 21 42 / 0.9)",
			"--dsw-alias-markdown-code-block": "rgb(7 19 41 / 0.86)",
			"--dsw-alias-markdown-code-block-banner": "rgb(12 26 53 / 0.9)",
			"--dsw-specific-sidebar-fill": "rgb(6 16 38 / var(--abyss-sidebar, 0.66))",
			"--dsw-specific-input-major": "rgb(13 31 62 / var(--abyss-card, 0.7))",
			"--dsw-alias-label-primary": "#e9f3ff",
			"--dsw-alias-label-secondary": "#a8bfd9",
			"--dsw-alias-label-tertiary": "#8da9c9",
			"--dsw-alias-brand-primary": "#88cfff",
			"--dsw-alias-brand-text": "#a9dcff",
			"--dsw-alias-link": "#9ed8ff",
			"--dsw-alias-border-l1": "rgb(174 216 255 / 0.1)",
			"--dsw-alias-border-l2": "rgb(174 216 255 / 0.17)",
			"--dsw-alias-border-l3": "rgb(174 216 255 / 0.23)",
			"--dsw-alias-border-l4": "rgb(174 216 255 / 0.3)",
			"--dsw-alias-interactive-bg-hover": "rgb(117 180 239 / 0.14)",
			"--dsw-alias-interactive-bg-active": "rgb(117 180 239 / 0.22)"
		};
		const PLUGIN_STYLE = `
body[data-dsh-abyss] { background: #030817 !important; }
body[data-dsh-abyss] #root { position: relative; z-index: 1; }
body[data-dsh-abyss] [data-shortcut-modal="settings"] {
  backdrop-filter: blur(16px);
  background-color: rgb(10 23 45 / 0.94);
}
body[data-dsh-abyss] [data-composer-card] {
  backdrop-filter: blur(14px) saturate(115%);
  box-shadow: inset 0 0 0 1px rgb(166 212 255 / 0.19), 0 8px 35px rgb(0 7 25 / 0.22);
}
body[data-dsh-abyss] [data-chat-flow] {
  background: linear-gradient(90deg, transparent, rgb(4 13 35 / 0.42) 8% 92%, transparent);
}
body[data-dsh-abyss] canvas[data-dsh-abyss-canvas] {
  position: fixed; inset: 0; width: 100vw; height: 100vh;
  z-index: 0; pointer-events: none; display: block;
}
`;
		function applyTransparency(transparency, model) {
			if (typeof document === "undefined") return;
			const style = document.body.style;
			const t = transparency / 100;
			const classic = model === "1.0";
			style.setProperty("--abyss-base", String(classic ? .9 - .6 * t : .66 - .62 * t));
			style.setProperty("--abyss-sidebar", String(classic ? .96 - .4 * t : .97 - .47 * t));
			style.setProperty("--abyss-panel", String(.98 - .36 * t));
			style.setProperty("--abyss-card", String(.97 - .45 * t));
		}
		function clearAppearance() {
			if (typeof document === "undefined") return;
			document.body.removeAttribute("data-dsh-abyss");
			for (const name of [
				"base",
				"sidebar",
				"panel",
				"card"
			]) document.body.style.removeProperty(`--abyss-${name}`);
		}
		const inject = [
			"theme",
			"slots",
			"locale",
			"configForms"
		];
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register("background.abyss", {
				zh,
				en
			}), "background-style: locales");
			const theme = ctx.theme;
			ctx.effect(() => theme.register({
				id: THEME_ID,
				colorScheme: "dark",
				tokens: THEME_TOKENS
			}), "background-style: theme");
			if (typeof document !== "undefined") ctx.effect(() => {
				const style = document.createElement("style");
				style.dataset.plugin = "dsh-background-style-plugin";
				style.textContent = PLUGIN_STYLE;
				document.head.append(style);
				return () => {
					style.remove();
				};
			}, "background-style: canvas stylesheet");
			const store = createBackgroundSettingsStore();
			let bound;
			const controller = createController({
				theme,
				initial: readSettings(),
				sync: (settings) => {
					bound?.sync(settings);
				},
				save: writeSettings,
				mount: (settings) => {
					if (typeof document === "undefined") return;
					const scene = new AbyssScene(settings.intensity, settings.count, settings);
					document.body.setAttribute("data-dsh-abyss", "");
					return scene;
				},
				applyTransparency,
				clearAppearance
			});
			ctx.on("theme/change", controller.onThemeChange);
			if (typeof window !== "undefined") {
				const onStorage = (event) => {
					if (event.key === "dsh-background-style-plugin:settings" || event.key === null) controller.update(readSettings(), false);
				};
				ctx.effect(() => {
					window.addEventListener("storage", onStorage);
					return () => {
						window.removeEventListener("storage", onStorage);
					};
				}, "background-style: cross-tab sync");
			}
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "background-style",
				order: 12,
				store,
				locale: "background.abyss",
				inject: (actions) => {
					bound = actions;
					controller.sync();
					return { update: (patch) => {
						controller.update(patch);
					} };
				}
			}, BackgroundSettingsRow));
			ctx.effect(() => () => {
				bound = void 0;
				controller.dispose();
			}, "background-style: scene cleanup");
			const form = ctx.configForms.get("ui-theme");
			ctx.effect(() => {
				const ready = () => form.getSnapshot().value !== void 0;
				if (ready()) {
					controller.start();
					return () => {};
				}
				const unsubscribe = form.subscribe(() => {
					if (!ready()) return;
					unsubscribe();
					controller.start();
				});
				return unsubscribe;
			}, "background-style: initial theme adoption");
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
