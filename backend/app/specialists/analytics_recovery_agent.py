from ..knowledge import retrieve

FIELDS = ["scene"]


def recovery(x):
    return dict(
        recovery=x["scene"]["recovery"],
        closed=[z["name"] for z in x["scene"]["zones"] if z["closed"]],
        sources=retrieve("recovery cleanup"),
    )
