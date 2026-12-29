FIELDS = ["scene"]


def weather(x):
    return dict(
        next6mm=round(sum(x["scene"]["hourly"][:6]), 1),
        peak=max(x["scene"]["hourly"]),
        humidity=x["scene"]["humidity"],
        daily=x["scene"]["daily"],
    )
