export function lzwCompress(text) {
  if (!text) return { compressed: [], compressedBits: 0 };
  let dictionary = {};
  for (let i = 0; i < 256; i++) {
    dictionary[String.fromCharCode(i)] = i;
  }
  
  let currentWord = "";
  let result = [];
  let dictSize = 256;

  for (let char of text) {
    let newWord = currentWord + char;
    if (dictionary.hasOwnProperty(newWord)) {
      currentWord = newWord;
    } else {
      result.push(dictionary[currentWord]);
      dictionary[newWord] = dictSize++;
      currentWord = String(char);
    }
  }
  
  if (currentWord !== "") {
    result.push(dictionary[currentWord]);
  }
  
  // Each entry in LZW usually takes roughly 12 bits for small texts (up to 4096 entries).
  return {
    compressed: result,
    compressedBits: result.length * 12
  };
}
