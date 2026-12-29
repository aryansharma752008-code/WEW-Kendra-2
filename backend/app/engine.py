import random, json, math
from pathlib import Path
from datetime import datetime, timezone
import networkx as nx

CITIES = json.loads((Path(__file__).parents[1] / "data/cities.json").read_text())
SCENARIOS = [
    "Normal weather",
    "Light rainfall",
    "Moderate rainfall",
    "Heavy rainfall",
    "Extreme rainfall",
    "Urban waterlogging",
    "Drainage blockage",
    "River overflow",
    "Flash flood",
    "Widespread flooding",
    "Road closure",
    "Emergency evacuation",
    "Post-flood recovery",
]
FIELDS = dict(
    rain=150,
    duration=24,
    river=12,
    blockage=100,
    capacity=100,
    saturation=100,
    elevation=200,
    runoff=100,
    exposure=100,
    vulnerability=100,
)


def clamp(v):
    return min(100, max(0, round(v)))


def category(x):
    return ["Low", "Moderate", "High", "Critical"][min(3, x // 25)]


def calculate(p, history=0):
    rain = p["rain"]
    volume = rain * p["duration"]
    drain = p["capacity"] * (1 - p["blockage"] / 100)
    f = {
        "Rainfall": clamp(rain * 1.6),
        "Accumulation": clamp(volume / 2),
        "Forecast": clamp(rain * min(6, p["duration"]) / 2),
        "Drain stress": clamp(100 * rain / (drain + rain + 1)),
        "Soil saturation": p["saturation"],
        "River level": clamp(p["river"] * 10),
        "Low elevation": clamp(100 - p["elevation"] * 3),
        "Runoff": p["runoff"],
        "Flood history": history,
    }
    a, b, c, d, e, g, h, j, k = f.values()
    water = clamp(0.3 * d + 0.22 * a + 0.2 * b + 0.15 * j + 0.13 * e)
    flood = clamp(
        0.21 * b + 0.15 * c + 0.24 * g + 0.1 * h + 0.12 * e + 0.1 * j + 0.08 * k
    )
    hazard = clamp(0.48 * water + 0.52 * flood)
    score = clamp(0.8 * hazard + 0.1 * p["exposure"] + 0.1 * p["vulnerability"])
    return dict(
        score=score,
        category=category(score),
        hazard=hazard,
        waterlogging=water,
        flood=flood,
        exposure=p["exposure"],
        vulnerability=p["vulnerability"],
        factors=sorted(f, key=f.get, reverse=True)[:3],
        uncertainty="High · synthetic inputs",
        action=[
            "Monitor official updates.",
            "Prepare essentials and check drains from a safe distance.",
            "Avoid low roads. Prepare to move if advised.",
            "Follow official evacuation instructions. Never enter floodwater.",
        ][min(3, score // 25)],
    )


def scene(city=1, scenario=3, overrides=None, hour=0):
    loc = CITIES[city]
    r = random.Random(city + 327)
    rain = [0, 3, 12, 32, 95, 35, 23, 26, 110, 70, 22, 82, 1][scenario]
    rain = round(rain * (1 + 0.16 * math.sin(hour * 0.6)))
    intensity = min(1, rain / 70)
    p = dict(
        rain=rain,
        duration=[1, 2, 3, 5, 8, 6, 5, 8, 2, 12, 4, 10, 1][scenario],
        river=11 if scenario == 7 else round(1 + intensity * 8 + r.random(), 1),
        blockage=94 if scenario in (5, 6) else r.randint(15, 45),
        capacity=r.randint(22, 56),
        saturation=90 if scenario in (7, 12) else round(20 + intensity * 75),
        elevation=r.randint(3, 38),
        runoff=round(24 + intensity * 70),
        exposure=r.randint(45, 97),
        vulnerability=r.randint(26, 80),
    )
    p.update(overrides or {})
    history = [r.randrange(0, 13) for _ in range(5)]
    result = calculate(p, sum(history) * 1.4)
    score = result["score"]
    hourly = [
        round(
            p["rain"]
            * (0.65 + 0.35 * math.cos(i * 0.51))
            * (1 if i < p["duration"] else 0.22),
            1,
        )
        for i in range(24)
    ]
    zones = []
    resources = []
    for i, n in enumerate(
        [
            "Northwest",
            "North",
            "Northeast",
            "West",
            "Central",
            "East",
            "Southwest",
            "South",
            "Southeast",
        ]
    ):
        risk = clamp(score + r.randint(-17, 17))
        point = [
            round(loc["lat"] + (1 - i // 3) * 0.018, 5),
            round(loc["lon"] + (i % 3 - 1) * 0.021, 5),
        ]
        zones.append(
            dict(
                id=i,
                name=n,
                point=point,
                score=risk,
                category=category(risk),
                depth=max(0, risk - 36),
                closed=risk >= 89 or (scenario == 10 and i == 4),
                infrastructure=["School", "Bridge", "Clinic"][i % 3],
            )
        )
        if i % 2 == 0:
            resources.append(
                dict(
                    id=i,
                    name=[
                        "Relief shelter",
                        "Hospital",
                        "Rescue post",
                        "Medical centre",
                        "Community shelter",
                    ][i // 2],
                    point=point,
                    capacity=max(0, 120 - risk) if risk < 89 else 0,
                    open=not zones[-1]["closed"],
                )
            )
    series = [
        calculate({**p, "duration": i + 1}, sum(history) * 1.4) for i in range(24)
    ]
    trends = [
        hourly,
        [v["flood"] for v in series],
        [v["waterlogging"] for v in series],
        [round(min(12, p["river"] + sum(hourly[:i]) / 480), 2) for i in range(24)],
    ]
    return dict(
        trends=trends,
        demo=True,
        source="Seeded WEW training dataset",
        city=loc,
        scenario=SCENARIOS[scenario],
        scenario_id=scenario,
        hour=hour,
        generated=datetime.now(timezone.utc).isoformat(),
        params=p,
        risk=result,
        zones=zones,
        resources=resources,
        history=history,
        temperature=round(32 - intensity * 7),
        humidity=round(57 + intensity * 40),
        wind=round(9 + intensity * 34),
        hourly=hourly,
        daily=[round(sum(hourly) * v) for v in (1, 0.72, 0.52, 0.28, 0.15, 0.23, 0.13)],
        progress=[v["score"] for v in series],
        recovery=78 if scenario == 12 else 100 - score,
    )


def route(s, start=0, end=8):
    z = s["zones"]
    g = nx.Graph()
    for i, a in enumerate(z):
        for j in (i + 1, i + 3):
            if j >= 9 or (j == i + 1 and i % 3 == 2) or a["closed"] or z[j]["closed"]:
                continue
            distance = (
                2 if j == i + 3 else 2.33 * math.cos(math.radians(s["city"]["lat"]))
            )
            g.add_edge(
                i,
                j,
                km=distance,
                cost=distance * (1 + (a["score"] + z[j]["score"]) / 55),
            )
    try:
        path = nx.shortest_path(g, start, end, weight="cost")
        return dict(
            path=path,
            km=round(nx.path_weight(g, path, "km"), 2),
            zones=[z[i]["name"] for i in path],
            warning="Hypothetical grid only. Never use for navigation.",
        )
    except (nx.NetworkXNoPath, nx.NodeNotFound):
        return dict(
            path=[], warning="No open training route. Follow local authorities."
        )
