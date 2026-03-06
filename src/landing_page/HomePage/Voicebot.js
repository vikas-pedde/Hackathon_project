const SARVAM_API_KEY = 'sk_6m8htz82_gmm7EeQTCmuWQgeL5AixadbR'; // Replace with your actual Sarvam API key

async function speechToText(audioBlob) {
  const formData = new FormData();
  formData.append('file', audioBlob);
  formData.append('model', 'saarika:v1');
  formData.append('language_code', 'auto');

  const response = await fetch('https://api.sarvam.ai/speech-to-text', {
    method: 'POST',
    headers: {
      'api-subscription-key': SARVAM_API_KEY,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('STT failed');
  }

  const data = await response.json();
  return { transcript: data.transcript, language_code: data.language_code };
}

async function textToSpeech(text, language_code) {
  const response = await fetch('https://api.sarvam.ai/text-to-speech', {
    method: 'POST',
    headers: {
      'api-subscription-key': SARVAM_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: [text],
      target_language_code: language_code,
      speaker: 'meera',
      model: 'bulbul:v1',
    }),
  });

  if (!response.ok) {
    throw new Error('TTS failed');
  }

  const data = await response.json();
  return data.audio_url; // Assuming it returns audio_url
}

const startVoiceBot = (setMessages, setIsChatActive) => {
  navigator.mediaDevices.getUserMedia({ audio: true })
    .then((stream) => {
      const mediaRecorder = new MediaRecorder(stream);
      let audioChunks = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        try {
          const { transcript, language_code } = await speechToText(audioBlob);
          console.log('User:', transcript);

          setMessages(prev => [...prev, { sender: 'user', text: transcript }]);

          // Send to chat API
          const res = await fetch("http://localhost:5000/api/chat", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              message: transcript,
              language: language_code
            }),
          });

          const data = await res.json();
          const aiReply = data.reply;
          console.log('AI:', aiReply);

          setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);

          // TTS
          const audioUrl = await textToSpeech(aiReply, language_code);
          const audio = new Audio(audioUrl);
          audio.play();

        } catch (err) {
          console.error(err);
          // Fallback to browser TTS
          const speech = new SpeechSynthesisUtterance("Sorry, something went wrong");
          window.speechSynthesis.speak(speech);
        }
      };

      // Start recording
      mediaRecorder.start();
      // Stop after 5 seconds (adjust as needed)
      setTimeout(() => {
        mediaRecorder.stop();
      }, 5000);

    })
    .catch((err) => {
      console.error('Microphone access denied', err);
      alert('Microphone access is required for voice chat');
    });
};

export { startVoiceBot };