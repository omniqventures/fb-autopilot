# yt-dlp Restricted Wrapper

This wrapper implements strict compliance with Section 4m & 6 of the fb-autopilot master prompt.

## Compliance Guards
- **Mandatory Flags**: Strictly requires both `--source-url` and `--license`.
- **Refusal**: Automatically refuses execution if either flag is missing or if the declared license is not verified as CC0, CC-BY, Public Domain, or Own Clip.
- **Audit Logging**: Every invocation logs the exact source URL, license string, timestamp, and local file path to `/logs/downloads.json`.
- **Never Download Other Creators' Reposts**: Strictly for user's own footage or declared open-license sources.

## Usage
```bash
node tools/yt-dlp/ytdlp-wrapper.js --source-url "https://..." --license "CC0 Public Domain" --output "assets/stock/clip.mp4"
```

