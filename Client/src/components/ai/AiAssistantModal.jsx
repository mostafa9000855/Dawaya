import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, ShieldAlert, Pill, RefreshCw, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export const AiAssistantModal = ({ isOpen, onClose }) => {
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'مرحباً بك! أنا مساعد دوائي الطبي الذكي 🤖. كيف يمكنني مساعدتك اليوم بخصوص الأدوية، التداخلات الدوائية، أو الجرعات؟',
      time: 'الآن'
    }
  ]);

  if (!isOpen) return null;

  const handleSend = async (queryText) => {
    const query = queryText || inputQuery;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query, time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    setTimeout(() => {
      let responseText = `بناءً على القاعدة الطبية المعتمدة بخصوص "${query}": يُفضل تناول الدواء بعد الوجبات مع كوب كامل من الماء. لا تتجاوز الجرعة المحددة من الطبيب المعالج.`;
      
      if (query.includes('بانادول') || query.includes('Panadol')) {
        responseText = 'بانادول إكسترا يحتوي على باراسيتامول 500 ملجم وكافيين 65 ملجم. يُستخدم لتسكين الآلام والصداع. الجرعة القصوى 8 أقراص يومياً. يحظر تناوله مع أدوية باراسيتامول أخرى لمنع تضرر الكبد.';
      } else if (query.includes('أوجمنتين') || query.includes('Augmentin')) {
        responseText = 'أوجمنتين مضاد حيوي واسع المجال لعلاج الالتهابات البكتيرية. يجب إكمال كامل الدورة العلاجية المقررة حتى عند تحسن الأعراض. يؤخذ في بداية الوجبة لتقليل اضطرابات المعدة.';
      } else if (query.includes('بديل') || query.includes('نقص')) {
        responseText = 'يمكنك استخدام خيار "بدائل الدواء الذكية" في المنصة لعرض الأدوية المحتوية على نفس المادة الفعالة بنفس التركيز وتصفح الصيدليات التي يتوفر لديهم الدواء حالياً.';
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: responseText,
          time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setLoading(false);
    }, 1200);
  };

  const samplePrompts = [
    'ما هي الجرعة المناسبة لبانادول إكسترا؟',
    'هل أوجمنتين يتطلب روشتة طبية؟',
    'ما هو بديل دواء كليكسان 40 ملجم؟',
    'كيف أتأكد من صلاحية وتخزين الإنسولين؟'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl h-[650px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <Bot className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="font-extrabold text-base flex items-center gap-2">
                مساعد دوائي الطبي الذكي <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
              </div>
              <div className="text-xs text-primary-100 font-medium">مدعوم بقواعد البيانات الدوائية المعتمدة</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Disclaimer Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 px-4 py-2 border-b border-amber-200 dark:border-amber-900/50 text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
          <span>تنبيه: الإجابات للاسترشاد فقط ولا تغني عن الاستشارة الطبية المباشرة من الطبيب أو الصيدلي.</span>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-950/50">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-accent-500 text-white' : 'bg-primary-500 text-white'}`}>
                {msg.sender === 'user' ? 'أنت' : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-primary-500 text-white rounded-tr-none shadow-md shadow-primary-500/20'
                  : 'bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm'
              }`}>
                <div>{msg.text}</div>
                <div className={`text-[10px] mt-1.5 font-mono ${msg.sender === 'user' ? 'text-primary-100 text-left' : 'text-slate-400 text-right'}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-primary-500" />
              <span>يقوم الذكاء الاصطناعي بتحليل سؤالك ومراجعة النشرة الطبية...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestions */}
        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <div className="text-[11px] text-slate-400 font-semibold mb-2">أسئلة شائعة للاستفسار السريع:</div>
          <div className="flex flex-wrap gap-1.5">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-primary-50 dark:bg-slate-800 dark:hover:bg-primary-950 text-slate-700 dark:text-slate-300 hover:text-primary-600 transition border border-slate-200 dark:border-slate-700"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اكتب سؤالك عن الدواء أو الجرعة هنا..."
            className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading}
            className="p-3 rounded-2xl bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white shadow-md shadow-primary-500/30 transition shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default AiAssistantModal;
