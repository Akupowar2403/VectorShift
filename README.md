# VectorShift — Pipeline Builder

A visual drag-and-drop AI pipeline builder. Connect nodes (Input, LLM, Output, Text, etc.) on a canvas, then submit to analyze the pipeline structure.

---

## Requirements

- **Node.js** v16+ and **npm**
- **Python** 3.8+
- **pip** packages: `fastapi`, `uvicorn`, `pydantic`

---

## Setup & Running

### 1. Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs on **http://localhost:8000**

### 2. Frontend (React)

```bash
cd frontend
npm install
npm start
```

Runs on **http://localhost:3004**

> Both servers must be running at the same time for Submit to work.

---

## How to Use

1. **Drag nodes** from the toolbar onto the canvas
2. **Connect nodes** by dragging from the dot on one node to the dot on another
3. **Click Submit Pipeline** to analyze — you'll get a popup showing:
   - Number of nodes
   - Number of edges
   - Whether the pipeline is a valid DAG (no circular loops)
4. **Delete a node** — click the × on any node card
5. **Clear everything** — click the red **Clear Canvas** button in the toolbar
6. **Text node variables** — type `{{variableName}}` in a Text node to auto-create an input handle

---

## Node Types

| Node | Color | Description |
|---|---|---|
| Input | Green | Entry point for data |
| Output | Amber | Final output of the pipeline |
| LLM | Purple | Language model step |
| Text | Blue | Text with variable support |
| Filter | Red | Filter data by condition |
| Merge | Cyan | Merge two inputs |
| API Call | Orange | Make an HTTP request |
| Transform | Lime | Transform text (uppercase, trim, etc.) |
| Note | Yellow | Freeform annotation |

---

## Project Structure

```
├── frontend/         # React app
│   └── src/
│       ├── nodes/    # All node components (BaseNode + 9 types)
│       ├── store.js  # Zustand state management
│       ├── ui.js     # ReactFlow canvas
│       ├── toolbar.js
│       └── submit.js
└── backend/
    └── main.py       # FastAPI — /pipelines/parse endpoint
```
