from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="ManifestoHub Simple API")

# Allow requests from the frontend (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- In-Memory Database Models ---
class Manifesto(BaseModel):
    category: str
    content: str

class Candidate(BaseModel):
    id: int
    name: str
    party: str
    constituency: str
    manifestos: List[Manifesto] = []
    views: int = 0
    saves: int = 0

# --- In-Memory Data ---
candidates_db = [
    Candidate(
        id=1, 
        name="Rajesh Kumar", 
        party="BJP", 
        constituency="Bengaluru South",
        manifestos=[
            Manifesto(category="Education", content="Build 50 new government schools."),
            Manifesto(category="Healthcare", content="Free annual health checkups.")
        ],
        views=1240,
        saves=342
    ),
    Candidate(
        id=2, 
        name="Priya Suresh", 
        party="INC", 
        constituency="Bengaluru South",
        manifestos=[]
    )
]

# --- API Endpoints ---

@app.get("/")
def read_root():
    return {"message": "Welcome to ManifestoHub Backend!"}

@app.get("/candidates", response_model=List[Candidate])
def get_candidates(constituency: Optional[str] = None):
    if constituency:
        return [c for c in candidates_db if c.constituency == constituency]
    return candidates_db

@app.get("/candidates/{candidate_id}", response_model=Candidate)
def get_candidate_details(candidate_id: int):
    for candidate in candidates_db:
        if candidate.id == candidate_id:
            # Increment view count when fetching details
            candidate.views += 1
            return candidate
    raise HTTPException(status_code=404, detail="Candidate not found")

@app.post("/candidates/{candidate_id}/save")
def save_candidate(candidate_id: int):
    for candidate in candidates_db:
        if candidate.id == candidate_id:
            candidate.saves += 1
            return {"message": "Saved successfully", "total_saves": candidate.saves}
    raise HTTPException(status_code=404, detail="Candidate not found")
