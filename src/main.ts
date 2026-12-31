import "./style.css";

const selector = document.querySelector<HTMLSelectElement>("#selector")!;
const prompt = document.querySelector<HTMLElement>("#prompt")!;
const input = document.querySelector<HTMLElement>("#input")!;

const TOP_ROW = [
  "Q",
  "W",
  "E",
  "R",
  "T",
  "Y",
  "U",
  "I",
  "O",
  "P",
  "q",
  "w",
  "e",
  "r",
  "t",
  "y",
  "u",
  "i",
  "o",
  "p",
];
const MIDDLE_ROW = [
  "A",
  "S",
  "D",
  "F",
  "G",
  "H",
  "J",
  "K",
  "L",
  "a",
  "s",
  "d",
  "f",
  "g",
  "h",
  "j",
  "k",
  "l",
];
const BOTTOM_ROW = [
  "Z",
  "X",
  "C",
  "V",
  "B",
  "N",
  "M",
  "z",
  "x",
  "c",
  "v",
  "b",
  "n",
  "m",
];

const RIGHT_PINKY = [
  "-",
  "_",
  "=",
  "+",
  "[",
  "{",
  "]",
  "}",
  "\\",
  "|",
  ";",
  ":",
  '"',
  "'",
  ",",
  "<",
  ".",
  ">",
  "/",
  "?",
];
const NUMBER_ROW = [
  "`",
  "~",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
];

const CURSOR_KEYS = [
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown",
];

const CHALLENGES = {
  top: TOP_ROW,
  middle: MIDDLE_ROW,
  bottom: BOTTOM_ROW,
  number: NUMBER_ROW,
  pinky: RIGHT_PINKY,
  cursor: CURSOR_KEYS,
};

async function doChallenge(char: string): Promise<boolean> {
  prompt.innerText = char;
  input.innerText = " ";
  input.className = "";

  let failed = false;

  return new Promise<boolean>((resolve, _reject) => {
    const handler = (e: KeyboardEvent) => {
      if (["Shift", "Control", "Alt", "Meta"].includes(e.key)) {
        return;
      }

      e.preventDefault();

      input.innerText = e.key;

      if (e.key == char) {
        input.className = "correct";
        document.removeEventListener("keydown", handler);

        setTimeout(() => resolve(!failed), 500);
      } else {
        failed = true;
        input.className = "incorrect";

        setTimeout(() => {
          input.innerText = " ";
          input.className = "";
        }, 500);
      }
    };

    document.addEventListener("keydown", handler);
  });
}

async function main() {
  while (true) {
    const challenge = CHALLENGES[selector.value as keyof typeof CHALLENGES];

    const key = challenge[Math.floor(Math.random() * challenge.length)];

    let success = false;

    while (!success) {
      success = await doChallenge(key);
    }
  }
}

main();
