import { useState, useEffect } from "react";
import sanscript from "@indic-transliteration/sanscript";
import "./App.css";

// SVG Icon Components
const LanguageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
);

// New Check Icon for confirmation
const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
);


function App() {
  const [input, setInput] = useState("Hello");
  const [output, setOutput] = useState("");
  const [fromScript, setFromScript] = useState("iast");
  const [toScript, setToScript] = useState("devanagari");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    try {
      const result = sanscript.t(input, fromScript, toScript);
      setOutput(result);
    } catch (e) {
      console.error(e);
      setOutput("Error in transliteration");
    }
  }, [input, fromScript, toScript]);

  const handleSwap = () => {
    setFromScript(toScript);
    setToScript(fromScript);
  };

  const handleCopy = () => {
    if (output && !isCopied) {
      navigator.clipboard.writeText(output).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }
  };

  const scriptOptions = [
    { value: "iast", label: "IAST (Roman)" }, { value: "devanagari", label: "Devanagari" },
    { value: "bengali", label: "Bengali" }, { value: "gujarati", label: "Gujarati" },
    { value: "gurmukhi", label: "Gurmukhi" }, { value: "kannada", label: "Kannada" },
    { value: "malayalam", label: "Malayalam" }, { value: "oriya", label: "Oriya" },
    { value: "tamil", label: "Tamil" }, { value: "telugu", label: "Telugu" },
    { value: "itrans", label: "ITRANS" },
  ];

  return (
    <div className="container">
      <header>
        <h1>SignEase - Read Any Sign, Anywhere</h1>
        <p>Convert text between different Indian scripts in real-time.</p>
      </header>

      <main className="main-content">
        <div className="transliterate-container">
          {/* Input Section */}
          <div className="io-box">
            <div className="io-header">
              <LanguageIcon />
              <select value={fromScript} onChange={(e) => setFromScript(e.target.value)}>
                {scriptOptions.map((opt) => (
                  <option key={`from-${opt.value}`} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <textarea
              className="text-area"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or paste text..."
            />
          </div>

          {/* Swap Button */}
          <button className="swap-button" onClick={handleSwap} title="Swap scripts">
            &#8644;
          </button>

          {/* Output Section */}
          <div className="io-box">
            <div className="io-header">
              <LanguageIcon />
              <select value={toScript} onChange={(e) => setToScript(e.target.value)}>
                {scriptOptions.map((opt) => (
                  <option key={`to-${opt.value}`} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <button className={`copy-button ${isCopied ? 'copied' : ''}`} onClick={handleCopy}>

                {/* ...and replace its content with these two spans */}
                <span className="copy-content default">
                  <CopyIcon /> Copy
                </span>
                <span className="copy-content success">
                  <CheckIcon /> Copied
                </span>

              </button>
            </div>
            <div className="text-area output-area">{output}</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;