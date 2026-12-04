"""Flask starter for Rebasable. Gunicorn binds to $PORT (see rebasable.yaml)."""
import os

from flask import Flask, jsonify

app = Flask(__name__)


@app.get("/")
def index():
    return jsonify(
        message="Hello from Flask on Rebasable",
        service=os.environ.get("REBASABLE_SERVICE_NAME"),
    )


@app.get("/healthz")
def healthz():
    return "ok"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=True)
