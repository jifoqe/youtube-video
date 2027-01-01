import sherpa_onnx as s,numpy as np,soundfile as sf,glob
Z='models/x/sherpa-onnx-zipvoice-distill-int8-zh-en-emilia/';A=glob.glob('models/x/sherpa-onnx-sense*')[0]+'/'
def asr(n=1):return s.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='zh',use_itn=False,num_threads=n)
def hear(r,a,sr):
    st=r.create_stream();st.accept_waveform(sr,a);r.decode_stream(st);return st.result.text
def tts(n=1):
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(zipvoice=s.OfflineTtsZipvoiceModelConfig(tokens=Z+'tokens.txt',encoder=Z+'encoder.int8.onnx',decoder=Z+'decoder.int8.onnx',vocoder='models/vocos_24khz.onnx',data_dir=Z+'espeak-ng-data',lexicon=Z+'lexicon.txt'),num_threads=n)))
def spk():return s.SpeakerEmbeddingExtractor(s.SpeakerEmbeddingExtractorConfig(model='models/3dspeaker_speech_eres2net_base_sv_zh-cn_3dspeaker_16k.onnx',num_threads=1))
def emb(e,a,sr):
    st=e.create_stream();st.accept_waveform(sr,a);st.input_finished();v=np.array(e.compute(st));return v/np.linalg.norm(v)
