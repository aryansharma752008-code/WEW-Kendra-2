FIELDS = ["message", "photo", "duplicates"]


def verification(x):
    return dict(
        status="Pending human verification",
        possibleDuplicates=x.get("duplicates", 0),
        hasImage=bool(x["photo"]),
        descriptionLength=len(x["message"]),
        reviewRequired=True,
    )
