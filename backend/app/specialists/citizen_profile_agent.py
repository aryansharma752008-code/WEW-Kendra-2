FIELDS = ["profile"]


def profile(x):
    p = x["profile"]
    return dict(
        household=p.get("household", 1),
        needs=p.get("needs", "Unspecified"),
        floor=p.get("floor", "Unknown"),
        prepare=[
            "Water for " + str(p.get("household", 1)) + " people",
            "Assisted evacuation plan" if p.get("needs") else "Family meeting point",
        ],
    )
