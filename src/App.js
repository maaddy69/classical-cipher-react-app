import React, { useState } from "react";
import {
  caesarEncrypt, caesarDecrypt,
  vigenereEncrypt, vigenereDecrypt,
  playfairEncrypt, playfairDecrypt,
  hillEncrypt,
  keywordEncrypt, keywordDecrypt
} from "./ciphers";

export default function App() {
  const [text, setText] = useState("");
  const [key, setKey] = useState("");
  const [method, setMethod] = useState("caesar");
  const [mode, setMode] = useState("encrypt");
  const [result, setResult] = useState("");

  const process = () => {
    switch (method) {
      case "caesar":
        setResult(mode === "encrypt"
          ? caesarEncrypt(text, Number(key))
          : caesarDecrypt(text, Number(key)));
        break;
      case "vigenere":
        setResult(mode === "encrypt"
          ? vigenereEncrypt(text, key)
          : vigenereDecrypt(text, key));
        break;
      case "playfair":
        setResult(mode === "encrypt"
          ? playfairEncrypt(text, key)
          : playfairDecrypt(text, key));
        break;
      case "hill":
        setResult(hillEncrypt(text, key));
        break;
      case "keyword":
        setResult(mode === "encrypt"
          ? keywordEncrypt(text, key)
          : keywordDecrypt(text, key));
        break;
      default:
        setResult("");
    }
  };

  return (
    <div className="container">
      <h1>Classical Cipher Tool</h1>
      <select onChange={e => setMethod(e.target.value)}>
        <option value="caesar">Caesar</option>
        <option value="vigenere">Vigenère</option>
        <option value="playfair">Playfair</option>
        <option value="hill">Hill</option>
        <option value="keyword">Keyword</option>
      </select>

      <select onChange={e => setMode(e.target.value)}>
        <option value="encrypt">Encrypt</option>
        <option value="decrypt">Decrypt</option>
      </select>

      <textarea placeholder="Enter Text" value={text} onChange={e => setText(e.target.value)} />
      <input placeholder="Enter Key" value={key} onChange={e => setKey(e.target.value)} />
      <button onClick={process}>Run</button>

      <h3>Output</h3>
      <div className="output">{result}</div>
    </div>
  );
}