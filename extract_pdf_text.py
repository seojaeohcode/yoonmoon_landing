
import pypdf
import sys
import os

pdf_path = r"c:\Users\seoco\OneDrive\Desktop\yoonmoon_landing\tech_patent_editing_club_proposal.pdf"
output_path = r"c:\Users\seoco\OneDrive\Desktop\yoonmoon_landing\pdf_content.txt"

print(f"Reading from {pdf_path}")

try:
    reader = pypdf.PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"Successfully wrote PDF content to {output_path}")
except Exception as e:
    print(f"Error: {e}")
