# Chamber voice assets

The game includes an adapted [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) speech model by hexgrad. The original ONNX export and tokenizer are from [onnx-community/Kokoro-82M-v1.0-ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/tree/1939ad2a8e416c0acfeecc08a694d14ef25f2231). The seven voice profiles in `cast/` are from [kokoro-js 1.2.1](https://www.npmjs.com/package/kokoro-js/v/1.2.1) by hexgrad with contributions from Xenova. See the included [Apache License 2.0](LICENSE).

The Chamber adaptation modifies the quantized model graph to control pitch, timing and pauses for individual sounds and to optimize convolution on CPU. The tokenizer and voice profiles are unchanged. The optional `prepare.py` script documents the changes and rebuilds `chamber.onnx` from the pinned export’s `onnx/model_quantized.onnx`. Normal play uses the included model and requires no Python.

Server dependencies include [ONNX Runtime for Node.js](https://www.npmjs.com/package/onnxruntime-node/v/1.21.0) and [phonemizer](https://www.npmjs.com/package/phonemizer/v/1.2.1) with eSpeak NG. See the installed packages for their notices.

## Optional Apple Silicon acceleration

On arm64 Macs the server tries the included native CPU filter in `mac/mix.node`. It uses Apple Accelerate for selected one-dimensional convolutions. The small `mac/accelerate.gz` file supplies modified graph metadata for the same model weights. The portable ONNX graph runs on other hosts or if the optional module fails to load. Set `CHAMBER_PORTABLE_VOICE=1` before starting the server to force the portable graph.

To rebuild the native module, install the project dependencies and run `sh voices/mac/build.sh` on an Apple Silicon Mac with Node headers and the Xcode command line tools. The script retrieves the ONNX Runtime 1.21.0 C header. To recreate the graph map, run `python3 voices/mac/optimize.py` from the project root with NumPy and ONNX 1.16.2 installed.
