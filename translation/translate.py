import sys
import json
import contextlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "models" / "indic-en-dist"
INDICTRANS_PATH = ROOT / "IndicTrans2"

sys.path.insert(0, str(INDICTRANS_PATH))

def main():
    if len(sys.argv) != 2:
        raise ValueError("Input JSON file path is required")

    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))

    language = data["language"]
    language_codes = {
        "mr": "mar_Deva",
        "hi": "hin_Deva"
    }

    if language not in language_codes:
        raise ValueError("Unsupported translation language")

    from inference.engine import Model

    # Keep model initialization messages out of the JSON response.
    with contextlib.redirect_stdout(sys.stderr):
        model = Model(
            str(MODEL_PATH),
            device="cpu",
            model_type="ctranslate2"
        )

        translated_title = model.translate_paragraph(
            data["title"], language_codes[language], "eng_Latn"
        ) if data.get("title", "").strip() else ""

        translated_description = model.translate_paragraph(
            data["description"], language_codes[language], "eng_Latn"
        ) if data.get("description", "").strip() else ""

    print(json.dumps({
        "translatedTitle": translated_title,
        "translatedDescription": translated_description
    }, ensure_ascii=False))

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Translation failed: {exc}", file=sys.stderr)
        sys.exit(1)
