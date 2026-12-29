FIELDS = ["scene"]


def resources(x):
    return dict(
        available=[r["name"] for r in x["scene"]["resources"] if r["open"]],
        capacity=sum(r["capacity"] for r in x["scene"]["resources"]),
    )
