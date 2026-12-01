const inputMap = new Map<number, number>();

async function getInput() {
  const inputFile = Bun.file("input.txt");
  const inputText = (await inputFile.text()).split("\n");

  for (const id of inputText) {
    const n = Number(id);
    if (n>0) {
      if (inputMap.get(n)) {
        inputMap.set(n, inputMap!.get(n) + 1);
      } else {
        inputMap.set(n, 1);
      }
    }
  }

  return inputMap;
}

function multiplyMostAppearences(map: typeof inputMap) {
  let f = -1;
  let s = -1; 
  let t = -1;
  const sorted = new Map([...map].sort(([,a], [,b]) => a-b));
  for (let [key, value] of sorted.entries()) {
    if (f === -1) {
      f = key;
    } else if (s === -1) {
      s = key;
    } else if (t === -1) {
      t = key;
    } else {
      break;
    }
  }

  return f * s * t;
}

const input = await getInput();
console.log(multiplyMostAppearences(input));
