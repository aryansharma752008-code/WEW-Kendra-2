from .resources_agent import resources
from ..knowledge import retrieve

FIELDS = ["scene"]


def rescue(x):
    return dict(
        dispatch=False,
        emergency="112",
        resources=resources(x),
        sources=retrieve("rescue emergency"),
    )
