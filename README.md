# ValidParen Simulator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

An interactive Data Structures & Algorithms (DSA) web visualizer that demonstrates how a **Stack** validates balanced parentheses, brackets, and braces (`()`, `[]`, `{}`) step by step.

🔗 **Live Demo:** [Launch ValidParen Simulator](https://<your-username>.github.io/valid-paren-simulator/)

<!-- Replace with your own screenshot or GIF after hosting -->
<!-- [assets/preview.png] -->

---

## Overview

**ValidParen Simulator** brings the classic *Valid Parentheses* stack problem to life. Instead of returning a simple `true` or `false`, it animates every `push` and `pop` operation on a visual Last-In, First-Out (LIFO) stack while highlighting each character as it is scanned.

---

## How the Algorithm Works

An expression is **balanced** if and only if it satisfies **three core criteria** during a single left-to-right pass using a Stack:

1. **No Premature Closing Brackets:** When a closing bracket (`)`, `]`, `}`) is encountered, the stack must **not** be empty (otherwise, there is no preceding opening bracket).
2. **Matching Bracket Types:** Every closing bracket must match the exact type of the opening bracket currently at the top of the stack (`(` with `)`, `[` with `]`, `{` with `}`).
3. **Empty Stack at Completion:** Once all characters have been processed, the stack must be completely empty (otherwise, unclosed opening brackets remain).

### Complexity Analysis

| Metric | Complexity | Explanation |
| :--- | :--- | :--- |
| **Time Complexity** | `O(n)` | Each character in an expression of length `n` is pushed and popped at most once. |
| **Space Complexity** | `O(n)` | In the worst case (e.g., `"(((("`), all `n` opening brackets are stored in the stack. |

---

## Features

- **Step-by-Step Execution:** Inspect each character one step at a time using **Next Step**.
- **Auto Play Mode:** Run the full simulation automatically with play/pause control.
- **One-Click Presets:** Instantly test valid and invalid cases such as `({[]})`, `{[()()]}`, `([)]`, and `((()`.
- **Animated LIFO Stack:** Color-coded blocks animate smoothly on `push` and `pop` operations.
- **Clear Error Diagnostics:** Identifies the exact reason an expression fails (empty stack, bracket mismatch, or leftover items).

---

## Tech Stack

| Technology | Role |
| :--- | :--- |
|![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) | Semantic page structure and `<canvas>` element |
|![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | Flexbox layout, keyframe animations, and dark terminal UI |
|![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) | Stack validation logic, DOM updates, and canvas particle physics |

---

## Project Structure

```text
valid-paren-simulator/
├── index.html   # Application layout, presets, and simulation controls
├── style.css    # Dark theme styling, stack items, and push/pop animations
├── script.js    # Stack algorithm, auto-play logic, and canvas background
└── README.md    # Project documentation
```

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/valid-paren-simulator.git
   ```
2. Open the project directory:
   ```bash
   cd valid-paren-simulator
   ```
3. Open `index.html` in your browser (or launch with the VS Code **Live Server** extension).
