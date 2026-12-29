import React, {
  useState as state,
  useEffect as effect,
  useContext,
  createContext,
} from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline,
  Polygon,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import i18n, { langs } from "./i18n";
import {
  Waves,
  LayoutDashboard,
  Map as MapIcon,
  Bell,
  Flag,
  MessagesSquare,
  UserRound,
  SlidersHorizontal,
  ShieldCheck,
  LifeBuoy,
  Hospital,
  Bot,
  Workflow,
  ChartNoAxesCombined,
  LockKeyhole,
  Settings,
  Menu,
  X,
  MapPin,
  CloudRain,
  Wind,
  Droplets,
  TriangleAlert,
  ArrowRight,
  ChevronDown,
  Mic,
  Volume2,
  Send,
  Sun,
  Moon,
  Plus,
  Building2,
  BrainCircuit,
  Activity,
  Clock,
  CloudSun,
  Navigation,
  HeartPulse,
  ScanEye,
  BookOpen,
  Search,
  Route,
  PanelLeft,
} from "lucide-react";
import "./style.css";
const pages = [
  "Overview",
  "City risk map",
  "Notifications",
  "Report an issue",
  "AI assistant",
  "My profile",
  "Flood simulator",
  "Personal guidance",
  "Emergency help",
  "Resources",
  "AI agents",
  "Command center",
  "Analytics",
  "Administration",
  "Settings & help",
];
const paths = [
  "/",
  "/map",
  "/notifications",
  "/reports",
  "/chat",
  "/profile",
  "/simulator",
  "/guidance",
  "/emergency",
  "/resources",
  "/agents",
  "/command",
  "/analytics",
  "/admin",
  "/settings",
];
const icons = [
  LayoutDashboard,
  MapIcon,
  Bell,
  Flag,
  MessagesSquare,
  UserRound,
  SlidersHorizontal,
  ShieldCheck,
  LifeBuoy,
  Hospital,
  Bot,
  Workflow,
  ChartNoAxesCombined,
  LockKeyhole,
  Settings,
];
const ctx = createContext(),
  useApp = () => useContext(ctx),
  t = (k) => i18n.t(k);
const colors = {
  Low: "#0ca774",
  Moderate: "#e7b41e",
  High: "#eb7924",
  Critical: "#dc3545",
};
const date = (n) => new Date(n * 1000).toLocaleString(),
  form = (e) => {
    e.preventDefault();
    return Object.fromEntries(new FormData(e.currentTarget));
  };
async function api(url, data, method = data ? "POST" : "GET") {
  const multi = data instanceof FormData;
  const r = await fetch("/api/" + url, {
    method,
    headers: data && !multi ? { "Content-Type": "application/json" } : {},
    body: multi ? data : JSON.stringify(data),
  });
  const v = await r.json();
  if (!r.ok)
    throw Error(
      typeof v.detail === "string"
        ? v.detail
        : v.detail?.[0]?.msg || "Request failed",
    );
  return v;
}
function useData(url, version = 0) {
  const [data, set] = state(null);
  effect(() => {
    let alive = true;
    if (url)
      api(url)
        .then((v) => alive && set({ url, v }))
        .catch((e) => alive && warn(e.message));
    return () => (alive = false);
  }, [url, version]);
  return data?.url === url ? data?.v : null;
}
let warn = () => {};
const value = (obj) =>
  typeof obj === "object" ? JSON.stringify(obj, null, 2) : String(obj);
