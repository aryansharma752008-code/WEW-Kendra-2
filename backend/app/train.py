"""Optional synthetic emulator. Does not validate flood likelihood."""

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error
import numpy as np, joblib
from pathlib import Path
from .engine import FIELDS, calculate

path = Path(__file__).parents[1] / "demo.joblib"


def train():
    rng = np.random.default_rng(124)
    X = rng.random((3000, len(FIELDS) + 1)) * [*FIELDS.values(), 100]
    X[:, 1] = np.maximum(1, X[:, 1])
    y = [calculate(dict(zip(FIELDS, x)), x[-1])["score"] for x in X]
    a, b, c, d = train_test_split(X, y, random_state=5, test_size=0.2)
    model = RandomForestRegressor(n_estimators=45, max_depth=10, random_state=1).fit(
        a, c
    )
    joblib.dump(model, path)
    print(
        "Synthetic baseline MAE",
        mean_absolute_error(d, model.predict(b)),
        dict(zip([*FIELDS, "history"], model.feature_importances_.tolist())),
    )


def predict(s):
    return round(
        joblib.load(path).predict(
            [list(s["params"].values()) + [sum(s["history"]) * 1.4]]
        )[0],
        1,
    )


if __name__ == "__main__":
    train()
