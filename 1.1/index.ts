async function getInput() {
  const inputFile = Bun.file("input.txt");
  const inputText = (await inputFile.text()).split("\n");
  const inputMap = new Map<number, number>();

  for (const id of inputText) {
    const n = Number(id);
    if (inputMap.get(n)) {
      inputMap.set(n, inputMap!.get(n) + 1);
    } else {
      inputMap.set(n, 1);
    }
  }

  return inputMap;
}

function multiplyMostAppearences(map: typeof getInput) {
  return 4;
}

const input = await getInput();
console.log(input);