function Data({ data }) {
  return (
    <div className="result">
      {Object.entries(data).map(([k, v]) => (
        <div key={k}>
          <b>{k} </b>
          {Array.isArray(v) && Array.isArray(v[0])
            ? v.map((a) => (
                <p key={a[0]}>
                  {a[2]}{" "}
                  <a href={a[1]} target="_blank">
                    {a[0]} ↗
                  </a>
                </p>
              ))
            : Array.isArray(v)
              ? v.join(" · ")
              : value(v)}
        </div>
      ))}
    </div>
  );
}
function Select({ list, v, on, placeholder }) {
  return (
    <select
      aria-label={placeholder || "Select"}
      value={v}
      onChange={(e) => on(e.target.value)}
    >
      {placeholder && <option value="">{t(placeholder)}</option>}
      {list.map((x, i) => (
        <option key={i} value={x}>
          {t(x)}
        </option>
      ))}
    </select>
  );
}
function Panel({ title, action, children, cls = "" }) {
  return (
    <section className={"panel " + cls}>
      {title && (
        <div className="between">
          <h3>{t(title)}</h3>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
function App() {
  useTranslation();
  const [pick, setPick] = state(
      JSON.parse(localStorage.pick || '{"city":1,"scenario":3,"hour":0}'),
    ),
    [user, setUser] = state(null),
    [version, refresh] = state(0),
    [drawer, open] = state(false),
    [modal, pop] = state(false),
    [toast, note] = state(""),
    [dark, theme] = state(localStorage.dark === "1"),
    [busy, lock] = state(false);
  const nav = useNavigate(),
    page = Math.max(0, paths.indexOf(useLocation().pathname)),
    go = (i) => nav(paths[i]);
  const settings = useData("scenarios"),
    sys = useData("system/status"),
    agents = useData("agents");
  const query = new URLSearchParams(pick).toString(),
    raw = useData("weather?" + query, version),
    s =
      raw?.city.id === pick.city &&
      raw.scenario_id === pick.scenario &&
      raw.hour === pick.hour
        ? raw
        : null;
  const count = useData(user ? "notifications/unread-count" : null, version),
    incidents = useData("map/incidents?city=" + pick.city, version);
  const [small, collapse] = state(false);
  const [auto, toggle] = state(false);
  effect(() => {
    if (page !== 11 || pick.hour >= 72) {
      toggle(false);
      return;
    }
    if (!auto) return;
    const id = setTimeout(
      () => setPick({ ...pick, hour: pick.hour + 1 }),
      30000,
    );
    return () => clearTimeout(id);
  }, [page, pick, auto]);
  warn = note;
  effect(() => {
    api("auth/me")
      .then(setUser)
      .catch(() => {});
    const handler = (e) => {
      note(e.reason?.message || "Connection failed");
      e.preventDefault();
    };
    window.addEventListener("unhandledrejection", handler);
    return () => window.removeEventListener("unhandledrejection", handler);
  }, []);
  effect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.dark = dark ? "1" : "0";
  }, [dark]);
  effect(() => {
    localStorage.pick = JSON.stringify(pick);
    if (user) api("scenarios/select", pick).then(() => refresh((v) => v + 1));
  }, [query, user?.id]);
  effect(() => {
    if (!user) return;
    const id = setInterval(() => refresh((v) => v + 1), 30000);
    return () => clearInterval(id);
  }, [user]);
  effect(() => {
    open(false);
    window.scrollTo(0, 0);
  }, [page]);
  effect(() => {
    if (toast) {
      let id = setTimeout(() => note(""), 4000);
      return () => clearTimeout(id);
    }
  }, [toast]);
  async function act(fn, msg) {
    if (busy) return;
    lock(true);
    try {
      await fn();
      if (msg) note(msg);
      refresh((x) => x + 1);
    } catch (e) {
      note(e.message);
    } finally {
      lock(false);
    }
  }
  const lang = (l) => {
    localStorage.lang = l;
    i18n.changeLanguage(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
  };
  const active = page === 13 && user?.role !== "admin" ? 14 : page;
  const Page = [
    Home,
    MapPage,
    Alerts,
    Reports,
    Assistant,
    Profile,
    Simulator,
    Guidance,
    Emergency,
    Resources,
    Agents,
    Command,
    Analytics,
    Admin,
    SettingsPage,
  ][active];
  return (
    <ctx.Provider
      value={{
        s,
        pick,
        setPick,
        user,
        setUser,
        version,
        refresh,
        act,
        busy,
        go,
        pop,
        agents,
        settings,
        query,
        incidents,
        sys,
        lang,
        dark,
        theme,
        auto,
        toggle,
      }}
    >
      <div
        className={[
          "shell",
          drawer ? "drawer" : "",
          small ? "compact" : "",
        ].join(" ")}
      >
        {drawer && <div className="shade" onClick={() => open(false)} />}
        <aside>
          <div className="brand">
            <div className="logo">
              <Waves size={26} />
            </div>
            <div>
              WEW Kendra<small>Be Ready. Stay Safe.</small>
            </div>
            <button className="mobile" onClick={() => open(false)}>
              <X />
            </button>
          </div>
          <nav>
            {[
              [0, 1, 2, 6],
              [3, 7, 8, 9],
              [4, 10, 11, 12, 13],
            ].map((arr, j) => (
              <div key={j}>
                <label>
                  {t(["Monitoring", "Citizen services", "Intelligence"][j])}
                </label>
                {arr.map((i) => {
                  let Icon = icons[i];
                  return i === 13 && user?.role !== "admin" ? null : (
                    <NavLink key={i} title={t(pages[i])} to={paths[i]}>
                      <Icon />
                      {t(pages[i])}
                      {i === 2 && !!count && <em>{count}</em>}
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="bottom">
            <NavLink to="/settings">
              <Settings />
              {t(pages[14])}
            </NavLink>
            <NavLink to="/profile">
              <UserRound />
              {user?.profile.name || t(user ? "My profile" : "Sign in")}
            </NavLink>
          </div>
        </aside>
        <div className="main">
          <header>
            <div className="row">
              <button
                aria-label="Menu"
                className="mobile plain"
                onClick={() => open(true)}
              >
                <Menu />
              </button>
              <button
                aria-label="Sidebar"
                className="desktop plain"
                onClick={() => collapse(!small)}
              >
                <PanelLeft />
              </button>
              <button className="place" onClick={() => pop(true)}>
                <MapPin />
                {s?.city.name || "…"}
                <span className="desktop">
                  {s?.city.name === s?.city.state
                    ? ", India"
                    : ", " + (s?.city.state || "")}
                </span>
                <ChevronDown size={15} />
              </button>
            </div>
            <div className="row">
              <span className="demo">{t("Demo data")}</span>
              <select
                aria-label="Language"
                className="desktop"
                onChange={(e) => lang(e.target.value)}
                value={i18n.language}
              >
                {Object.entries(langs).map(([l, n]) => (
                  <option key={l} value={l}>
                    {n}
                  </option>
                ))}
              </select>
              <button
                aria-label="Theme"
                className="plain desktop"
                onClick={() => theme(!dark)}
              >
                {dark ? <Sun /> : <Moon />}
              </button>
              <button
                aria-label="Notifications"
                className="plain bell"
                onClick={() => go(2)}
              >
                <Bell />
                {!!count && <i />}
              </button>
              <button
                className="avatar"
                aria-label="Profile"
                onClick={() => go(5)}
              >
                {user ? (
                  (user.profile.name || user.email).slice(0, 2).toUpperCase()
                ) : (
                  <UserRound />
                )}
              </button>
            </div>
          </header>
          <main>
            <div className="between title">
              <div>
                <h1>{t(pages[active])}</h1>
                <small>
                  {active === 0
                    ? t("Welcome") +
                      (user?.profile.name ? ", " + user.profile.name : "") +
                      " · "
                    : ""}
                  {t("Training scenario")} ·{" "}
                  {s && new Date(s.generated).toLocaleDateString()} · +
                  {pick.hour}h
                </small>
              </div>
              <div className="row">
                {settings && (
                  <Select
                    list={settings.names}
                    v={settings.names[pick.scenario]}
                    on={(n) =>
                      setPick({
                        ...pick,
                        scenario: settings.names.indexOf(n),
                        hour: 0,
                      })
                    }
                  />
                )}
                <button className="primary" onClick={() => go(3)}>
                  <Plus />
                  {t("Report an issue")}
                </button>
              </div>
            </div>
            {s && settings ? (
              <motion.div
                key={active + "-" + query}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className="stack"
              >
                <Page />
              </motion.div>
            ) : (
              <p>{t("Loading")}…</p>
            )}
            <footer>
              WEW Kendra · {t("Demo data")} ·{" "}
              {i18n.language === "hi"
                ? "अभ्यास के लिए काल्पनिक आँकड़े। आधिकारिक चेतावनी नहीं।"
                : "Synthetic training data. No official forecast or emergency dispatch."}{" "}
              <a href="https://sachet.ndma.gov.in/" target="_blank">
                NDMA SACHET ↗
              </a>
            </footer>
          </main>
        </div>
      </div>
      {modal && <Location />}
      {busy && <div role="status" className="busy" />}
      {toast && (
        <div role="alert" className="toast" onClick={() => note("")}>
          {toast}
        </div>
      )}
    </ctx.Provider>
  );
}
function Location() {
  const { pop, pick, setPick, user, act, setUser } = useApp(),
    [q, type] = state(""),
    [region, set] = state(""),
    [dist, district] = state(""),
    [deb, search] = state("");
  effect(() => {
    let id = setTimeout(() => search(q), 220);
    return () => clearTimeout(id);
  }, [q]);
  const states = useData("locations/states"),
    districts = useData(
      "locations/districts?state=" + encodeURIComponent(region),
    ),
    items = useData(
      "locations/search?" +
        new URLSearchParams({ q: deb, state: region, district: dist }),
    ),
    saved = useData(user ? "profile/locations" : null, user);
  const choose = (c) => {
    setPick({ ...pick, city: c.id });
    pop(false);
  };
  async function update(id) {
    await api(
      "profile/locations" + (id == null ? "" : "/" + id),
      id == null ? pick : undefined,
      id == null ? "POST" : "DELETE",
    );
    setUser(await api("profile"));
  }
  return (
    <div
      className="overlay"
      onKeyDown={(e) => {
        if (e.key === "Escape") pop(false);
      }}
    >
      <Panel
        title="Choose location"
        action={
          <button onClick={() => pop(false)}>
            <X />
          </button>
        }
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => type(e.target.value)}
          placeholder={t("Search city or town")}
          onKeyDown={(e) => {
            if (e.key === "Enter" && items?.length && deb === q)
              choose(items[0]);
          }}
        />
        <div className="row">
          <Select
            list={states || []}
            v={region}
            on={(v) => {
              set(v);
              district("");
            }}
            placeholder="All states"
          />
          <Select
            list={districts || []}
            v={dist}
            on={district}
            placeholder="All districts"
          />
        </div>
        {user && (
          <>
            <button onClick={() => act(() => update())}>
              {t("Save location")}
            </button>
            {saved?.map((c) => (
              <div key={c.id} className="between">
                <button onClick={() => choose(c)}>★ {c.name}</button>
                <button onClick={() => act(() => update(c.id))}>
                  <X />
                </button>
              </div>
            ))}
          </>
        )}
        {navigator.geolocation && (
          <button
            onClick={() =>
              navigator.geolocation.getCurrentPosition(
                async (pos) => {
                  let c = await api("nearest", {
                    lat: +pos.coords.latitude.toFixed(2),
                    lon: +pos.coords.longitude.toFixed(2),
                  });
                  choose(c);
                },
                () => warn("Location unavailable. Search manually."),
              )
            }
          >
            <Navigation /> Use my location
          </button>
        )}
        <div className="list">
          {!items
            ? t("Loading")
            : !items.length
              ? t("No results")
              : items.map((c) => (
                  <button key={c.id} onClick={() => choose(c)}>
                    <MapPin />
                    {c.name}
                    <small>
                      {c.district} · {c.state}
                    </small>
                  </button>
                ))}
        </div>
      </Panel>
    </div>
  );
}
function Rain({ data, label = "Rainfall forecast", unit = "mm" }) {
  const [week, set] = state(false),
    a = week ? data.daily : data.hourly;
  return (
    <Panel
      title={label}
      action={
        data.daily && (
          <button onClick={() => set(!week)}>
            {t(week ? "Next 7 days" : "Next 24 hours")}
            <ChevronDown />
          </button>
        )
      }
    >
      <div className="chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={a.map((v, i) => ({
              x: week ? "D" + (i + 1) : "+" + (i + 1) + "h",
              v,
            }))}
            margin={{ top: 15, right: 15, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#329af6" stopOpacity=".36" />
                <stop offset="1" stopColor="#329af6" stopOpacity=".015" />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="4 4"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="x"
              tickLine={false}
              axisLine={false}
              fontSize={11}
            />
            <YAxis tickLine={false} axisLine={false} fontSize={11} />
            <Tooltip contentStyle={{ background: "var(--card)" }} />
            <Area
              name={unit}
              type="monotone"
              dataKey="v"
              stroke="#228bf0"
              strokeWidth={3}
              fill="url(#fill)"
              animationDuration={550}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <small>
        {week ? "7d" : "24h"} · {Math.max(...a)} {unit} max
      </small>
    </Panel>
  );
}
function RiskMap({ data, path = [], layer = "Risk zones", large = false }) {
  const { incidents } = useApp();
  return (
    <div>
      <MapContainer
        center={[data.city.lat, data.city.lon]}
        zoom={large ? 13 : 12}
        scrollWheelZoom={large}
        className={large ? "map big" : "map"}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© <a href='https://openstreetmap.org/copyright'>OpenStreetMap</a>"
        />
        {data.zones.map((z) => (
          <React.Fragment key={z.id}>
            {layer === "Risk zones" && (
              <Polygon
                positions={[
                  [-1, -1],
                  [1, -1],
                  [1, 1],
                  [-1, 1],
                ].map(([a, b]) => [
                  z.point[0] + a * 0.009,
                  z.point[1] + b * 0.0105,
                ])}
                pathOptions={{
                  color: colors[z.category],
                  weight: 1,
                  fillOpacity: 0.16,
                }}
              />
            )}
            {layer !== "Resources" && (
              <CircleMarker
                center={z.point}
                radius={layer === "Waterlogging" ? 4 + z.depth / 3 : 7}
                pathOptions={{
                  color: "white",
                  weight: 2,
                  fillOpacity: 1,
                  fillColor: z.closed ? "#812736" : colors[z.category],
                }}
              >
                <Popup>
                  {t(z.name)} · {t(z.category)} {z.score}/100 · {z.depth} cm{" "}
                  {z.closed && t("Closed")}
                </Popup>
              </CircleMarker>
            )}
          </React.Fragment>
        ))}
        {layer === "Resources" &&
          data.resources.map((r) => (
            <CircleMarker
              key={r.id}
              center={r.point}
              pathOptions={{ color: r.open ? "#007e75" : "#80868b" }}
            >
              <Popup>
                {t(r.name)} · {r.capacity}
              </Popup>
            </CircleMarker>
          ))}
        {incidents?.map((i) => (
          <CircleMarker
            key={i.zone}
            center={data.zones[i.zone].point}
            radius={13}
            pathOptions={{ color: "#693dde" }}
          >
            <Popup>{i.count} verified demo reports</Popup>
          </CircleMarker>
        ))}
        {path.length > 0 && (
          <Polyline
            positions={path.map((i) => data.zones[i].point)}
            color="#233cb6"
            weight={5}
          />
        )}
      </MapContainer>
      <div className="legend">
        {Object.keys(colors).map((k) => (
          <span key={k}>
            <i style={{ background: colors[k] }} />
            {t(k)}
          </span>
        ))}
      </div>
    </div>
  );
}
function Metrics({ data: s }) {
  return (
    <div className="metrics">
      {[
        [CloudRain, "Rainfall", s.params.rain, "mm/h", "#2688ed"],
        [Waves, "Flood risk", s.risk.flood, "/100", "#087e78"],
        [Droplets, "Waterlogging", s.risk.waterlogging, "/100", "#7859d7"],
        [Activity, "River level", s.params.river, "m", "#e48622"],
      ].map(([Icon, k, v, u, c], i) => (
        <section className="metric" key={k}>
          <div className="row">
            <div className="square" style={{ background: c + "16", color: c }}>
              <Icon />
            </div>
            {t(k)}
          </div>
          <div className="between">
            <strong>
              {v} <small>{u}</small>
            </strong>
            <svg width="70" height="32" viewBox="0 0 70 32" aria-hidden="true">
              <polyline
                points={(s.trends?.[i] || s.hourly)
                  .slice(0, 12)
                  .map((n, j, a) => [
                    j * 6,
                    28 -
                      (23 * (n - Math.min(...a))) /
                        Math.max(0.1, Math.max(...a) - Math.min(...a)),
                  ])
                  .join(" ")}
                stroke={c}
                fill="none"
                strokeWidth="2"
                transform={"translate(0 " + i + ")"}
              />
            </svg>
          </div>
        </section>
      ))}
    </div>
  );
}
function Home() {
  const { s, go, incidents, user, version } = useApp(),
    runs = useData(user ? "workflows" : null, version);
  return (
    <>
      <div className="hero">
        <div className="heroText">
          <div className="row">
            <span className="alert">
              <TriangleAlert />
              {s.risk.score >= 50 ? t("Demo alert") : t("Demo data")}
            </span>
            {s.city.name} · {t(s.scenario)}
          </div>
          <h2>
            {t(s.risk.category)} {t("Flood risk").toLowerCase()}{" "}
          </h2>
          <p>{t(s.risk.action)}</p>
          <div className="weather">
            <span>
              <CloudSun />
              {s.temperature}°C
            </span>
            <span>
              <Droplets />
              {s.humidity}%
            </span>
            <span>
              <Wind />
              {s.wind} km/h
            </span>
          </div>
        </div>
        <div
          className="donut"
          style={{
            "--risk": s.risk.score * 3.6 + "deg",
            "--color": colors[s.risk.category],
          }}
        >
          <div>
            <b>
              {s.risk.score}
              <small>/100</small>
            </b>
            {t("Risk score")}
          </div>
        </div>
      </div>
      <Metrics data={s} />
      <div className="grid2">
        <Rain data={s} />
        <Panel
          title="City risk map"
          action={
            <button className="link" onClick={() => go(1)}>
              {t("Open map")}
              <ArrowRight />
            </button>
          }
        >
          <RiskMap data={s} />
        </Panel>
      </div>
      <div className="quick">
        {[8, 7, 9, 4].map((i) => {
          let Icon = icons[i];
          return (
            <button key={i} onClick={() => go(i)}>
              <Icon />
              {t(pages[i])}
              <ArrowRight />
            </button>
          );
        })}
      </div>
      <div className="grid2">
        <Panel title="Affected areas">
          <Zones data={s} />
        </Panel>
        <Panel title="Situation summary">
          <p>
            {t("Resources")} · {s.resources.filter((r) => r.open).length}{" "}
            {t("Available")}
          </p>
          <p>
            {t("Report an issue")} ·{" "}
            {incidents?.reduce((v, e) => v + e.count, 0) || 0} verified
          </p>
          <p>{s.risk.factors.join(" · ")}</p>
          <small>
            {t("Command center")} · {runs?.length || 0} workflows
          </small>
          <p>
            {s.source} · {new Date(s.generated).toLocaleTimeString()}
          </p>
          <button onClick={() => go(11)}>
            <Workflow />
            {t("Command center")}
          </button>
        </Panel>
      </div>
    </>
  );
}
function Zones({ data }) {
  return (
    <div>
      {[...data.zones]
        .sort((a, b) => b.score - a.score)
        .map((z) => (
          <div className="between line" key={z.id}>
            <span>
              {t(z.name)} · {t(z.infrastructure)}
            </span>
            <small>{z.depth} cm</small>
            <b style={{ color: colors[z.category] }}>
              {z.closed ? t("Closed") : t(z.category)} · {z.score}
            </b>
          </div>
        ))}
    </div>
  );
}
function RouteFields({ points, set }) {
  const { s } = useApp();
  return (
    <div className="fields">
      {["start", "end"].map((k, i) => (
        <label key={k}>
          {t(i ? "Destination" : "Start")}
          <select
            value={points[k]}
            onChange={(e) => set({ ...points, [k]: +e.target.value })}
          >
            {s.zones.map((z) => (
              <option key={z.id} value={z.id}>
                {t(z.name)}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
function MapPage() {
  const { s, pick } = useApp(),
    [layer, set] = state("Risk zones"),
    [points, change] = state({ start: 0, end: 8 }),
    [r, result] = state(null);
  return (
    <>
      <Panel
        title="City risk map"
        action={
          <Select
            list={["Risk zones", "Waterlogging", "Resources"]}
            v={layer}
            on={set}
          />
        }
      >
        <RiskMap data={s} large path={r?.path} layer={layer} />
      </Panel>
      <div className="grid2">
        <Panel title="Plan route">
          <RouteFields
            points={points}
            set={(v) => {
              change(v);
              result(null);
            }}
          />
          <button
            className="primary"
            onClick={async () =>
              result(await api("routes/plan", { ...pick, ...points }))
            }
          >
            <Route />
            {t("Plan route")}
          </button>
          {r && (
            <h3>
              {r.zones?.join(" → ")} {r.km != null ? r.km + " km" : r.warning}
            </h3>
          )}
          <p>
            Training grid only. Never use for real navigation. Closed zones are
            excluded.
          </p>
        </Panel>
        <Panel title="Risk zones">
          <Zones data={s} />
        </Panel>
      </div>
    </>
  );
}
function download(data) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = "WEW-demo.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function Simulator() {
  const { s, settings, pick, user, act, version } = useApp(),
    [params, set] = state(s.params),
    [data, result] = state(s),
    [comparison, compare] = state(null);
  const history = useData(user ? "simulation/history" : null, version);
  const keys = [
    "Rainfall · mm/h",
    "Duration · h",
    "River level · m",
    "Blockage %",
    "Drain capacity · mm/h",
    "Soil saturation %",
    "Elevation · m",
    "Runoff %",
    "Population exposure %",
    "Infrastructure vulnerability %",
  ];
  const run = (save) =>
    act(
      async () =>
        result(await api("simulation/run", { ...pick, params, save })),
      save ? "Saved" : "",
    );
  return (
    <>
      <div className="grid2">
        <Panel title="Scenario">
          {Object.entries(settings.fields).map(([k, max], i) => (
            <label key={k} className="slider">
              {t(keys[i])}
              <input
                type="range"
                min={i === 1 ? 1 : 0}
                max={max}
                step={k === "river" ? 0.1 : 1}
                value={params[k]}
                onChange={(e) => set({ ...params, [k]: +e.target.value })}
              />
              <input
                type="number"
                min={i === 1 ? 1 : 0}
                max={max}
                step="any"
                value={params[k]}
                onChange={(e) => set({ ...params, [k]: +e.target.value })}
              />
            </label>
          ))}
          <div className="wrap">
            <button className="primary" onClick={() => run(false)}>
              {t("Run simulation")}
            </button>
            <button
              onClick={() => {
                set(s.params);
                result(s);
                compare(null);
              }}
            >
              {t("Reset")}
            </button>
            <button onClick={() => run(true)}>{t("Save")}</button>
            <button
              onClick={async () =>
                compare(
                  await api("simulation/compare", {
                    a: { ...pick, scenario: 0 },
                    b: { ...pick, scenario: 4 },
                  }),
                )
              }
            >
              {t("Compare")}
            </button>
          </div>
        </Panel>
        <Panel
          title="Risk score"
          action={
            <button onClick={() => download(data)}>{t("Download")}</button>
          }
        >
          <h2>
            {data.risk.score}/100 · {t(data.risk.category)}
          </h2>
          <p>{t(data.risk.action)}</p>
          <p>{data.risk.factors.join(" · ")}</p>
          {comparison?.map((c) => (
            <b key={c.scenario}>
              {t(c.scenario)} · {c.risk.score} /100
            </b>
          ))}
          <RiskMap data={data} />
        </Panel>
      </div>
      <Metrics data={data} />
      <div className="grid2">
        <Rain data={data} />
        <Rain label="Risk score" unit="/100" data={{ hourly: data.progress }} />
        <Panel title="Risk zones">
          <Zones data={data} />
        </Panel>
        <Panel title="History">
          {history
            ?.filter((e) => e.data.city.id === pick.city)
            .map((e) => (
              <button
                key={e.id}
                onClick={() => {
                  set(e.data.params);
                  result(e.data);
                }}
              >
                {date(e.created)} · {e.data.risk.score}/100
              </button>
            ))}
          {!user && <Sign />}
        </Panel>
      </div>
      <Runner initial="Forecast" params={data.params} />
    </>
  );
}
function Sign() {
  const { go } = useApp();
  return (
    <button className="primary" onClick={() => go(5)}>
      <UserRound />
      {t("Sign in")}
    </button>
  );
}
function Input({ name, label, ...props }) {
  return (
    <label>
      {t(label || name)}
      <input name={name} {...props} />
    </label>
  );
}
function Profile() {
  const { user, setUser, act, pick, setPick, lang } = useApp(),
    [signup, change] = state(false);
  if (!user)
    return (
      <Panel cls="narrow" title={signup ? "Create account" : "Sign in"}>
        <form
          onSubmit={(e) => {
            let vals = form(e);
            act(async () => {
              let u = await api(
                "auth/" + (signup ? "register" : "login"),
                vals,
              );
              setUser(u);
              if (u.profile.city != null)
                setPick({ ...pick, city: u.profile.city });
              if (u.profile.language) lang(u.profile.language);
            });
          }}
        >
          <Input required type="email" name="email" label="Email" />
          <Input
            type="password"
            required
            minLength={8}
            name="password"
            label="Password"
          />
          <button className="primary">
            {t(signup ? "Create account" : "Sign in")}
          </button>
        </form>
        <button onClick={() => change(!signup)}>
          {t(!signup ? "Create account" : "Sign in")}
        </button>
      </Panel>
    );
  let p = user.profile;
  return (
    <div className="grid2">
      <Panel
        title="My profile"
        action={
          <button
            onClick={() =>
              act(async () => {
                await api("auth/logout", {});
                setUser(null);
              })
            }
          >
            {t("Sign out")}
          </button>
        }
      >
        <p>
          {user.email} · {user.role}
        </p>
        <form
          onSubmit={(e) => {
            let vals = form(e);
            act(
              async () =>
                setUser(
                  await api(
                    "profile",
                    { ...vals, city: pick.city, language: i18n.language },
                    "PATCH",
                  ),
                ),
              "Saved",
            );
          }}
        >
          {[
            ["name", "Name"],
            ["household", "Household size", 1],
            ["floor", "Floor"],
            ["needs", "Accessibility needs"],
            ["threshold", "Alert threshold", 50],
          ].map(([k, n, d]) => (
            <Input
              key={k}
              label={n}
              name={k}
              defaultValue={p[k] ?? d}
              type={d ? "number" : "text"}
            />
          ))}
          <button className="primary">
            {t("Save")} · {t("Location")} + {t("Language")}
          </button>
        </form>
      </Panel>
      <Panel title="Change password">
        <form
          onSubmit={(e) => {
            let vals = form(e);
            act(async () => {
              await api("auth/change-password", vals);
              setUser(null);
            });
          }}
        >
          <Input required name="old" label="Password" type="password" />
          <Input
            required
            minLength={8}
            name="new"
            label="New password"
            type="password"
          />
          <button>{t("Change password")}</button>
        </form>
        {user.role !== "admin" && (
          <details>
            <summary>Delete account</summary>
            <form
              onSubmit={(e) => {
                let v = form(e);
                if (
                  confirm("Permanently delete account, reports and activity?")
                )
                  act(async () => {
                    await api("profile", v, "DELETE");
                    setUser(null);
                  });
              }}
            >
              <Input
                name="password"
                required
                type="password"
                label="Password"
              />
              <button className="danger">{t("Delete")}</button>
            </form>
          </details>
        )}
      </Panel>
    </div>
  );
}
function Alerts() {
  const { user, version, act } = useApp(),
    [filter, change] = state("All"),
    items = useData(user ? "notifications" : null, version)?.filter(
      (e) =>
        filter === "All" ||
        (filter === "Unread"
          ? !e.data.read
          : filter === "Reminders"
            ? e.data.due
            : e.data.message.includes(filter)),
    );
  if (!user) return <Sign />;
  return (
    <Panel
      title="Notifications"
      action={
        <button onClick={() => act(() => api("notifications/read-all", {}))}>
          {t("Mark all read")}
        </button>
      }
    >
      <Select
        list={[
          "All",
          "Unread",
          "Reminders",
          "DEMO ALERT",
          "Report",
          "Critical",
          "High",
          "Moderate",
        ]}
        v={filter}
        on={change}
      />
      <form
        onSubmit={(e) => {
          const vals = form(e);
          act(
            () =>
              api("notifications", {
                message: vals.message,
                due: new Date(vals.due).getTime() / 1000,
              }),
            "Reminder saved",
          );
        }}
      >
        <div className="fields">
          <Input name="message" required label="Add reminder" />
          <Input name="due" type="datetime-local" required label="Time" />
        </div>
        <button>{t("Save")}</button>
      </form>
      {items?.map((e) => (
        <div className="between line" key={e.id}>
          <button
            className="plain"
            onClick={() =>
              act(() => api("notifications/" + e.id + "/read", {}, "PATCH"))
            }
          >
            {e.data.read ? "✓" : "●"} {e.data.message}
          </button>
          <button
            onClick={() =>
              act(() => api("notifications/" + e.id, undefined, "DELETE"))
            }
          >
            {t("Delete")}
          </button>
        </div>
      ))}
      {!items?.length && t("No records yet")}
    </Panel>
  );
}
function Consent() {
  const { sys } = useApp();
  return (
    <label className="consent">
      <input type="checkbox" name="consent" disabled={!sys?.configured} />
      {sys?.configured
        ? "Allow OpenAI GPT-6.3 Astra to process this message, profile context, tool results and attached photo."
        : t("Local tools only · GPT-6.3 Astra key missing")}
    </label>
  );
}
function Photo() {
  return (
    <Input
      name="image"
      label="Image · JPEG, PNG, WebP ≤ 5 MB"
      type="file"
      accept="image/jpeg,image/png,image/webp"
    />
  );
}
function Reports() {
  const { user, act, s, pick, version } = useApp(),
    items = useData(user ? "reports" : null, version);
  if (!user) return <Sign />;
  return (
    <div className="grid2">
      <Panel title="New report">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const el = e.currentTarget,
              fd = new FormData(el);
            Object.entries(pick).forEach(([k, v]) => fd.set(k, v));
            act(async () => {
              await api("reports", fd);
              el.reset();
            }, "Submitted for review");
          }}
        >
          <label>
            {t("Category")}
            <select name="category">
              {[
                "Waterlogging",
                "Flooded road",
                "Blocked drainage",
                "River overflow",
                "Damaged infrastructure",
                "Road closure",
                "Medical assistance",
                "Shelter assistance",
                "Rescue assistance",
                "Other",
              ].map((v) => (
                <option key={v} value={v}>
                  {t(v)}
                </option>
              ))}
            </select>
          </label>
          <Input name="title" label="Title" required minLength={3} />
          <label>
            {t("Description")}
            <textarea required name="description" minLength={5} />
          </label>
          <div className="fields">
            <label>
              {t("Location")}
              <select name="zone">
                {s.zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {t(z.name)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Severity")}
              <select name="severity">
                {Object.keys(colors).map((k) => (
                  <option key={k} value={k}>
                    {t(k)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Input name="contact" label="Contact preference (optional)" />
          <Photo />
          <Consent />
          <p>{t("Training only. No emergency dispatch.")}</p>
          <button className="primary">{t("Submit")}</button>
        </form>
      </Panel>
      <Panel title="History">
        {items?.length
          ? items.map((e) => (
              <details key={e.id}>
                <summary>
                  #{e.id} {e.data.title} · {t(e.data.status)}
                </summary>
                <small>
                  {date(e.created)} · {e.data.point.join(", ")}
                </small>
                <p>{e.data.description}</p>
                {e.has_image && (
                  <img alt="Report" src={"/api/reports/" + e.id + "/image"} />
                )}
                <Output out={e.data.review} />
                {e.data.status === "Pending human verification" && (
                  <form
                    onSubmit={(ev) => {
                      let v = form(ev);
                      act(() => api("reports/" + e.id, v, "PATCH"), "Updated");
                    }}
                  >
                    <Input
                      required
                      name="title"
                      defaultValue={e.data.title}
                      label="Title"
                    />
                    <textarea
                      required
                      name="description"
                      defaultValue={e.data.description}
                    />
                    <button>{t("Edit")}</button>
                    <button
                      type="button"
                      onClick={() =>
                        confirm("Withdraw this report?") &&
                        act(() =>
                          api(
                            "reports/" + e.id,
                            { ...e.data, withdraw: true },
                            "PATCH",
                          ),
                        )
                      }
                    >
                      {t("Withdraw")}
                    </button>
                  </form>
                )}
              </details>
            ))
          : t("No records yet")}
      </Panel>
    </div>
  );
}
function Output({ out }) {
  if (!out) return null;
  const text =
    out.answer || out.logs.map((l) => l.name + " " + value(l.output)).join(" ");
  return (
    <div className="stack">
      <small>
        {out.mode} · {t(out.status)} ·{" "}
        {out.logs.reduce((v, l) => v + l.ms, 0).toFixed(1)} ms tools
      </small>
      {out.answer && <p className="answer">{out.answer}</p>}
      {out.errors.map((e) => (
        <p key={e}>{e}</p>
      ))}
      <div className="flow">
        {out.logs.map((l, i) => (
          <details key={i} open={out.logs.length < 3}>
            <summary>
              {i + 1}. {l.name} · {l.ms}ms
            </summary>
            <small>{l.tool} · DEMO</small>
            <Data data={l.output} />
          </details>
        ))}
      </div>
      <button
        onClick={async () => {
          await navigator.clipboard.writeText(text);
          warn("Copied");
        }}
      >
        Copy result
      </button>
      {"speechSynthesis" in window && (
        <button
          onClick={() => {
            speechSynthesis.cancel();
            const v = new SpeechSynthesisUtterance(text);
            v.lang = i18n.language + "-IN";
            speechSynthesis.speak(v);
          }}
        >
          <Volume2 /> Listen
        </button>
      )}
    </div>
  );
}
const descriptions = [
  "Plan household supplies and accessibility",
  "Find the right service",
  "Prepare a situation briefing",
  "Inspect precipitation and wind",
  "Estimate flood and drainage impact",
  "Review recovery and closures",
  "Find medical safety references",
  "Flag reports for human review",
  "Calculate a risk-weighted route",
  "Explain drivers and uncertainty",
  "Evaluate your alert threshold",
  "Check facility availability",
  "Inspect an uploaded image",
  "Search the safety library",
  "Locate emergency instructions",
];
const symbols = [
  UserRound,
  BookOpen,
  Bot,
  CloudRain,
  Waves,
  ChartNoAxesCombined,
  HeartPulse,
  Flag,
  Route,
  Activity,
  Bell,
  Hospital,
  ScanEye,
  MessagesSquare,
  LifeBuoy,
];
function Runner({ id = 0, initial = "Auto", params, chat = false }) {
  const { pick, agents, act, busy, version, user } = useApp(),
    [flow, set] = state(initial),
    [out, result] = state(null),
    [points, change] = state({ start: 0, end: 8 }),
    [q, type] = state("");
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const history = useData(
    id && user ? "agents/" + id + "/history" : null,
    version,
  );
  const submit = (e) => {
    e.preventDefault();
    let fd = new FormData(e.currentTarget),
      consent = fd.has("consent");
    if (id === 13 && !fd.get("image")?.size) return warn("Choose an image");
    act(async () => {
      let output = await api(
        id === 13
          ? "vision/analyze"
          : id
            ? "agents/" + id + "/run"
            : chat
              ? "chat"
              : "workflows/run",
        id === 13
          ? fd
          : {
              ...pick,
              ...points,
              params,
              flow,
              message: q,
              consent,
              lang: i18n.language,
            },
      );
      result(output);
    });
  };
  return (
    <Panel
      title={
        id ? agents?.[id - 1]?.name : chat ? "AI assistant" : "Command center"
      }
    >
      {!!id && (
        <p>
          {t(descriptions[id - 1])} · {agents?.[id - 1]?.tool}
        </p>
      )}
      <form onSubmit={submit}>
        {!id && !chat && (
          <Select
            list={[
              "Auto",
              "Forecast",
              "Incident",
              "Recovery",
              "Preparedness",
              "Emergency",
              "Chat",
            ]}
            v={flow}
            on={set}
          />
        )}
        {(id === 9 || flow === "Emergency") && (
          <RouteFields points={points} set={change} />
        )}
        {id === 13 ? (
          <Photo />
        ) : (
          <textarea
            placeholder={
              i18n.language === "hi"
                ? "सवाल पूछें…"
                : "Ask about this training scenario…"
            }
            value={q}
            onChange={(e) => type(e.target.value)}
            required={chat || id === 8}
            maxLength={1600}
          />
        )}
        {chat && (
          <div className="wrap">
            {["Rain forecast", "Emergency help", "Recovery plan"].map((k) => (
              <button type="button" key={k} onClick={() => type(k)}>
                {t(k)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                type("");
                result(null);
              }}
            >
              {t("Reset")}
            </button>
          </div>
        )}
        <Consent />
        <div className="wrap">
          <button className="primary" disabled={busy}>
            <Send />
            {t(
              busy
                ? "Loading"
                : id
                  ? "Run agent"
                  : chat
                    ? "Send"
                    : "Run workflow",
            )}
          </button>
          {Speech && id !== 13 && (
            <button
              type="button"
              aria-label="Voice input"
              onClick={() => {
                const v = new Speech();
                v.lang = i18n.language + "-IN";
                v.onresult = (e) => type(e.results[0][0].transcript);
                v.onerror = () => warn("Voice unavailable. Type instead.");
                v.start();
              }}
            >
              <Mic />
            </button>
          )}
        </div>
      </form>
      <Output out={out} />
      {history && (
        <details>
          <summary>
            {t("History")} · {history.length}
          </summary>
          {history.map((e) => (
            <button key={e.id} onClick={() => result(e.data)}>
              {date(e.created)} · {t(e.data.status)}
            </button>
          ))}
        </details>
      )}
    </Panel>
  );
}
function Assistant() {
  const [specialist, choose] = state(0);
  const { user, version, act, agents } = useApp(),
    history = useData(user ? "chat/conversations" : null, version);
  return (
    <div className="grid2">
      <div className="stack">
        <select
          aria-label="Agent"
          value={specialist}
          onChange={(e) => choose(+e.target.value)}
        >
          <option value={0}>Auto · LangGraph</option>
          {agents?.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <Runner key={specialist} id={specialist} chat={!specialist} />
      </div>
      <Panel title="History">
        {!user ? (
          <Sign />
        ) : (
          history?.map((e) => (
            <details key={e.id}>
              <summary>
                {e.data.question} · {date(e.created)}
              </summary>
              <Output out={e.data} />
              <button
                onClick={() =>
                  act(() =>
                    api("chat/conversations/" + e.id, undefined, "DELETE"),
                  )
                }
              >
                {t("Delete")}
              </button>
            </details>
          ))
        )}
      </Panel>
    </div>
  );
}
function Agents() {
  const { agents, user, version } = useApp(),
    [id, select] = state(0),
    logs = useData(user ? "workflows" : null, version);
  return (
    <>
      {id > 0 && <Runner id={id} key={id} />}
      <div className="agentgrid">
        {agents?.map(({ name, tool, id }, i) => {
          let Icon = symbols[i],
            runs =
              logs?.filter((l) => l.data.logs.some((a) => a.id === id)) || [];
          return (
            <Panel key={id}>
              <div className="between">
                <div className="square">
                  <Icon />
                </div>
                <small>
                  #{id} · {tool}
                </small>
              </div>
              <h3>{t(name)}</h3>
              <p>{t(descriptions[i])}</p>
              <small>
                {runs.length} logged ·{" "}
                {runs.length ? date(runs[0].created) : "Ready"}
              </small>
              <button
                onClick={() => {
                  select(id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {t("Run agent")}
                <ArrowRight />
              </button>
            </Panel>
          );
        })}
      </div>
    </>
  );
}
function Command() {
  const { user, version, pick, setPick, act, auto, toggle } = useApp(),
    history = useData(user ? "workflows" : null, version);
  return (
    <>
      <Panel title="Scenario">
        <div className="wrap">
          <button onClick={() => toggle(!auto)}>
            {t(auto ? "Pause" : "Monitor")} · +1h / 30s
          </button>
          <button onClick={() => setPick({ ...pick, hour: 0 })}>
            {t("Reset")}
          </button>
          <small>
            +{pick.hour}h / 72h ·{" "}
            {user ? "Alerts saved" : "Sign in to save alerts"}
          </small>
        </div>
      </Panel>
      <div className="grid2">
        <Runner initial="Forecast" />
        <Panel title="History">
          {!user ? (
            <Sign />
          ) : (
            history?.map((e) => (
              <details key={e.id}>
                <summary>
                  #{e.id} · {date(e.created)} · {t(e.data.status)}
                </summary>
                <Output out={e.data} />
                {e.data.status === "Pending review" && (
                  <button
                    onClick={() =>
                      act(() => api("workflows/" + e.id + "/cancel", {}))
                    }
                  >
                    {t("Cancel")}
                  </button>
                )}
              </details>
            ))
          )}
        </Panel>
      </div>
    </>
  );
}
function Guidance() {
  const { s, user } = useApp();
  return (
    <div className="grid2">
      <Panel title="Personal guidance">
        <h2>
          {t(s.risk.category)} · {s.risk.score}/100
        </h2>
        <p>{t(s.risk.action)}</p>
        <p>
          {user?.profile.needs
            ? "Arrange an accessible evacuation plan with a trusted helper."
            : "Pack water, medication, documents and a charged phone."}
        </p>
        <p>
          {user?.profile.household || 1} people ·{" "}
          {s.risk.score >= (user?.profile.threshold ?? 50)
            ? t("Demo alert")
            : t("Below threshold")}
        </p>
        {!user && <Sign />}
      </Panel>
      <Runner initial="Preparedness" />
    </div>
  );
}
function Emergency() {
  const { user, pick, version, act } = useApp(),
    history = useData(user ? "emergency/requests" : null, version);
  return (
    <div className="grid2">
      <Panel title="Emergency help">
        <a className="danger" href="tel:112">
          <LifeBuoy />
          {t("Call 112")} · India
        </a>
        <p>
          {i18n.language === "hi"
            ? "सुरक्षित हो तो ऊँची जगह जाएँ। बाढ़ के पानी और बिजली के तारों से दूर रहें।"
            : "Move to higher ground if safe. Avoid floodwater and electrical wires. Seek medical care for injuries."}
        </p>
        <b>{t("Training only. No emergency dispatch.")}</b>
        {user ? (
          <form
            onSubmit={(e) => {
              const v = form(e);
              if (confirm(t("Training only. No emergency dispatch.")))
                act(
                  () =>
                    api("emergency/request", { ...pick, ...v, confirm: true }),
                  "Training request logged",
                );
            }}
          >
            <Input name="message" required label="Description" minLength={3} />
            <button>{t("Submit")} · DEMO</button>
          </form>
        ) : (
          <Sign />
        )}
        {history?.map((e) => (
          <p key={e.id}>
            #{e.id} {t(e.data.status)} · {date(e.created)}
          </p>
        ))}
      </Panel>
      <Runner initial="Emergency" />
    </div>
  );
}
function Resources() {
  const { s } = useApp(),
    [q, set] = state("");
  return (
    <div className="grid2">
      <Panel title="Resources">
        <input
          placeholder="Search training facilities"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        {s.resources
          .filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
          .map((r) => (
            <div className="line between" key={r.id}>
              <Building2 />
              <span>
                {t(r.name)}
                <small>{s.zones[r.id].name}</small>
              </span>
              <b>
                {t(r.open ? "Open" : "Closed")} · {r.capacity}
              </b>
            </div>
          ))}
        <p>Simulated capacity only. These are not real facilities.</p>
      </Panel>
      <Panel title="City risk map">
        <RiskMap data={s} layer="Resources" />
      </Panel>
    </div>
  );
}
function Analytics() {
  const { s, query, incidents } = useApp();
  return (
    <>
      <Metrics data={s} />
      <div className="grid2">
        <Rain label="Risk score" data={{ hourly: s.progress }} unit="/100" />
        <Panel title="Recovery">
          <h2>{s.recovery}%</h2>
          <progress max="100" value={s.recovery} />
          <p>Historical flood counts · 5 training years</p>
          <b>{s.history.join(" → ")}</b>
          <p>
            Verified training reports ·{" "}
            {incidents?.reduce((a, b) => a + b.count, 0) || 0}
          </p>
          <a href={"/api/analytics/export?" + query}>{t("Download")} CSV ↓</a>
        </Panel>
        <Panel title="Risk zones">
          <Zones data={s} />
        </Panel>
        <Runner initial="Recovery" />
      </div>
    </>
  );
}
function Review({ items, kind }) {
  const { act } = useApp();
  return items?.map((e) => (
    <details key={e.id}>
      <summary>
        #{e.id} · {e.data.title || e.data.message} · {t(e.data.status)}
      </summary>
      <p>{e.data.description}</p>
      {e.has_image && (
        <img alt="Incident" src={"/api/reports/" + e.id + "/image"} />
      )}
      <Output out={e.data.review} />
      <form
        onSubmit={(ev) => {
          let v = form(ev);
          if (confirm(v.status + "?"))
            act(() =>
              api(
                kind === "reports"
                  ? "reports/" + e.id + "/status"
                  : "admin/emergency/" + e.id,
                v,
                "PATCH",
              ),
            );
        }}
      >
        <select name="status">
          {[
            "Verified",
            "Rejected",
            "Assigned",
            "In progress",
            "Resolved",
            "Closed",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button>{t("Save")}</button>
      </form>
    </details>
  ));
}
function Admin() {
  const { version, act, user, s, pick } = useApp(),
    data = useData("admin/dashboard", version);
  if (!data) return <p>{t("Loading")}</p>;
  return (
    <div className="grid2">
      <Panel title="Reports">
        <Review items={data.reports} kind="reports" />
      </Panel>
      <Panel title="Emergency help">
        <Review items={data.emergency} />
      </Panel>
      <Panel title="Accounts">
        {data.users.map((u) => (
          <div key={u.id} className="between line">
            {u.email}
            {u.id === user.id ? (
              u.role
            ) : (
              <Select
                list={["citizen", "operator", "reviewer", "admin"]}
                v={u.role}
                on={(role) =>
                  confirm("Change role?") &&
                  act(() =>
                    api("admin/users/" + u.id + "/role", { role }, "PATCH"),
                  )
                }
              />
            )}
          </div>
        ))}
      </Panel>
      <Panel title="Demo alert">
        <form
          onSubmit={(e) => {
            let v = form(e);
            if (confirm("Publish to all training accounts?"))
              act(() => api("admin/alerts", v), "Published");
          }}
        >
          <Input label="Message" name="message" required />
          <button>{t("Submit")}</button>
        </form>
      </Panel>
      <Panel title="Resources">
        {s.resources.map((r) => (
          <form
            key={r.id}
            onSubmit={(e) => {
              let v = form(e);
              if (confirm("Update capacity?"))
                act(() =>
                  api(
                    "admin/resources/" + r.id,
                    { ...pick, ...v, open: +v.capacity > 0 },
                    "PATCH",
                  ),
                );
            }}
          >
            <Input
              type="number"
              label={t(r.name)}
              name="capacity"
              defaultValue={r.capacity}
              min={0}
              max={5000}
            />
            <button>{t("Save")}</button>
          </form>
        ))}
      </Panel>
      <Panel title="Command center">
        {data.workflows.map((e) => (
          <details key={e.id}>
            <summary>
              #{e.id} · {t(e.data.status)}
            </summary>
            <Output out={e.data} />
            {e.data.status === "Pending review" &&
              ["approve", "reject"].map((k) => (
                <button
                  key={k}
                  onClick={() =>
                    confirm(k + "?") &&
                    act(() => api("workflows/" + e.id + "/" + k, {}))
                  }
                >
                  {k}
                </button>
              ))}
          </details>
        ))}
      </Panel>
      <Panel title="Audit">
        {data.audit.map((e) => (
          <p key={e.id}>
            {date(e.created)} · {e.data.action} #{e.data.target}
          </p>
        ))}
      </Panel>
    </div>
  );
}
function SettingsPage() {
  const { lang, user, dark, theme, version, go } = useApp(),
    role = user?.role,
    queue = useData(
      role === "reviewer"
        ? "admin/reports"
        : role === "operator"
          ? "operator/requests"
          : null,
      version,
    );
  return (
    <div className="grid2">
      <Panel title="Settings & help">
        <label>
          {t("Language")}
          <select value={i18n.language} onChange={(e) => lang(e.target.value)}>
            {Object.entries(langs).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <button onClick={() => theme(!dark)}>
          {t("Dark mode")} · {dark ? "On" : "Off"}
        </button>
        <button onClick={() => go(5)}>{t("My profile")}</button>
        <a href="/docs" target="_blank">
          API documentation ↗
        </a>
      </Panel>
      <Panel title="Water & Early Warning Kendra">
        <p>
          Choose a city, select a scenario and inspect the training map. Risk
          scores combine synthetic hazard, exposure and vulnerability. No real
          forecasts or verified routes.
        </p>
        <p>
          Location names © GeoNames · CC BY 4.0. Basemap © OpenStreetMap
          contributors.
        </p>
        <p>
          Use fictional personal details and photos only. Signed-in activity is
          recorded. AI processing is optional. Regional translations are
          partial.
        </p>
      </Panel>
      {queue && (
        <Panel title="Review queue">
          <Review
            items={queue}
            kind={role === "reviewer" ? "reports" : "emergency"}
          />
        </Panel>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
