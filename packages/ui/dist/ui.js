import { ActionIcon as e, AspectRatio as t, Avatar as n, Badge as r, Box as i, Button as a, Card as o, Center as s, Flex as c, Group as l, Image as u, MantineProvider as d, Menu as f, Radio as p, Stack as m, Text as h, Title as g, Tooltip as _, UnstyledButton as v, createTheme as y, useMantineColorScheme as ee, useMantineTheme as b } from "@mantine/core";
import te, { useEffect as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
import { Add as D, Bedtime as O, Close as k, DeleteSweep as A, GpsFixed as j, HomeOutlined as M, ImageNotSupportedOutlined as ne, ImageOutlined as re, InfoOutlined as ie, MapOutlined as ae, MoreVert as oe, Remove as se, Sunny as ce, Undo as le } from "@mui/icons-material";
import { useMediaQuery as N } from "@mantine/hooks";
import { create as ue } from "zustand";
import { CircleMarker as P, MapContainer as F, Polygon as I, TileLayer as L, useMap as R, useMapEvents as z } from "react-leaflet";
import { useGeolocated as B } from "react-geolocated";
import { DomEvent as V } from "leaflet";
//#region src/theme/theme.ts
var H = y({
	fontFamily: "Lato, sans-serif",
	fontFamilyMonospace: "Monaco, Courier, monospace",
	headings: { fontFamily: "Lato, sans-serif" }
});
//#endregion
//#region src/theme/CraThemeProvider.tsx
function U({ children: e }) {
	return /* @__PURE__ */ T(d, {
		theme: H,
		children: e
	});
}
//#endregion
//#region src/components/ColorSchemeToggler.tsx
function de() {
	let { colorScheme: e, setColorScheme: t } = ee();
	return /* @__PURE__ */ T(w, { children: e === "light" ? /* @__PURE__ */ T(a, {
		fullWidth: !0,
		variant: "transparent",
		onClick: () => t("dark"),
		rightSection: /* @__PURE__ */ T(O, {}),
		children: "Modo oscuro"
	}) : /* @__PURE__ */ T(a, {
		fullWidth: !0,
		variant: "transparent",
		onClick: () => t("light"),
		rightSection: /* @__PURE__ */ T(ce, {}),
		children: "Modo claro"
	}) });
}
//#endregion
//#region src/components/PanelButton.tsx
var W = ({ icon: t, tooltipText: n, onClick: r, active: i = !1, disabled: a = !1, size: o = 48 }) => /* @__PURE__ */ T(_, {
	label: n,
	position: "right",
	withArrow: !0,
	style: { zIndex: 1e4 },
	children: /* @__PURE__ */ T(e, {
		size: o,
		variant: i ? "filled" : "default",
		onClick: r,
		disabled: a,
		"aria-label": n,
		bdrs: "xl",
		children: t
	})
}), fe = ({ text: e, tooltipText: t = "Información", cardWidth: n = 280 }) => {
	let [r, i] = C(!1);
	return /* @__PURE__ */ E("div", {
		style: {
			position: "relative",
			width: 48,
			height: 48
		},
		children: [/* @__PURE__ */ T(W, {
			icon: /* @__PURE__ */ T(ie, {}),
			tooltipText: t,
			onClick: () => i((e) => !e),
			active: r
		}), r && /* @__PURE__ */ T(o, {
			shadow: "md",
			padding: "sm",
			radius: "md",
			withBorder: !0,
			style: {
				position: "absolute",
				left: "60px",
				bottom: "0px",
				width: n,
				zIndex: 1e4
			},
			children: /* @__PURE__ */ T(h, {
				size: "sm",
				children: e
			})
		})]
	});
}, pe = ({ title: t, logoSrc: n = "/logo.svg", menuItems: r }) => {
	let i = N(`(max-width: ${b().breakpoints.sm})`);
	return /* @__PURE__ */ E(c, {
		px: 16,
		h: 50,
		align: "center",
		justify: "space-between",
		w: "100%",
		bg: "var(--mantine-color-body)",
		style: {
			borderBottom: "1px solid var(--mantine-color-default-border)",
			boxSizing: "border-box"
		},
		children: [/* @__PURE__ */ E(c, {
			gap: 12,
			align: "center",
			children: [/* @__PURE__ */ T(u, {
				h: 28,
				w: "auto",
				src: n
			}), /* @__PURE__ */ T(g, {
				order: 3,
				style: {
					fontSize: i ? "15px" : "18px",
					fontWeight: 700,
					fontFamily: "Lato, sans-serif",
					margin: 0,
					whiteSpace: "nowrap",
					overflow: "hidden",
					textOverflow: "ellipsis"
				},
				children: t
			})]
		}), /* @__PURE__ */ E(f, { children: [/* @__PURE__ */ T(f.Target, { children: /* @__PURE__ */ T(e, {
			variant: "default",
			radius: "xl",
			children: /* @__PURE__ */ T(oe, {})
		}) }), /* @__PURE__ */ T(f.Dropdown, {
			w: 180,
			ta: "center",
			style: { zIndex: 11e3 },
			children: r
		})] })]
	});
}, me = ({ children: e }) => /* @__PURE__ */ T(s, {
	style: {
		width: 48,
		gap: 8,
		position: "absolute",
		bottom: "10px",
		left: "10px",
		flexDirection: "column-reverse",
		zIndex: 1e3
	},
	children: e
}), he = ({ title: e = "Leyenda", children: t, position: n = "absolute", bottom: r = "10px", right: i = "10px", left: a, top: s, zIndex: c = 999 }) => /* @__PURE__ */ T(o, {
	radius: "md",
	shadow: "md",
	onClick: (e) => e.stopPropagation(),
	style: {
		position: n,
		pointerEvents: "auto",
		bottom: n === "absolute" ? r : void 0,
		right: n === "absolute" ? i : void 0,
		left: n === "absolute" ? a : void 0,
		top: n === "absolute" ? s : void 0,
		zIndex: c
	},
	children: /* @__PURE__ */ E(m, {
		gap: "6px",
		children: [/* @__PURE__ */ T(g, {
			order: 6,
			style: {
				fontSize: "14px",
				fontWeight: 700,
				fontFamily: "Lato, sans-serif",
				textAlign: "left",
				margin: 0
			},
			children: e
		}), t]
	})
}), ge = ({ label: e, color: t, icon: n }) => /* @__PURE__ */ E(c, {
	w: "100%",
	direction: "row",
	align: "center",
	justify: "space-between",
	gap: "12px",
	children: [/* @__PURE__ */ T(h, {
		style: {
			fontFamily: "Lato, sans-serif",
			fontSize: "13px",
			fontWeight: 500,
			textAlign: "left",
			flex: "1 1 auto",
			margin: 0
		},
		children: e
	}), n ? /* @__PURE__ */ T(i, {
		style: {
			width: "24px",
			height: "24px",
			flex: "0 0 24px",
			borderRadius: "999px",
			backgroundColor: t,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			marginLeft: "10px"
		},
		children: n
	}) : /* @__PURE__ */ T(i, { style: {
		width: "20px",
		height: "20px",
		flex: "0 0 20px",
		borderRadius: "999px",
		border: "1px solid rgba(0, 0, 0, 0.18)",
		backgroundColor: t,
		marginLeft: "10px"
	} })]
}), G = (e = [10.6769886733, -74.9652266742]) => ue((t) => ({
	basemap: "map",
	setBasemap(e) {
		t({ basemap: e });
	},
	center: e,
	setCenter(e) {
		t(e ? { center: e } : { center: [null, null] });
	},
	isProgrammaticMove: !1,
	setIsProgrammaticMove(e) {
		t({ isProgrammaticMove: e });
	},
	shouldAnimate: !1,
	setShouldAnimate(e) {
		t({ shouldAnimate: e });
	}
})), K = G(), q = ({ useMapStore: e = K }) => {
	let t = e((e) => e.center), n = e((e) => e.shouldAnimate), r = e((e) => e.isProgrammaticMove), i = R();
	return x(() => {
		t[0] && t[1] && r && (n ? i.flyTo(t) : i.panTo(t, { animate: !1 }));
	}, [
		t,
		i,
		n,
		r
	]), null;
}, _e = ({ useMapStore: e = K, defaultCenter: t = [10.6769886733, -74.9652266742], defaultZoom: n = 10, jawgAccessToken: r = "XnKSEzQMZxWKbrdxePWWk36HSJhZQyFVDuY1tMX5oDQ9LSpRUnfmW41sSLVJoC5h", children: i }) => /* @__PURE__ */ T("div", {
	style: {
		position: "relative",
		width: "100%",
		height: "100%"
	},
	children: /* @__PURE__ */ E(F, {
		center: t,
		zoom: n,
		zoomControl: !1,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			zIndex: 10
		},
		children: [
			e((e) => e.basemap) === "map" ? /* @__PURE__ */ T(L, {
				attribution: "<a href=\"https://www.jawg.io?utm_medium=map&utm_source=attribution\" target=\"_blank\">© Jawg</a>",
				url: `https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=${r}`
			}) : /* @__PURE__ */ T(L, {
				attribution: "Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
				url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
			}),
			/* @__PURE__ */ T(q, { useMapStore: e }),
			i
		]
	})
}), J = ({ useMapStore: t = K }) => {
	let n = R(), r = t((e) => e.setIsProgrammaticMove);
	function i() {
		let e = n.getZoom(), t = e === 18 ? e : e + 1;
		r(!0), n.setZoom(t), setTimeout(() => {
			r(!1);
		}, 100);
	}
	function a() {
		let e = n.getZoom(), t = e === 10 ? e : e - 1;
		r(!0), n.setZoom(t), setTimeout(() => {
			r(!1);
		}, 100);
	}
	return /* @__PURE__ */ E(e.Group, {
		orientation: "vertical",
		children: [/* @__PURE__ */ T(_, {
			label: "Acercar",
			position: "right",
			withArrow: !0,
			style: { zIndex: 1e4 },
			children: /* @__PURE__ */ T(e, {
				size: 36,
				variant: "default",
				onClick: i,
				"aria-label": "zoom-in-button",
				style: {
					borderTopLeftRadius: "100%",
					borderTopRightRadius: "100%"
				},
				children: /* @__PURE__ */ T(D, {})
			})
		}), /* @__PURE__ */ T(_, {
			label: "Alejar",
			position: "right",
			withArrow: !0,
			style: { zIndex: 1e4 },
			children: /* @__PURE__ */ T(e, {
				size: 36,
				variant: "default",
				onClick: a,
				"aria-label": "zoom-out-button",
				style: {
					borderBottomLeftRadius: "100%",
					borderBottomRightRadius: "100%"
				},
				children: /* @__PURE__ */ T(se, {})
			})
		})]
	});
}, Y = ({ useMapStore: t = K }) => {
	let n = t((e) => e.basemap), r = t((e) => e.setBasemap);
	return /* @__PURE__ */ T(_, {
		label: n === "map" ? "Satélite" : "Mapa",
		position: "right",
		withArrow: !0,
		style: { zIndex: 1e4 },
		children: n === "map" ? /* @__PURE__ */ T(e, {
			size: 36,
			variant: "default",
			onClick: () => r("image"),
			bdrs: "xl",
			children: /* @__PURE__ */ T(re, {})
		}) : /* @__PURE__ */ T(e, {
			size: 36,
			variant: "default",
			onClick: () => r("map"),
			bdrs: "xl",
			children: /* @__PURE__ */ T(ae, {})
		})
	});
}, X = ({ useMapStore: t = K, defaultCenter: n = [10.6769886733, -74.9652266742] }) => {
	let r = t((e) => e.setCenter), i = t((e) => e.setIsProgrammaticMove), a = t((e) => e.setShouldAnimate);
	function o() {
		i(!0), a(!0), r(n), setTimeout(() => {
			i(!1), a(!1);
		}, 1e3);
	}
	return /* @__PURE__ */ T(_, {
		label: "Restablecer vista",
		position: "right",
		withArrow: !0,
		style: { zIndex: 1e4 },
		children: /* @__PURE__ */ T(e, {
			size: 36,
			variant: "default",
			onClick: o,
			"aria-label": "home-button",
			bdrs: "xl",
			children: /* @__PURE__ */ T(M, {})
		})
	});
}, Z = ({ useMapStore: t = K }) => {
	let { coords: n, isGeolocationAvailable: r, isGeolocationEnabled: i } = B({
		positionOptions: { enableHighAccuracy: !1 },
		userDecisionTimeout: 5e3
	}), a = t((e) => e.setCenter), o = t((e) => e.setIsProgrammaticMove), s = t((e) => e.setShouldAnimate);
	function c() {
		n && (o(!0), s(!0), a([n.latitude, n.longitude]), setTimeout(() => {
			o(!1), s(!1);
		}, 1e3));
	}
	return /* @__PURE__ */ T(_, {
		label: "Mi ubicación",
		position: "right",
		withArrow: !0,
		style: { zIndex: 1e4 },
		children: /* @__PURE__ */ T(e, {
			size: 36,
			variant: "default",
			onClick: c,
			disabled: !(r && i),
			"aria-label": "location-button",
			bdrs: "xl",
			children: /* @__PURE__ */ T(j, {})
		})
	});
}, Q = ({ useMapStore: e = K, defaultCenter: t, children: n }) => /* @__PURE__ */ E(s, {
	style: {
		width: 48,
		gap: 4,
		position: "relative",
		top: "10px",
		left: "10px",
		flexDirection: "column",
		zIndex: 1e3
	},
	children: [
		n,
		/* @__PURE__ */ T(X, {
			useMapStore: e,
			defaultCenter: t
		}),
		/* @__PURE__ */ T(Z, { useMapStore: e }),
		/* @__PURE__ */ T(J, { useMapStore: e }),
		/* @__PURE__ */ T(Y, { useMapStore: e })
	]
}), ve = ({ icon: t, children: n, onClick: r, disabled: i = !1, active: a = !1, ariaLabel: o, tooltipLabel: s, size: c = 36, variant: l = "default" }) => {
	let u = /* @__PURE__ */ T(e, {
		size: c,
		variant: a ? "filled" : l,
		onClick: r,
		disabled: i,
		"aria-label": o,
		bdrs: "xl",
		children: t || n
	});
	return s ? /* @__PURE__ */ T(_, {
		label: s,
		position: "right",
		withArrow: !0,
		style: { zIndex: 1e4 },
		children: u
	}) : u;
}, ye = ({ children: e, className: t, style: n, position: r = "static", top: i, right: a, bottom: s, left: c, zIndex: l, w: u, h: d, miw: f, mih: p, p: m = "md", onClick: h, shadow: g = "sm", radius: _ = "md", withBorder: v = !0 }) => {
	let y = !!h;
	return /* @__PURE__ */ T(o, {
		className: t,
		shadow: g,
		radius: _,
		withBorder: v,
		w: u,
		h: d,
		miw: f,
		mih: p,
		padding: m,
		onClick: h,
		style: {
			position: r,
			...n,
			top: r === "absolute" || r === "fixed" ? i : void 0,
			right: r === "absolute" || r === "fixed" ? a : void 0,
			bottom: r === "absolute" || r === "fixed" ? s : void 0,
			left: r === "absolute" || r === "fixed" ? c : void 0,
			zIndex: r === "absolute" || r === "fixed" ? l : void 0,
			cursor: y ? "pointer" : void 0
		},
		children: e
	});
}, be = ({ title: e, subtitle: t, rightSection: n }) => /* @__PURE__ */ E(c, {
	align: "center",
	justify: "space-between",
	gap: "sm",
	mb: "xs",
	children: [/* @__PURE__ */ E(c, {
		direction: "column",
		style: {
			flex: "1 1 auto",
			minWidth: 0
		},
		children: [/* @__PURE__ */ T(g, {
			order: 6,
			style: {
				fontSize: "16px",
				fontWeight: 700,
				fontFamily: "Lato, sans-serif",
				margin: 0,
				whiteSpace: "nowrap",
				overflow: "hidden",
				textOverflow: "ellipsis"
			},
			children: e
		}), t && /* @__PURE__ */ T(h, {
			size: "xs",
			c: "dimmed",
			style: {
				fontFamily: "Lato, sans-serif",
				whiteSpace: "nowrap",
				overflow: "hidden",
				textOverflow: "ellipsis"
			},
			children: t
		})]
	}), n && /* @__PURE__ */ T(c, {
		style: { flex: "0 0 auto" },
		align: "center",
		children: n
	})]
}), xe = ({ src: e, alt: t = "Card image", height: n = 160, imageNotFoundMessage: r = "Imagen no disponible", fallback: i }) => {
	let a = !!e;
	return /* @__PURE__ */ T(o.Section, { children: a ? /* @__PURE__ */ T(u, {
		src: e,
		alt: t,
		height: n,
		fallbackSrc: `https://placehold.co/600x400?text=${encodeURIComponent(r)}`,
		style: { objectFit: "cover" }
	}) : i || /* @__PURE__ */ E(s, {
		style: {
			height: n,
			backgroundColor: "var(--mantine-color-gray-1)",
			color: "var(--mantine-color-gray-6)",
			flexDirection: "column",
			gap: 4
		},
		children: [/* @__PURE__ */ T(ne, { style: { fontSize: 32 } }), /* @__PURE__ */ T(h, {
			size: "xs",
			style: { fontFamily: "Lato, sans-serif" },
			children: r
		})]
	}) });
}, Se = ({ children: e, lineClamp: t, scrollable: n = !1, mih: r, h: a }) => /* @__PURE__ */ T(c, {
	direction: "column",
	w: "100%",
	mih: r,
	h: a,
	style: {
		overflowY: n ? "auto" : void 0,
		flexGrow: 1
	},
	children: /* @__PURE__ */ T(i, { children: typeof e == "string" ? /* @__PURE__ */ T(h, {
		lineClamp: t,
		style: {
			fontFamily: "Lato, sans-serif",
			fontSize: "14px",
			lineHeight: 1.4
		},
		children: e
	}) : e })
}), Ce = ({ label: e, value: t, boldValue: n = !0 }) => /* @__PURE__ */ E(c, {
	w: "100%",
	direction: "row",
	align: "center",
	justify: "space-between",
	gap: "sm",
	py: 2,
	children: [/* @__PURE__ */ T(h, {
		size: "sm",
		c: "dimmed",
		style: {
			fontFamily: "Lato, sans-serif",
			fontSize: "13px",
			textAlign: "left"
		},
		children: e
	}), /* @__PURE__ */ T(h, {
		size: "sm",
		fw: n ? 700 : 500,
		style: {
			fontFamily: "Lato, sans-serif",
			fontSize: "13px",
			textAlign: "right"
		},
		children: t
	})]
}), we = ({ label: e, color: t, icon: n, variant: i = "light" }) => {
	let a = t && (t.startsWith("#") || t.startsWith("rgb") || t.startsWith("hsl"));
	return /* @__PURE__ */ T(r, {
		variant: i,
		color: a ? void 0 : t,
		leftSection: n,
		style: {
			fontFamily: "Lato, sans-serif",
			textTransform: "none",
			backgroundColor: a && i !== "outline" && i !== "transparent" ? t : void 0,
			borderColor: a && i === "outline" ? t : void 0,
			color: a && (i === "outline" || i === "transparent") ? t : a ? "white" : void 0
		},
		children: e
	});
}, Te = ({ children: e, withBorder: t = !1, p: n = "10px" }) => /* @__PURE__ */ T(o.Section, {
	style: {
		marginTop: "auto",
		padding: n,
		borderTop: t ? "1px solid var(--mantine-color-default-border)" : void 0
	},
	children: e
}), Ee = ({ opened: e, onClose: t, size: n = "md", children: r, zIndex: i = 1e4, w: a, h: s, miw: l, mih: u, className: d, style: f }) => {
	let p = N(`(max-width: ${b().breakpoints.sm})`);
	if (!e) return null;
	let m = "60dvw", h = "82dvh";
	return n === "xl" ? (m = p ? "96dvw" : "80dvw", h = p ? "96dvh" : "82dvh") : n === "md" ? (m = p ? "96dvw" : "60dvw", h = p ? "96dvh" : "82dvh") : n === "sm" && (m = p ? "90dvw" : 300, h = 400), /* @__PURE__ */ T(c, {
		onClick: t,
		style: {
			position: "absolute",
			alignContent: "center",
			alignItems: "center",
			justifyContent: "center",
			top: 0,
			left: 0,
			width: "100vw",
			height: "100dvh",
			zIndex: i,
			backgroundColor: "#00000080"
		},
		children: /* @__PURE__ */ T(o, {
			className: d,
			radius: "md",
			shadow: "md",
			w: a ?? m,
			h: s ?? h,
			miw: l ?? (n === "sm" ? 300 : void 0),
			mih: u ?? (n === "sm" ? 400 : void 0),
			onClick: (e) => e.stopPropagation(),
			style: {
				display: "flex",
				flexDirection: "column",
				...f
			},
			children: r
		})
	});
}, De = ({ title: t, onClose: n, disabled: r = !1 }) => /* @__PURE__ */ E(c, {
	direction: "row",
	justify: "space-between",
	align: "center",
	mb: 20,
	style: { flex: "0 0 auto" },
	children: [/* @__PURE__ */ T(g, {
		order: 5,
		ml: 4,
		style: {
			fontFamily: "Lato, sans-serif",
			fontWeight: 700
		},
		children: t
	}), /* @__PURE__ */ T(e, {
		variant: "default",
		radius: "xl",
		onClick: n,
		disabled: r,
		"aria-label": "Cerrar",
		children: /* @__PURE__ */ T(k, {})
	})]
}), $ = ({ children: e, scrollable: t = !0 }) => /* @__PURE__ */ T(c, {
	direction: "column",
	w: "100%",
	style: {
		flex: "1 1 auto",
		minHeight: 0,
		overflowY: t ? "auto" : "hidden",
		overflowX: "hidden"
	},
	children: e
}), Oe = ({ children: e, justify: t = "flex-end" }) => /* @__PURE__ */ T(c, {
	w: "100%",
	mt: 20,
	align: "center",
	justify: t,
	gap: "sm",
	style: { flex: "0 0 auto" },
	children: e
}), ke = ({ info: e, date: n, image: r, imageNotFoundMessage: i = "Imagen no disponible.", onClick: a, h: s, lineClamp: l = 3 }) => {
	let d = N(`(max-width: ${b().breakpoints.sm})`) ? 80 : 90, f = s ?? d, p = typeof f == "number" ? f - 2 : f;
	return /* @__PURE__ */ E(o, {
		shadow: "xs",
		radius: "md",
		p: 0,
		withBorder: !0,
		h: f,
		onClick: a,
		style: {
			flexDirection: "row",
			cursor: a ? "pointer" : void 0,
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ T(t, {
			ratio: 1,
			h: p,
			w: p,
			style: { flex: `0 0 ${p}px` },
			children: r ? /* @__PURE__ */ T(u, {
				src: r,
				h: "100%",
				w: "100%",
				fit: "cover"
			}) : /* @__PURE__ */ T(c, {
				direction: "column",
				h: "100%",
				w: "100%",
				align: "center",
				justify: "center",
				p: "xs",
				bg: "var(--mantine-color-gray-4)",
				c: "var(--mantine-color-gray-7)",
				style: {
					textAlign: "center",
					fontSize: "10px",
					lineHeight: 1.2
				},
				children: i
			})
		}), /* @__PURE__ */ E(m, {
			gap: 2,
			p: "xs",
			style: {
				flex: "1 1 auto",
				minWidth: 0,
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ T(h, {
				size: "sm",
				lineClamp: l,
				style: {
					fontFamily: "Lato, sans-serif",
					lineHeight: 1.3,
					color: "var(--mantine-color-text)"
				},
				children: e
			}), n && /* @__PURE__ */ T(h, {
				size: "xs",
				c: "dimmed",
				style: { fontFamily: "Lato, sans-serif" },
				children: n
			})]
		})]
	});
}, Ae = ({ children: e, h: t, maxHeight: n, emptyMessage: r = "No hay datos disponibles.", isEmpty: i = !1 }) => /* @__PURE__ */ T(m, {
	gap: "xs",
	style: {
		overflowY: "auto",
		height: t,
		maxHeight: n,
		minHeight: 0,
		flex: "1 1 auto"
	},
	children: i || te.Children.count(e) === 0 ? /* @__PURE__ */ T(c, {
		w: "100%",
		h: "100%",
		align: "center",
		justify: "center",
		p: "md",
		children: /* @__PURE__ */ T(h, {
			c: "var(--mantine-color-gray-7)",
			size: "sm",
			children: r
		})
	}) : e
}), je = ({ lat: e, lng: t, onChange: n }) => {
	let r = R(), i = S(!1);
	return x(() => {
		let n = r.getCenter(), a = Math.abs(n.lat - e), o = Math.abs(n.lng - t), s;
		return (a > 1e-6 || o > 1e-6) && (i.current = !0, r.panTo([e, t], { animate: !1 }), s = setTimeout(() => {
			i.current = !1;
		}, 100)), () => {
			s && clearTimeout(s);
		};
	}, [
		e,
		t,
		r
	]), z({ move: () => {
		if (!i.current) {
			let e = r.getCenter();
			n(e.lat, e.lng);
		}
	} }), /* @__PURE__ */ T(P, {
		center: [e, t],
		radius: 14,
		color: "#ff4400",
		fillOpacity: .8
	});
}, Me = ({ coords: e, onChange: t }) => (z({ click: (n) => {
	t([...e, [n.latlng.lat, n.latlng.lng]]);
} }), /* @__PURE__ */ E(w, { children: [e.length > 0 && /* @__PURE__ */ T(I, {
	positions: e,
	color: "#ff4400",
	fillColor: "#ff4400",
	fillOpacity: .2
}), e.map((n, r) => /* @__PURE__ */ T(P, {
	center: n,
	radius: 6,
	color: "#ff4400",
	fillColor: "#ffffff",
	fillOpacity: 1,
	eventHandlers: { click: () => {
		t(e.filter((e, t) => t !== r));
	} }
}, r))] })), Ne = ({ coords: e, onChange: t }) => {
	let n = S(null);
	return x(() => {
		n.current && (V.disableClickPropagation(n.current), V.disableScrollPropagation(n.current));
	}, []), /* @__PURE__ */ T("div", {
		ref: n,
		style: {
			position: "absolute",
			top: "10px",
			right: "10px",
			zIndex: 1e3,
			width: "240px",
			pointerEvents: "auto"
		},
		children: /* @__PURE__ */ T(o, {
			shadow: "sm",
			padding: "xs",
			radius: "md",
			withBorder: !0,
			children: /* @__PURE__ */ E(m, {
				gap: "xs",
				children: [/* @__PURE__ */ T(h, {
					size: "xs",
					c: "dimmed",
					style: {
						fontFamily: "Lato, sans-serif",
						lineHeight: 1.3
					},
					children: "Haga clic en el mapa para añadir vértices. Haga clic en un círculo para eliminarlo."
				}), /* @__PURE__ */ E(l, {
					gap: "xs",
					grow: !0,
					children: [/* @__PURE__ */ T(a, {
						size: "xs",
						variant: "light",
						color: "orange",
						leftSection: /* @__PURE__ */ T(le, { style: { fontSize: "14px" } }),
						onClick: () => {
							e.length > 0 && t(e.slice(0, -1));
						},
						disabled: e.length === 0,
						styles: { label: { fontFamily: "Lato, sans-serif" } },
						children: "Deshacer"
					}), /* @__PURE__ */ T(a, {
						size: "xs",
						variant: "light",
						color: "red",
						leftSection: /* @__PURE__ */ T(A, { style: { fontSize: "14px" } }),
						onClick: () => {
							t([]);
						},
						disabled: e.length === 0,
						styles: { label: { fontFamily: "Lato, sans-serif" } },
						children: "Limpiar"
					})]
				})]
			})
		})
	});
}, Pe = ({ lat: e = 10.6769886733, lng: t = -74.9652266742, onChange: n = () => {}, mode: r = "point", polygonCoords: i = [], onPolygonChange: a = () => {}, useMapStore: o = K, defaultZoom: s = 15, jawgAccessToken: c = "XnKSEzQMZxWKbrdxePWWk36HSJhZQyFVDuY1tMX5oDQ9LSpRUnfmW41sSLVJoC5h", h: l = 300, w: u = "100%" }) => {
	let d = o((e) => e.basemap), f = r === "polygon" && i.length > 0 ? i[0] : [e, t];
	return /* @__PURE__ */ T("div", {
		style: {
			position: "relative",
			width: u,
			height: l,
			borderRadius: "8px",
			overflow: "hidden"
		},
		children: /* @__PURE__ */ E(F, {
			center: f,
			zoom: s,
			zoomControl: !1,
			style: {
				position: "relative",
				width: "100%",
				height: "100%",
				zIndex: 10
			},
			children: [
				d === "map" ? /* @__PURE__ */ T(L, {
					attribution: "<a href=\"https://www.jawg.io?utm_medium=map&utm_source=attribution\" target=\"_blank\">© Jawg</a>",
					url: `https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=${c}`
				}) : /* @__PURE__ */ T(L, {
					attribution: "Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
					url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
				}),
				/* @__PURE__ */ T(Q, {
					useMapStore: o,
					defaultCenter: f
				}),
				r === "polygon" ? /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T(Me, {
					coords: i,
					onChange: a
				}), /* @__PURE__ */ T(Ne, {
					coords: i,
					onChange: a
				})] }) : /* @__PURE__ */ T(je, {
					lat: e,
					lng: t,
					onChange: n
				})
			]
		})
	});
}, Fe = ({ children: e }) => /* @__PURE__ */ T(m, {
	gap: "sm",
	children: e
}), Ie = ({ value: e, checked: t, onChange: r, label: i, description: a, avatarLetters: o, avatarColor: s = "blue", color: c }) => {
	let [u, d] = C(!1);
	return /* @__PURE__ */ T(v, {
		onClick: () => r(e),
		onMouseEnter: () => d(!0),
		onMouseLeave: () => d(!1),
		style: {
			display: "block",
			width: "100%",
			padding: "16px",
			borderRadius: "8px",
			border: "1px solid",
			borderColor: t ? c || `var(--mantine-color-${s}-filled)` : "var(--mantine-color-default-border)",
			backgroundColor: t ? u ? `var(--mantine-color-${s}-light-hover)` : `var(--mantine-color-${s}-light)` : u ? "var(--mantine-color-gray-0)" : "var(--mantine-color-body)",
			transition: "background-color 150ms ease, border-color 150ms ease",
			cursor: "pointer"
		},
		children: /* @__PURE__ */ E(l, {
			gap: "sm",
			wrap: "nowrap",
			align: "center",
			children: [
				/* @__PURE__ */ T(p, {
					checked: t,
					onChange: () => r(e),
					value: e,
					color: s,
					tabIndex: -1,
					styles: { radio: { cursor: "pointer" } }
				}),
				/* @__PURE__ */ T(n, {
					color: s,
					radius: "md",
					size: "md",
					styles: { root: {
						fontWeight: 700,
						fontSize: "14px"
					} },
					children: o
				}),
				/* @__PURE__ */ E(m, {
					gap: 2,
					style: { flex: 1 },
					children: [/* @__PURE__ */ T(h, {
						size: "sm",
						fw: 600,
						style: { fontFamily: "Lato, sans-serif" },
						children: i
					}), a && /* @__PURE__ */ T(h, {
						size: "xs",
						c: "dimmed",
						style: { fontFamily: "Lato, sans-serif" },
						children: a
					})]
				})
			]
		})
	});
};
//#endregion
export { Y as BasemapButton, de as ColorSchemeToggler, ye as CraCard, Se as CraCardBody, we as CraCardChip, Te as CraCardFooter, be as CraCardHeader, xe as CraCardImage, Ce as CraCardInfoRow, ke as CraDataCardEntry, Ae as CraDataCardList, Fe as CraLayerSelector, Ie as CraLayerSelectorOption, Pe as CraLocationInputMap, _e as CraMap, Ee as CraPanel, $ as CraPanelBody, Oe as CraPanelFooter, De as CraPanelHeader, U as CraThemeProvider, X as HomeButton, fe as InfoButton, he as Legend, ge as LegendItem, Z as LocationButton, q as MainMapUpdater, ve as MapControlButton, Q as MapControls, pe as NavBar, W as PanelButton, me as PanelButtons, J as ZoomButton, G as createMapStore, H as theme, K as useMapContainer };
