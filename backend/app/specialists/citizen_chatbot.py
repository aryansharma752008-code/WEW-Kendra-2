from ..knowledge import retrieve

FIELDS = ["message"]


def citizen(x):
    return dict(question=x["message"], references=retrieve(x["message"]))
