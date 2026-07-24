import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Volume2, Sparkles, X, Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const VoiceSearchModal = ({ isOpen, onClose }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lang, setLang] = useState('ar-EG');
  const [speechSupported, setSpeechSupported] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('عذراً، متصفحك لا يدعم التعرف الصوتي المباشر');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang;
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };

      recognition.onresult = (event) => {
        const current = event.resultIndex;
        const text = event.results[current][0].transcript;
        setTranscript(text);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error('لم نتمكن من التقدير الصوتي بشكل واضح، حاول مرة أخرى');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  const handleSearchSubmit = () => {
    if (!transcript.trim()) {
      toast.error('يرجى التحدث أولاً للبحث');
      return;
    }
    onClose();
    navigate(`/search?q=${encodeURIComponent(transcript)}`);
    toast.success(`جاري البحث عن: "${transcript}" 🔎`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-6">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/50 border border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> البحث والطلب الصوتي الذكي
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">تحدث بما تحتاج إليه</h2>
          <p className="text-xs text-slate-500">انقر على الميكروفون واطلب دوائك باللغة العربية أو الإنجليزية</p>
        </div>

        {/* Language Selector */}
        <div className="flex justify-center gap-2">
          <button
            onClick={() => setLang('ar-EG')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              lang === 'ar-EG'
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            🇪🇬 العربية (مصر)
          </button>
          <button
            onClick={() => setLang('en-US')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              lang === 'en-US'
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            🇬🇧 English
          </button>
        </div>

        {/* Mic Pulse Button */}
        <div className="flex flex-col items-center justify-center py-6">
          <button
            onClick={startListening}
            className={`relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 ${
              isListening
                ? 'bg-red-500 shadow-2xl shadow-red-500/50 scale-110'
                : 'bg-gradient-to-tr from-primary-600 to-accent-500 hover:scale-105 shadow-xl shadow-primary-500/30'
            }`}
          >
            {isListening ? (
              <>
                <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75"></span>
                <Mic className="w-12 h-12 text-white relative z-10 animate-bounce" />
              </>
            ) : (
              <Mic className="w-12 h-12 text-white" />
            )}
          </button>
          <p className="mt-4 text-xs font-extrabold text-slate-600 dark:text-slate-300">
            {isListening ? '🎤 استمع إليك الآن... تحدث كالمعتاد' : 'انقر على الميكروفون لبدء التسجيل'}
          </p>
        </div>

        {/* Transcript Box */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 min-h-[90px] flex items-center justify-center text-center">
          {transcript ? (
            <p className="font-extrabold text-slate-900 dark:text-white text-base leading-relaxed">
              "{transcript}"
            </p>
          ) : (
            <p className="text-xs text-slate-400 italic">
              مثال: "أريد بانادول إكسترا وصيدلية قريبة بتوصل للمعادي"
            </p>
          )}
        </div>

        {/* Preset Sample Prompts */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-slate-400 block text-right">جرب جمل سريعة:</span>
          <div className="flex flex-wrap gap-2">
            {[
              'أين أجد مسكن بانادول؟',
              'صيدلية 24 ساعة في الزمالك',
              'بديل أوميبرازول للمعدة',
            ].map((sample, i) => (
              <button
                key={i}
                onClick={() => {
                  setTranscript(sample);
                  toast.success(`تم اختيار: "${sample}"`);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 hover:bg-primary-50 hover:text-primary-600 text-slate-600 dark:text-slate-300 text-xs transition"
              >
                💬 {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSearchSubmit}
          disabled={!transcript}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" /> تنفيذ البحث عن الدواء
        </button>

      </div>
    </div>
  );
};

export default VoiceSearchModal;
