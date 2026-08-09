// Log-scale helpers: maps 0-100 slider ↔ 4-128 length (powers of 2 evenly spaced)
export const sliderToLength = (s) => Math.round(4 * Math.pow(32, s / 100));
export const lengthToSlider = (l) => Math.round((100 * Math.log(l / 4)) / Math.log(32));

export const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  uppercaseClean: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  lowercaseClean: 'abcdefghjkmnpqrstuvwxyz',
  numbers: '0123456789',
  numbersClean: '23456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

export function buildCharset(opts) {
  let charset = '';
  if (opts.uppercase)
    charset += opts.excludeAmbiguous ? CHAR_SETS.uppercaseClean : CHAR_SETS.uppercase;
  if (opts.lowercase)
    charset += opts.excludeAmbiguous ? CHAR_SETS.lowercaseClean : CHAR_SETS.lowercase;
  if (opts.numbers) charset += opts.excludeAmbiguous ? CHAR_SETS.numbersClean : CHAR_SETS.numbers;
  if (opts.symbols) charset += CHAR_SETS.symbols;
  return charset;
}

/** Generate one cryptographically-random password from the given length/options. */
export function generateOne(len, opts) {
  const charset = buildCharset(opts);
  if (!charset) return '';

  const array = new Uint32Array(len);
  crypto.getRandomValues(array);

  const required = [];
  if (opts.uppercase) {
    const src = opts.excludeAmbiguous ? CHAR_SETS.uppercaseClean : CHAR_SETS.uppercase;
    const idx = crypto.getRandomValues(new Uint32Array(1))[0] % src.length;
    required.push(src[idx]);
  }
  if (opts.lowercase) {
    const src = opts.excludeAmbiguous ? CHAR_SETS.lowercaseClean : CHAR_SETS.lowercase;
    const idx = crypto.getRandomValues(new Uint32Array(1))[0] % src.length;
    required.push(src[idx]);
  }
  if (opts.numbers) {
    const src = opts.excludeAmbiguous ? CHAR_SETS.numbersClean : CHAR_SETS.numbers;
    const idx = crypto.getRandomValues(new Uint32Array(1))[0] % src.length;
    required.push(src[idx]);
  }
  if (opts.symbols) {
    const idx = crypto.getRandomValues(new Uint32Array(1))[0] % CHAR_SETS.symbols.length;
    required.push(CHAR_SETS.symbols[idx]);
  }

  const remaining = Array.from(array).map((n) => charset[n % charset.length]);
  const combined = [...required, ...remaining].slice(0, len);

  const shuffleArray = new Uint32Array(combined.length);
  crypto.getRandomValues(shuffleArray);
  for (let i = combined.length - 1; i > 0; i--) {
    const j = shuffleArray[i] % (i + 1);
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }

  return combined.join('');
}

/** Score a password 0-8 and map it to a strength level. */
export function calculateStrength(password) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (password.length >= 20) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 3) return { score, level: 'weak' };
  if (score <= 5) return { score, level: 'fair' };
  if (score <= 7) return { score, level: 'strong' };
  return { score, level: 'very-strong' };
}

/** Shannon entropy in bits for a password of the given length drawn from a charset of the given size. */
export function calculateEntropyBits(charsetSize, length) {
  if (!charsetSize || !length) return 0;
  return Math.floor(length * Math.log2(charsetSize));
}
