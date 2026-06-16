from fastapi import FastAPI
from pydantic import BaseModel

from fastapi.middleware.cors import CORSMiddleware
from app.retrieval import retrieve
from langchain_google_genai import ChatGoogleGenerativeAI

app = FastAPI()

# Gemini LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    temperature=0
)

# Request schema
class ChatRequest(BaseModel):
    question: str


@app.post("/chat")
def chat(req: ChatRequest):

    # 1. Retrieve relevant chunks
    docs = retrieve(req.question)

    # 2. Build context
    context = "\n\n".join([d.page_content for d in docs])

    # 3. Prompt
    prompt = f"""
You are an HR assistant.

Answer ONLY using the context below.
If answer is not present, say "I don't know".

Context:
{context}

Question:
{req.question}
"""

    # 4. Call Gemini
    response = llm.invoke(prompt)

    return {
        "question": req.question,
        "answer": response.content
    }

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
