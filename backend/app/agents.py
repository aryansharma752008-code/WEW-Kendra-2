import json, time, re, uuid
from typing import TypedDict
from langgraph.graph import StateGraph, END
from .specialists.citizen_profile_agent import profile, FIELDS as fields_profile
from .specialists.user_guide_agent import guide, FIELDS as fields_guide
from .specialists.assistant_agent import assistant, FIELDS as fields_assistant
from .specialists.weather_agent import weather, FIELDS as fields_weather
from .specialists.flood_prediction_agent import prediction, FIELDS as fields_prediction
from .specialists.analytics_recovery_agent import recovery, FIELDS as fields_recovery
from .specialists.medical_help_agent import medical, FIELDS as fields_medical
from .specialists.report_verification_agent import (
    verification,
    FIELDS as fields_verification,
)
from .specialists.safe_route_planning_agent import planning, FIELDS as fields_planning
from .specialists.risk_assessment_agent import risk, FIELDS as fields_risk
from .specialists.notification_agent import notification, FIELDS as fields_notification
from .specialists.resources_agent import resources, FIELDS as fields_resources
from .specialists.vision_agent import vision, FIELDS as fields_vision
from .specialists.citizen_chatbot import citizen, FIELDS as fields_citizen
from .specialists.emergency_rescue_agent import rescue, FIELDS as fields_rescue
from .knowledge import astra, choose_flow

names = [
    "Citizen profile",
    "User guide",
    "Assistant",
    "Weather",
    "Flood prediction",
    "Analytics & recovery",
    "Medical help",
    "Report verification",
    "Safe route planning",
    "Risk assessment",
    "Notification",
    "Resources",
    "Vision",
    "Citizen chatbot",
    "Emergency rescue",
]
tools = [
    profile,
    guide,
    assistant,
    weather,
    prediction,
    recovery,
    medical,
    verification,
    planning,
    risk,
    notification,
    resources,
    vision,
    citizen,
    rescue,
]
scopes = [
    fields_profile,
    fields_guide,
    fields_assistant,
    fields_weather,
    fields_prediction,
    fields_recovery,
    fields_medical,
    fields_verification,
    fields_planning,
    fields_risk,
    fields_notification,
    fields_resources,
    fields_vision,
    fields_citizen,
    fields_rescue,
]
registry = [dict(id=i + 1, name=n, tool=tools[i].__name__) for i, n in enumerate(names)]
flows = {
    "Forecast": [3, 4, 5, 10, 11],
    "Incident": [13, 8, 10, 11],
    "Emergency": [15, 10, 7, 12, 9],
    "Recovery": [6, 12, 10],
    "Preparedness": [1, 4, 10, 3],
    "Chat": [14],
}


def intent(q):
    for pattern, k in [
        ("emergency|rescue|trapped|medical|बचाव|मदद", "Emergency"),
        ("rain|weather|flood|बारिश|मौसम", "Forecast"),
        ("recover|cleanup", "Recovery"),
        ("prepare|family|kit", "Preparedness"),
        ("report|complaint", "Incident"),
    ]:
        if re.search(pattern, q, re.I):
            return k
    return "Chat"


class State(TypedDict, total=False):
    inputs: dict
    queue: list
    logs: list
    result: dict
    review: bool
    errors: list


def supervise(s):
    x = s["inputs"]
    flow = x["flow"]
    if not x["agent"] and flow == "Auto":
        flow = intent(x["message"])
        if x["consent"]:
            flow = choose_flow(x["message"], list(flows), flow)
    chosen = [x["agent"]] if x["agent"] else flows[flow]
    return dict(queue=chosen, logs=[], errors=[], review=8 in chosen)


def node(i):
    def run(s):
        t = time.monotonic()
        try:
            val = tools[i - 1]({k: s["inputs"][k] for k in scopes[i - 1]})
            if not isinstance(val, dict):
                raise ValueError()
            json.dumps(val, allow_nan=False)
            return dict(
                queue=s["queue"][1:],
                logs=s["logs"]
                + [
                    dict(
                        **registry[i - 1],
                        ms=round((time.monotonic() - t) * 1000, 2),
                        output=val,
                    )
                ],
            )
        except Exception:
            return dict(queue=[], errors=["Tool failed: " + names[i - 1]])

    return run


def dispatch(s):
    if s["errors"]:
        return "recover"
    if s["queue"]:
        return "tool" + str(s["queue"][0])
    return "human" if s["review"] else "aggregate"


def aggregate(s):
    x = s["inputs"]
    logs = s["logs"]
    ctx = dict(
        language=x["lang"],
        location=x["scene"]["city"]["name"],
        demo=True,
        scenario=x["scene"]["scenario"],
        results=logs,
    )
    brain = (
        astra(x["message"], ctx)
        if x["consent"] and x["agent"] != 13
        else dict(mode="Local tools")
    )
    return dict(
        result=dict(
            workflow_id=str(uuid.uuid4()),
            logs=logs,
            errors=s["errors"],
            status="Error"
            if s["errors"]
            else "Pending review"
            if s["review"]
            else "Completed",
            **brain,
        )
    )


graph = StateGraph(State)
graph.add_node("supervisor", supervise)
graph.set_entry_point("supervisor")
graph.add_conditional_edges("supervisor", dispatch)
for i in range(1, 16):
    key = "tool" + str(i)
    graph.add_node(key, node(i))
    graph.add_conditional_edges(key, dispatch)
graph.add_node("human", lambda s: dict(review=True))
graph.add_edge("human", "aggregate")
graph.add_node("recover", lambda s: dict(review=False))
graph.add_edge("recover", "aggregate")
graph.add_node("aggregate", aggregate)
graph.add_edge("aggregate", END)
runner = graph.compile()


def execute(
    scene,
    message="",
    flow="Auto",
    agent=0,
    profile=None,
    lang="en",
    start=0,
    end=8,
    photo=None,
    consent=False,
    duplicates=0,
):
    profile = profile or {}
    return runner.invoke({"inputs": locals()}, {"recursion_limit": 12})["result"]
