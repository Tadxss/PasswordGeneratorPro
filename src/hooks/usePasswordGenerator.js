import { useCallback, useMemo, useState } from 'react';
import {
  buildCharset,
  calculateEntropyBits,
  calculateStrength,
  generateOne,
} from '../lib/passwordGenerator';

export function usePasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [bulkPasswords, setBulkPasswords] = useState([]);
  const [bulkCopied, setBulkCopied] = useState(null);

  const handleGenerate = useCallback(() => {
    const hasCharType =
      options.uppercase || options.lowercase || options.numbers || options.symbols;
    if (!hasCharType) return;

    if (quantity === 1) {
      const pwd = generateOne(length, options);
      setPassword(pwd);
      setCopied(false);
      setBulkPasswords([]);
      setHistory((prev) => {
        const entry = { password: pwd, timestamp: new Date().toLocaleTimeString(), length };
        return [entry, ...prev].slice(0, 50);
      });
    } else {
      const passwords = Array.from({ length: quantity }, () => generateOne(length, options));
      setBulkPasswords(passwords);
      setPassword('');
      const ts = new Date().toLocaleTimeString();
      setHistory((prev) => {
        const entries = passwords.map((pwd) => ({ password: pwd, timestamp: ts, length }));
        return [...entries, ...prev].slice(0, 50);
      });
    }
  }, [length, options, quantity]);

  const handleCopy = useCallback(async (text) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleBulkCopy = useCallback(async (text, index) => {
    await navigator.clipboard.writeText(text);
    setBulkCopied(index);
    setTimeout(() => setBulkCopied(null), 2000);
  }, []);

  const handleBulkDownload = useCallback(() => {
    const content = bulkPasswords.join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `passwords-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [bulkPasswords]);

  const toggleOption = useCallback((key) => {
    setOptions((prev) => {
      const active = Object.entries(prev).filter(
        ([k, v]) => ['uppercase', 'lowercase', 'numbers', 'symbols'].includes(k) && v
      );
      if (active.length === 1 && active[0][0] === key) return prev;
      return { ...prev, [key]: !prev[key] };
    });
  }, []);

  const toggleExcludeAmbiguous = useCallback(() => {
    setOptions((prev) => ({ ...prev, excludeAmbiguous: !prev.excludeAmbiguous }));
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const useHistoryEntry = useCallback((entry) => {
    setPassword(entry.password);
    setBulkPasswords([]);
    setShowHistory(false);
  }, []);

  const strength = useMemo(() => calculateStrength(password), [password]);

  const { entropyBits, charsetSize } = useMemo(() => {
    const charset = buildCharset(options);
    return {
      entropyBits: calculateEntropyBits(charset.length, length),
      charsetSize: charset.length,
    };
  }, [options, length]);

  return {
    password,
    length,
    setLength,
    options,
    toggleOption,
    toggleExcludeAmbiguous,
    copied,
    showPassword,
    setShowPassword,
    history,
    showHistory,
    setShowHistory,
    clearHistory,
    useHistoryEntry,
    quantity,
    setQuantity,
    bulkPasswords,
    bulkCopied,
    handleGenerate,
    handleCopy,
    handleBulkCopy,
    handleBulkDownload,
    strength,
    entropyBits,
    charsetSize,
  };
}
