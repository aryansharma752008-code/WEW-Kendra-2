from ..engine import route

FIELDS = ["end", "scene", "start"]


def planning(x):
    return route(x["scene"], x["start"], x["end"])
