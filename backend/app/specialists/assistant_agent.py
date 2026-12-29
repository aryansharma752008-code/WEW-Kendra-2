from ..knowledge import retrieve

FIELDS = ["message", "scene"]


def assistant(x):
    return dict(
        location=x["scene"]["city"]["name"],
        action=x["scene"]["risk"]["action"],
        evidence=retrieve(x["message"] + " kit"),
    )
