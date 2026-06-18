'use client';
import { useState, useRef } from 'react';

export default function ScreenRecordingToolClient() {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { 
          cursor: 'always' 
        },
        audio: audioEnabled,
      } as any);

      streamRef.current = stream;
      chunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `screen-recording-${Date.now()}.webm`;
        a.click();
        setRecordingTime(0);
      };

      mediaRecorder.start();
      setIsRecording(true);

      let timer = 0;
      const interval = setInterval(() => {
        timer++;
        setRecordingTime(timer);
      }, 1000);

      stream.getTracks().forEach((track) => {
        track.onended = () => {
          clearInterval(interval);
          setIsRecording(false);
          setIsPaused(false);
        };
      });
    } catch (err: any) {
      console.error('Recording failed:', err.message);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      setIsPaused(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px', marginBottom: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div
              style={{
                fontSize: '48px',
                fontWeight: 700,
                fontFamily: 'monospace',
                color: isRecording ? '#ef4444' : '#64748b',
                marginBottom: '12px',
              }}
            >
              {formatTime(recordingTime)}
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              {!isRecording ? (
                <button onClick={startRecording} className="jf-btn jf-btn-primary" style={{ minWidth: '120px' }}>
                  ● Start Recording
                </button>
              ) : (
                <>
                  <button
                    onClick={pauseRecording}
                    className="jf-btn jf-btn-primary"
                    style={{ minWidth: '120px', backgroundColor: isPaused ? '#f59e0b' : '#3b82f6' }}
                  >
                    {isPaused ? '▶ Resume' : '⏸ Pause'}
                  </button>
                  <button onClick={stopRecording} className="jf-btn jf-btn-ghost" style={{ minWidth: '120px' }}>
                    ⏹ Stop
                  </button>
                </>
              )}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={audioEnabled}
                onChange={(e) => setAudioEnabled(e.target.checked)}
                disabled={isRecording}
              />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Include System Audio</span>
            </label>
            <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#64748b' }}>
              Note: Audio capture depends on browser and system permissions
            </p>
          </div>
        </div>

        <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Recording Features:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Full screen or window selection</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Optional system audio recording</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Pause and resume functionality</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Automatic download after recording</p>
        </div>
      </div>
    </section>
  );
}
