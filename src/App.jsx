import { Sparkles, Copy, Check, Wand2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { formatLinkedInPost } from './services/aiFormatting';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isFormatting, setIsFormatting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const API_KEY = "AIzaSyCRWQaukL-aOCe2_CK0AiW2bUTU4tXK4i4";

  const handleFormat = async () => {
    if (!inputText.trim()) return;

    setIsFormatting(true);
    setErrorMsg('');
    try {
      const formatted = await formatLinkedInPost(inputText, API_KEY);
      setOutputText(formatted);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsFormatting(false);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="app-container animate-slide-up">
      <header className="header">
        <h1 className="logo-title">
          <Sparkles style={{ color: 'hsl(var(--primary))' }} size={32} /> 
          <span className="text-gradient">Bella LinkedIn</span>
        </h1>
      </header>
      
      <main className="main-content">
        <section className="glass-panel editor-section">
          <div className="section-header">
            <h2 className="section-title">Raw Content</h2>
          </div>
          <textarea 
            className="text-area" 
            placeholder="Paste your plain LinkedIn post here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>
          
          {errorMsg && (
            <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <AlertCircle size={16} />
              {errorMsg}
            </div>
          )}
          
          <button 
            className="btn-primary" 
            style={{ width: '100%', marginTop: 'auto' }}
            onClick={handleFormat}
            disabled={isFormatting || !inputText.trim()}
          >
            <Wand2 size={18} className={isFormatting ? 'animate-pulse' : ''} />
            {isFormatting ? 'Beautifying...' : 'Magic Format'}
          </button>
        </section>
        
        <section className="glass-panel editor-section">
          <div className="section-header">
            <h2 className="section-title text-gradient">Beautified Post</h2>
            <button 
              className="btn-secondary" 
              style={{ padding: '0.5rem 1rem' }}
              onClick={handleCopy}
              disabled={!outputText}
            >
              {isCopied ? <Check size={16} color="hsl(var(--secondary))" /> : <Copy size={16} />} 
              {isCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="output-area">
            {outputText ? (
              <div>{outputText}</div>
            ) : (
              <p className="placeholder-text">Your amazingly formatted post will appear here...</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
