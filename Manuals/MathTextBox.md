# Creating a Custom MathTextBox

This is a manual for creating your own custom mathtext box or a random textbox feature with user input, general output and color components and basic design

## 1. The Core Architecture

Our component extends `GameObject`. This ensures it hooks into the game’s primary methods:

Particularly *update* and *draw*.

### How to configure...

The constructor doesn't just set values; it defines the "contract" between the game and the UI.

Questions/Answers: The data to display.
Callbacks (onComplete, onFail): They tell the parent object (like the Rod) what happened without the TextBox needing to know how the rest of the game works.

## 2. User Input part

To make a UI interactive, you must listen to the browser’s input events.

### Event Binding... (GeekforGeeks implementation)

```javascript
this.handleKeyPress = this.handleKeyPress.bind(this);
document.addEventListener("keydown", this.handleKeyPress);
```
 Without binding, `this.userInput` would return `undefined` inside the function.

### Validation of inlout

When creating your own, follow this pattern:

(Enter): Check the answer. Clean up first, then trigger the callback.
 (Backspace):Allow the user to fix mistakes using `.slice(0, -1)`.
 Use `!isNaN(e.key)` to ensure the user only types numbers. For a name entry, you'd check for letters instead.

## 3. Scalable Difficulty (The "Attempts" System)

To prevent the game from being impossible, we track internal state: `this.attempts`.

Decrementation: Only subtract an attempt when Enter is pressed and the answer is wrong.
Fail-Safe: Once `attempts <= 0`, call `onFail()`. This lets the game resume without rewarding the player.

## 5. Proper Cleanup (The "Memory Leak" Guard)

This is the most important part of custom UI.

Because we added a listener to the `document`, it stays active forever—even if the object is destroyed.

```javascript
cleanup() {
    document.removeEventListener("keydown", this.handleKeyPress);
    this.destroy();
}
```

Always remove event listeners in a cleanup or destroy method to prevent "ghost typing" where a previous puzzle still reacts to input.

* And that's it, you're all done...
