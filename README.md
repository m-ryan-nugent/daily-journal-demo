# Daily Journal

A minimal daily journal web application built with Flask and SQLite.

## Features

- Simple web interface for writing journal entries
- RESTful API for managing entries
- Persistent storage using SQLite
- Clean, minimalist UI

## Requirements

- Python 3.10+
- [uv](https://docs.astral.sh/uv/) - Fast Python package installer and resolver

## Installation

1. Clone or download this project
2. Install dependencies using `uv`:
   ```bash
   uv sync
   ```
3. Activate the virtual environment:
   ```bash
   source .venv/bin/activate
   ```

## Usage

1. Start the Flask development server:
   ```bash
   python app.py
   ```
2. Open your browser and navigate to `http://localhost:5000`
3. Start writing your daily journal entries

## Project Structure

```
.
├── app.py              # Flask application and API endpoints
├── pyproject.toml      # Project configuration
├── journal.db          # SQLite database (created on first run)
└── static/
    ├── index.html      # Frontend HTML
    ├── app.js          # Frontend JavaScript
    └── style.css       # Frontend styles
```

## API Endpoints

- `GET /api/entries` - Retrieve all journal entries (ordered by most recent first)
- `POST /api/entries` - Create a new journal entry
- `DELETE /api/entries/<id>` - Delete a journal entry
