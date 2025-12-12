import React, { useState, useEffect, useRef } from 'react';

const dummyQuestions = [
  { id: 1, text: 'How are you feeling today?' },
  { id: 2, text: 'Describe your sleep pattern last night.' },
  { id: 3, text: 'Have you experienced any anxiety recently?' },
];

const AIDiagnosticReportPage = () => {
  const [recordingStatus, setRecordingStatus] = useState({});
  const [results, setResults] = useState({});
  const mediaRecorders = useRef({}); // store MediaRecorder for each question

  // Timer for recording
  useEffect(() => {
    const interval = setInterval(() => {
      setRecordingStatus((prev) => {
        const newStatus = { ...prev };
        Object.keys(newStatus).forEach((id) => {
          if (newStatus[id]?.isRecording) {
            newStatus[id].time += 1;
          }
        });
        return newStatus;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const playQuestion = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    } else {
      alert(`Playing question: ${text}`);
    }
  };

  const toggleRecording = async (id) => {
    if (!recordingStatus[id]?.isRecording) {
      // Start recording
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        const chunks = [];

        mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
        mediaRecorder.onstop = async () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          // Simulate API call
          const formData = new FormData();
          formData.append('audio', blob, `question-${id}.webm`);
          // Replace with your API call, example:
          // const response = await fetch('/api/analyze', { method: 'POST', body: formData });
          // const result = await response.json();
          // setResults((res) => ({ ...res, [id]: result.text }));

          // For demo, just simulate result:
          setTimeout(() => {
            setResults((res) => ({ ...res, [id]: `AI analysis result for question ${id}` }));
          }, 1000);
        };

        mediaRecorder.start();

        mediaRecorders.current[id] = mediaRecorder;

        setRecordingStatus((prev) => ({
          ...prev,
          [id]: { isRecording: true, time: 0 },
        }));
      } catch (err) {
        alert('Microphone access denied or unavailable.');
      }
    } else {
      // Stop recording
      mediaRecorders.current[id].stop();
      setRecordingStatus((prev) => ({
        ...prev,
        [id]: { ...prev[id], isRecording: false },
      }));
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        AI Diagnostic Report
      </h1>

      <div className="max-w-3xl mx-auto space-y-6">
        {dummyQuestions.map((q) => (
          <div key={q.id} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm flex justify-between items-center">
            <div className="flex-1">
              <p className="text-gray-700 font-medium">{q.text}</p>
              {results[q.id] && (
                <p className="mt-2 text-green-600 font-semibold">{results[q.id]}</p>
              )}
            </div>

            <div className="flex space-x-2 ml-4">
              {/* Record Button */}
              <button
                onClick={() => toggleRecording(q.id)}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition
                  ${recordingStatus[q.id]?.isRecording ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}
                title={recordingStatus[q.id]?.isRecording ? 'Stop Recording' : 'Record Answer'}
              >
                {recordingStatus[q.id]?.isRecording ? formatTime(recordingStatus[q.id].time) : '🎤'}
              </button>

              {/* Play Button */}
              <button
                onClick={() => playQuestion(q.text)}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-600 text-white transition"
                title="Play Question"
              >
                🔊
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIDiagnosticReportPage;
