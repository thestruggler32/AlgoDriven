export function rleCompress(text) {
  if (!text) return "";
  let compressed = "";
  let count = 1;

  for (let i = 1; i <= text.length; i++) {
    if (text[i] === text[i - 1]) {
      count++;
    } else {
      compressed += count + text[i - 1];
      count = 1;
    }
  }
  return compressed;
}
