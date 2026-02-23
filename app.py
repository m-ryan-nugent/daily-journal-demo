import sqlite3
import os
from datetime import datetime
from flask import Flask, g, jsonify, request, send_from_directory

app = Flask(__name__, static_folder="static")
DATABASE = os.path.join(os.path.dirname(__file__), "journal.db")


def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    db = sqlite3.connect(DATABASE)
    db.execute(
        """
        CREATE TABLE IF NOT EXISTS entries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    db.commit()
    db.close()


@app.route("/")
def index():
    return send_from_directory("static", "index.html")


@app.route("/api/entries", methods=["GET"])
def get_entries():
    db = get_db()
    rows = db.execute(
        "SELECT id, content, created_at FROM entries ORDER BY created_at DESC"
    ).fetchall()
    entries = [dict(row) for row in rows]
    return jsonify(entries)


@app.route("/api/entries", methods=["POST"])
def create_entry():
    data = request.get_json()
    content = data.get("content", "").strip()
    if not content:
        return jsonify({"error": "Content is required"}), 400

    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    db = get_db()
    db.execute(
        "INSERT INTO entries (content, created_at) VALUES (?, ?)", (content, now)
    )
    db.commit()
    return jsonify({"status": "ok"}), 201


@app.route("/api/entries/<int:entry_id>", methods=["DELETE"])
def delete_entry(entry_id):
    db = get_db()
    db.execute("DELETE FROM entries WHERE id = ?", (entry_id,))
    db.commit()
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5000)
