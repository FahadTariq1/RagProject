from retrieval import retrieve

query = "What is the leave policy?"

results = retrieve(query)

for i, doc in enumerate(results):
    print("\n--- RESULT", i+1, "---")
    print(doc.page_content)