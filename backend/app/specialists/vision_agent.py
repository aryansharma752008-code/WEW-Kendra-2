from ..knowledge import astra
import base64, io
from PIL import Image

FIELDS = ["consent", "lang", "photo"]


def vision(x):
    if not x["photo"]:
        return dict(status="Attach an image for inspection")
    im = Image.open(io.BytesIO(base64.b64decode(x["photo"])))
    return dict(
        size=im.size,
        brightness=im.convert("L").resize((1, 1)).getpixel((0, 0)),
        review="Human verification required",
        **(
            astra("Describe image evidence", x["lang"], x["photo"])
            if x["consent"]
            else {"mode": "Metadata only · no consent for external analysis"}
        ),
    )
