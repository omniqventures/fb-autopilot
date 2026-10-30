import sys
import os
import json
import whisper

def format_timestamp(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = seconds % 60
    return f"{hours:02d}:{minutes:02d}:{secs:06.3f}"

def format_ass_time(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    centis = int((seconds - int(seconds)) * 100)
    return f"{hours:d}:{minutes:02d}:{secs:02d}.{centis:02d}"

def transcribe_audio(audio_path, output_json_path, output_ass_path=None):
    print(f"[Whisper] Loading model 'base'...")
    model = whisper.load_model("base")
    print(f"[Whisper] Transcribing {audio_path} with word-level timestamps...")
    result = model.transcribe(audio_path, word_timestamps=True)

    words_data = []
    for segment in result.get("segments", []):
        for w in segment.get("words", []):
            words_data.append({
                "word": w["word"].strip(),
                "start": round(w["start"], 3),
                "end": round(w["end"], 3),
                "probability": round(w.get("probability", 1.0), 3)
            })

    output_payload = {
        "text": result.get("text", "").strip(),
        "words": words_data
    }

    with open(output_json_path, "w", encoding="utf-8") as f:
        json.dump(output_payload, f, indent=2)

    # Generate ASS with word-by-word highlighted captions
    if output_ass_path:
        ass_header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Montserrat,74,&H00FFFFFF,&H0000FFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,5,0,2,80,80,360,1
Style: Highlight,Montserrat,78,&H0059DEFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,6,0,2,80,80,360,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
        events = []
        # Group words into 3-word chunks with the current word highlighted
        chunk_size = 3
        for i in range(0, len(words_data), chunk_size):
            chunk = words_data[i:i + chunk_size]
            for curr_idx, curr_w in enumerate(chunk):
                start_str = format_ass_time(curr_w["start"])
                end_str = format_ass_time(curr_w["end"])
                
                # Format chunk: current word highlighted in bright yellow
                line_parts = []
                for p_idx, p_w in enumerate(chunk):
                    if p_idx == curr_idx:
                        line_parts.append(f"{{\\c&H0059DEFF&\\b1}}{p_w['word']}{{\\r}}")
                    else:
                        line_parts.append(f"{{\\c&H00FFFFFF&}}{p_w['word']}{{\\r}}")
                text_line = " ".join(line_parts).upper()
                events.append(f"Dialogue: 0,{start_str},{end_str},Default,,0,0,0,,{text_line}")

        with open(output_ass_path, "w", encoding="utf-8") as f:
            f.write(ass_header + "\n".join(events) + "\n")

    print(f"[Whisper] Transcription completed successfully. Saved {len(words_data)} word markers.")
    return output_payload

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python transcribe.py <audio_path> <output_json_path> [output_ass_path]")
        sys.exit(1)
    audio = sys.argv[1]
    out_json = sys.argv[2]
    out_ass = sys.argv[3] if len(sys.argv) > 3 else None
    transcribe_audio(audio, out_json, out_ass)

