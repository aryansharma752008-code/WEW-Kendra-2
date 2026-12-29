import re

FIELDS = ["message"]


def guide(x):
    return dict(
        section="Reports → New report"
        if re.search("issue|report|complaint", x["message"], re.I)
        else "City risk map → Select zones → Plan route",
        source="WEW navigation",
    )
