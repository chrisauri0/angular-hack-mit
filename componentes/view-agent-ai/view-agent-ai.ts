import { Component } from '@angular/core';

interface Message {
  role: 'user' | 'agent';
  text: string;
}
@Component({
  selector: 'app-view-agent-ai',
  imports: [],
  templateUrl: './view-agent-ai.html',
  styleUrl: './view-agent-ai.scss'
})
export class ViewAgentAi {
  messages: Message[] = [];
  showWorkouts = false;
  workouts: string[] = ['Push-ups', 'Squats', 'Plank'];

  async callElevenLabsAPI(text: string): Promise<{ text: string; audio: string }> {
    const res = await fetch('/api/elevenlabs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  }

  playBase64Audio(base64: string) {
    const byteString = atob(base64.split(',').pop() || base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
    const blob = new Blob([ab], { type: 'audio/mpeg' });
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.play();
  }

  async sendToAgent(text: string) {
    this.messages.push({ role: 'user', text });
    try {
      const response = await this.callElevenLabsAPI(text);
      if (response.text) {
        this.messages.push({ role: 'agent', text: response.text });
      }
      if (response.audio) {
        this.playBase64Audio(response.audio);
      }
    } catch (err) {
      this.messages.push({ role: 'agent', text: 'Error contacting ElevenLabs API.' });
    }
  }

  startListening() {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Tu navegador no soporta SpeechRecognition');
      return;
    }
    const recog = new SpeechRecognition();
    recog.lang = 'en-US';
    recog.interimResults = false;
    recog.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      const lower = transcript.toLowerCase();
      if (lower.includes('workout')) {
        this.showWorkouts = true;
        const workoutText = `Your pending workouts are: ${this.workouts.join(', ')}`;
        this.sendToAgent(workoutText);
      } else if (lower.includes('close')) {
        this.showWorkouts = false;
        this.sendToAgent('Closing the workout list now.');
      }
    };
    recog.onerror = (e: any) => console.error('STT error', e);
    recog.start();
  }
}
