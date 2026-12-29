from ..knowledge import retrieve

FIELDS = []


def medical(x):
    return dict(
        urgent="Call 112 in India for emergencies. No diagnosis or dispatch.",
        sources=retrieve("medical health illness"),
    )
