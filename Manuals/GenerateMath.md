# Weighted Difficulty Algorithm

This is a simple guide to how the `generateMathProblem` function works and how difficulty scales over time using a weighted random system.

## 1. How the system works

Instead of every math problem having the same chance of showing up, we use a weighted system.

Think of it like tickets:
- Each problem type gets a number of tickets
- More tickets = higher chance of being picked

## 2. The Weight System

The main logic comes from this array:

```javascript
const weights = [
  Math.max(5, 40 - rodsCollectedCount * 5), // Addition
  Math.max(5, 30 - rodsCollectedCount * 3), // Subtraction
  20 + rodsCollectedCount * 2,              // Multiplication
  10 + rodsCollectedCount * 4,              // Division
  5 + rodsCollectedCount * 6                // Expressions
];
```

### What’s happening here:

- Addition & Subtraction
  - These get less common over time
  - But never disappear because of `Math.max(5, ...)`

- Multiplication, Division, Expressions
  - These get more common as the player progresses
  - Expressions grow the fastest, so they dominate later

## 3. Picking a problem type

First, all weights are added together to make a total pool.

Example:
- If weights = [40, 30, ...]
- Total = 70+

Then:
- A random number is picked from 0 → totalWeight
- The code loops through weights until it finds where that number lands

```javascript
for (let i = 0; i < weights.length; i++) {
  if (randomRoll <= weights[i]) {
    type = i + 1;
    break;
  }
  randomRoll -= weights[i];
}
```

Basically:
- You’re walking through probability buckets until one matches

## 4. Generating the math problems

The problems aren’t hardcoded — they’re generated each time.

### Addition / Subtraction

Use big ranges like:

```javascript
rand(50, 500)
```

Keeps it from being too easy

### Division (important trick)

To avoid messy decimals:

```javascript
const b = rand(2, 12);      // divisor
const result = rand(5, 30); // answer
const a = b * result;       // clean dividend
```

So instead of picking a ÷ b randomly (which can give decimals), we:
- pick the answer first
- build the question backwards

## 5. How to design your own system

If you want to tweak difficulty:

- Make something rarer → subtract progress from a base number
- Make something more common → add progress to a base number
- Keep values stable → use Math.max / Math.min
- Avoid ugly math → calculate the answer first, then build the problem

## 6. How this fits into the game

Right now you have:

- Rod.js → handles collisions + tracks progress  
- MathTextBox.js → handles UI + input + attempts  
- Weight system → controls difficulty scaling  

## 7. What’s missing

The main thing missing is saving progress.

Right now:
- rodsCollectedCount resets every time the game reloads

To fix that:

- Save it using localStorage
- Load it when the game starts
- (Optional) sync with a backend later

*And that’s pretty much it — your game now has a dynamic difficulty system that actually scales with the player.*

