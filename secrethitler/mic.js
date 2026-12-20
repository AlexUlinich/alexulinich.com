// Only a mono microphone source connects here. Transfer 100 ms at a time.
// Leave every output silent and flush the last short frame on Stop.
class DictationInput extends AudioWorkletProcessor {
  constructor() {
    super()
    this.pcm = new Int16Array(sampleRate / 10)
    this.offset = 0
    this.done = false
    this.port.onmessage = () => {
      this.done = true
      if (this.offset) this.flush()
      this.port.postMessage(null)
    }
  }
  flush() {
    const frame = this.pcm.slice(0, this.offset)
    this.port.postMessage(frame.buffer, [frame.buffer])
    this.offset = 0
  }
  process(inputs) {
    if (this.done) return false
    const samples = inputs[0]?.[0]
    if (samples) {
      for (const sample of samples) {
        this.pcm[this.offset++] = Math.max(-32768, Math.min(32767, Math.round(sample * 32768)))
        if (this.offset === this.pcm.length) this.flush()
      }
    }
    return true
  }
}
registerProcessor('chamber-mic', DictationInput)
