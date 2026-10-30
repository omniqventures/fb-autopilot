# FFmpeg Wrapper Documentation

This wrapper provides utility methods around the system-installed FFmpeg binary (`version 9.0.2` verified).

## Verified Filters
- **`silencedetect`**: Detects pauses/silences longer than 0.4s to trim dead air automatically.
- **`loudnorm`**: Normalizes integrated loudness to `-16` LUFS (social video standard) with true peak `-1.5` dBFS.
- **`subtitles`**: Burns styled word-by-word subtitles onto vertical video streams using libass.

## Exported Functions
- `normalizeAudio(input, output, targetLufs = -16)`
- `detectSilence(input, noiseDb = -30, minDuration = 0.4)`
- `extractFrame(video, timestamp, outputImage)`
- `burnSubtitles(video, subFile, outputVideo)`

