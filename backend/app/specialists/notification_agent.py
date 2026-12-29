FIELDS = ["profile", "scene"]


def notification(x):
    return dict(
        draft=True,
        label="DEMO ALERT",
        triggered=x["scene"]["risk"]["score"] >= x["profile"].get("threshold", 50),
        message=x["scene"]["risk"]["action"],
    )
