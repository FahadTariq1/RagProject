from langchain_google_genai import ChatGoogleGenerativeAI
from retrieval import retrieve

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    temperature=0
)

def ask_question(question: str):

    docs = retrieve(question)

    context = "\n\n".join([d.page_content for d in docs])

    prompt = f"""
You are a helpful HR assistant.

Answer ONLY using the context below.
If the answer is not in the context, say "I don't know".

Context:
{context}

Question:
{question}
"""

    response = llm.invoke(prompt)

    return response.content


if __name__ == "__main__":
    q = "What is the leave policy?"
    print(ask_question(q))