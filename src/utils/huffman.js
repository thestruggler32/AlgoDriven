export function buildHuffmanTree(text) {
  if (!text) return { tree: null, codes: {}, steps: [], frequencies: {} };

  const frequencies = {};
  for (let char of text) {
    frequencies[char] = (frequencies[char] || 0) + 1;
  }

  let nodes = Object.entries(frequencies).map(([char, freq]) => ({
    char,
    freq,
    left: null,
    right: null,
    id: `leaf_${char.charCodeAt(0)}_${Math.random().toString(36).substr(2, 5)}`
  }));

  nodes.sort((a, b) => a.freq - b.freq);

  const steps = [];
  steps.push(JSON.parse(JSON.stringify(nodes)));

  let idCounter = 0;
  
  while (nodes.length > 1) {
    const left = nodes.shift();
    const right = nodes.shift();

    const parent = {
      char: left.char + right.char,
      freq: left.freq + right.freq,
      left,
      right,
      id: `internal_${idCounter++}`
    };

    nodes.push(parent);
    nodes.sort((a, b) => a.freq - b.freq);
    
    steps.push(JSON.parse(JSON.stringify(nodes)));
  }

  const root = nodes[0];
  const codes = {};

  function generateCodes(node, code) {
    if (!node) return;
    if (!node.left && !node.right) {
      codes[node.char] = code;
    }
    generateCodes(node.left, code + "0");
    generateCodes(node.right, code + "1");
  }

  if (root) {
      if (!root.left && !root.right) {
         codes[root.char] = "0";
      } else {
         generateCodes(root, "");
      }
  }

  return { tree: root, codes, steps, frequencies };
}

export function huffmanCompress(text, codes) {
  if (!text) return "";
  let compressed = "";
  for (let char of text) {
    compressed += codes[char] || "";
  }
  return compressed;
}
