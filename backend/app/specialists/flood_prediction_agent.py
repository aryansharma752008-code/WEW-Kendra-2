FIELDS = ["scene"]


def prediction(x):
    return dict(
        flood=x["scene"]["risk"]["flood"],
        waterlogging=x["scene"]["risk"]["waterlogging"],
        peakRisk=max(x["scene"]["progress"]),
        drivers=x["scene"]["risk"]["factors"],
    )
