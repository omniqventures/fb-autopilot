# Whisper Word-Level Transcription Wrapper

This wrapper integrates `openai-whisper` (`version 20250625` with PyTorch on Python 3.13) to extract precise word-level timestamps.

## Features
- **Word-Level Timing**: Uses `word_timestamps=True` to calculate exact start and end millisecond timestamps for each spoken word.
- **Dynamic ASS Subtitle Generation**: Automatically writes `.ass` subtitle files formatted for 1080x1920 vertical video with active-word bright yellow highlight (`#FFDE59`) and bold stroke.
- **Middle-Lower Safe Area Placement**: Positioned at vertical margin `360px` from bottom to stay completely clear of TikTok/Reels/Shorts UI icons and caption overlays.

## Usage
```bash
python tools/whisper/transcribe.py <audio_path> <output.json> <output.ass>
```

