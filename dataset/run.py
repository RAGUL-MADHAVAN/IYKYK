import csv, json
from datetime import datetime, timezone

input_file = "questions.csv"
output_file = "questions_ready.json"

rows = []

with open(input_file, "r", encoding="utf-8") as file:
    reader = csv.DictReader(file)
    
    for r in reader:
        doc = {
            "question": r["question"],
            "options": {
                "a": r["option_a"],
                "b": r["option_b"],
                "c": r["option_c"],
                "d": r["option_d"]
            },
            "correctOption": r["ans"].lower(),
            "level": int(r["level"]),
            "subject": "Data Structures",
            "topic": "General",
            "createdBy": "system_default",
            # FIXED: Convert datetime → ISO string
            "createdAt": datetime.now(timezone.utc).isoformat()
        }
        rows.append(doc)

with open(output_file, "w", encoding="utf-8") as out:
    for row in rows:
        out.write(json.dumps(row) + "\n")
