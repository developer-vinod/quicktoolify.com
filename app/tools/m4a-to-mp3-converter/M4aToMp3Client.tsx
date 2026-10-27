'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const FFMPEG_CORE_BASE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd';

type FFmpegEngine = import('@ffmpeg/ffmpeg').FFmpeg;

export default function M4aToMp3Client() {
  const engineRef = useRef<FFmpegEngine | null>(null);
  const engineLoadingRef = useRef<Promise<FFmpegEngine> | null>(null);
  const outputUrlRef = useRef<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [bitrate, setBitrate] = useState(192);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [downloadName, setDownloadName] = useState('converted.mp3');

  const clearOutput = useCallback(() => {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    outputUrlRef.current = null;
    setDownloadUrl('');
  }, []);

  useEffect(() => () => {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    engineRef.current?.terminate();
  }, []);

  const getEngine = async () => {
    if (engineRef.current) return engineRef.current;
    if (engineLoadingRef.current) return engineLoadingRef.current;

    engineLoadingRef.current = (async () => {
      const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
        import('@ffmpeg/ffmpeg'),
        import('@ffmpeg/util'),
      ]);
      const engine = new FFmpeg();
      const [coreURL, wasmURL] = await Promise.all([
        toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.js`, 'text/javascript'),
        toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.wasm`, 'application/wasm'),
      ]);
      await engine.load({ coreURL, wasmURL });
      engineRef.current = engine;
      return engine;
    })();

    try {
      return await engineLoadingRef.current;
    } finally {
      engineLoadingRef.current = null;
    }
  };

  const acceptFile = (candidate?: File) => {
    if (!candidate) return;
    clearOutput();
    setError('');
    setStatus('');
    if (!candidate.name.toLowerCase().endsWith('.m4a')) {
      setFile(null);
      setError('Please choose an M4A audio file.');
      return;
    }
    if (candidate.size > MAX_FILE_BYTES) {
      setFile(null);
      setError('This file is larger than 50 MB. Choose a smaller M4A file.');
      return;
    }
    setFile(candidate);
  };

  const convert = async () => {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    clearOutput();
    let engine: FFmpegEngine | null = null;
    try {
      setStatus('Loading the audio converter. First use downloads the conversion engine (~31 MB)…');
      engine = await getEngine();
      setStatus('Converting your M4A file on this device…');
      const { fetchFile } = await import('@ffmpeg/util');
      await engine.writeFile('input.m4a', await fetchFile(file));
      await engine.exec([
        '-i', 'input.m4a',
        '-map', '0:a:0',
        '-vn',
        '-codec:a', 'libmp3lame',
        '-b:a', `${bitrate}k`,
        '-y', 'output.mp3',
      ]);

      const data = await engine.readFile('output.mp3');
      if (typeof data === 'string' || data.byteLength === 0) {
        throw new Error('The converter returned an empty MP3 file.');
      }
      const outputBytes = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
      const url = URL.createObjectURL(new Blob([outputBytes], { type: 'audio/mpeg' }));
      outputUrlRef.current = url;
      setDownloadUrl(url);
      const baseName = file.name.replace(/\.m4a$/i, '') || 'audio';
      setDownloadName(`${baseName}.mp3`);
      setStatus('Conversion complete. Your MP3 is ready to download.');
    } catch (conversionError) {
      console.error('M4A to MP3 conversion failed:', conversionError);
      setStatus('');
      setError(
        'Conversion could not finish. Check that this is a valid M4A audio file, then try again in a current desktop browser.',
      );
      if (engine) {
        await Promise.allSettled([
          engine.deleteFile('input.m4a'),
          engine.deleteFile('output.mp3'),
        ]);
      }
    } finally {
      if (engine) {
        await Promise.allSettled([
          engine.deleteFile('input.m4a'),
          engine.deleteFile('output.mp3'),
        ]);
      }
      setBusy(false);
    }
  };

  const fileSize = file
    ? file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`
    : '';

  return (
    <section className="m4a-converter" aria-label="M4A to MP3 converter">
      <div className="m4a-converter__card">
        {!file ? (
          <>
            <input
              ref={inputRef}
              type="file"
              accept=".m4a,audio/mp4,audio/x-m4a"
              className="m4a-converter__input"
              aria-label="Choose M4A audio file"
              onChange={(event) => acceptFile(event.target.files?.[0])}
            />
            <button
              type="button"
              className="m4a-converter__dropzone"
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                acceptFile(event.dataTransfer.files?.[0]);
              }}
            >
              <span className="m4a-converter__icon" aria-hidden="true">♫</span>
              <strong>Choose or drop an M4A file</strong>
              <span>Convert iPhone and other M4A audio files to MP3</span>
              <span className="m4a-converter__browse">Browse files</span>
              <small>M4A · Up to 50 MB · No upload to our server</small>
            </button>
          </>
        ) : (
          <>
            <div className="m4a-converter__file" aria-live="polite">
              <span className="m4a-converter__file-icon" aria-hidden="true">♫</span>
              <span className="m4a-converter__file-details">
                <strong title={file.name}>{file.name}</strong>
                <small>{fileSize} · M4A audio</small>
              </span>
              {!busy && (
                <button
                  type="button"
                  className="m4a-converter__remove"
                  onClick={() => {
                    setFile(null);
                    clearOutput();
                    setStatus('');
                    setError('');
                    if (inputRef.current) inputRef.current.value = '';
                  }}
                  aria-label="Remove selected file"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="m4a-converter__settings">
              <label htmlFor="m4a-mp3-bitrate">MP3 quality</label>
              <select
                id="m4a-mp3-bitrate"
                value={bitrate}
                disabled={busy || Boolean(downloadUrl)}
                onChange={(event) => setBitrate(Number(event.target.value))}
              >
                <option value={128}>128 kbps — smaller file</option>
                <option value={192}>192 kbps — recommended</option>
                <option value={320}>320 kbps — highest MP3 bitrate</option>
              </select>
            </div>
            {!downloadUrl ? (
              <button type="button" className="m4a-converter__convert" onClick={convert} disabled={busy}>
                {busy ? 'Converting…' : 'Convert M4A to MP3'}
              </button>
            ) : (
              <a className="m4a-converter__convert" href={downloadUrl} download={downloadName}>
                Download MP3
              </a>
            )}
          </>
        )}
        {status && <p className="m4a-converter__status" role="status" aria-live="polite">{status}</p>}
        {error && <p className="m4a-converter__error" role="alert">{error}</p>}
        {downloadUrl && (
          <audio className="m4a-converter__preview" controls preload="metadata" src={downloadUrl}>
            Your browser does not support audio playback.
          </audio>
        )}
        <p className="m4a-converter__privacy">Your audio stays in your browser. The converter engine is downloaded only when you start conversion; your file is never sent to a server.</p>
      </div>
    </section>
  );
}
