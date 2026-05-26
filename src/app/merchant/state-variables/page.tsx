export default function StateVariables() {
  return (
    <>
      <h1>State Variables</h1>

      <p>
        State variables let you store and track data across your app. They work like
        global variables — set them from any action and read them anywhere via
        <code>{'{state.varName}'}</code> text interpolation.
      </p>

      <h2>Adding a State Variable</h2>
      <ol>
        <li>Open the <strong>Settings tab</strong> (gear icon) in the left sidebar.</li>
        <li>Find the <strong>State Variables</strong> section.</li>
        <li>Configure the new variable:
          <ul>
            <li><strong>Name</strong> — A unique identifier (e.g., <code>taskTitle</code>, <code>count</code>, <code>isLoggedIn</code>)</li>
            <li><strong>Type</strong> — <code>string</code>, <code>number</code>, or <code>boolean</code></li>
            <li><strong>Default Value</strong> — The initial value when the app starts</li>
          </ul>
        </li>
        <li>Click the <strong>plus (+)</strong> button or press <kbd>Enter</kbd>.</li>
        <li>The variable appears in the list below with its name, type badge, default value, and a trash icon for deletion.</li>
      </ol>
      <blockquote>
        Choose descriptive names that explain what the variable tracks.
        For example, <code>taskTitle</code> is clearer than <code>val1</code>.
        Variable names must be unique within an app.
      </blockquote>

      <h2>Using State Variables in Text</h2>
      <p>
        Any text element (Heading, Text, Button) can display the current value of a
        state variable using template syntax:
      </p>
      <pre>{`
  Heading value: "Welcome, {{state.userName}}"
  Text value:    "You have {{state.tasks.length}} tasks remaining"
  Button value:  "Counter: {{state.count}}"
      `}</pre>
      <p>
        When the app renders, <code>{'{state.varName}'}</code> is replaced with the
        variable's current value. If the variable changes (via a <code>state</code> action),
        the displayed text updates automatically.
      </p>

      <h2>Updating State with Actions</h2>
      <p>
        You can change a state variable's value using the <code>state</code> action type
        on any interactive element (Button, Input, Select, etc.).
      </p>

      <h3>Update on Button Click</h3>
      <ol>
        <li>Add a Button block.</li>
        <li>Select the button, open Right Inspector → <strong>Actions</strong> tab.</li>
        <li>Set <code>onClick</code> type to <strong>state</strong>.</li>
        <li>Set <strong>State Key</strong> to the variable name (e.g., <code>count</code>).</li>
        <li>Set <strong>State Value</strong> to the new value (e.g., <code>0</code> to reset a counter).</li>
      </ol>

      <h3>Update on Input Change</h3>
      <ol>
        <li>Add an Input block.</li>
        <li>Select the input, open Right Inspector → <strong>Actions</strong> tab.</li>
        <li>Set <code>onChange</code> type to <strong>state</strong>.</li>
        <li>Set <strong>State Key</strong> to the variable name (e.g., <code>taskTitle</code>).</li>
        <li>Set <strong>State Value</strong> to <code>{'{value}'}</code> — this special placeholder
          is replaced with the input's current value at runtime.</li>
      </ol>

      <h2>State in Custom Scripts</h2>
      <p>
        The <code>script</code> action type gives you full access to state variables
        via the <code>this.state</code> object:
      </p>
      <pre>{`
  // Read a state variable
  const title = this.state.taskTitle;

  // Update a state variable
  this.state.taskTitle = "New Title";

  // Use in logic
  if (this.state.taskPriority === "High") {
    // do something
  }
      `}</pre>

      <h2>State-Driven Workflow Example</h2>
      <p>Here's how the Task Tracker template uses state variables for its form-and-table workflow:</p>
      <ol>
        <li>User types a task description in the Input block — <code>onChange</code> action sets <code>state.taskTitle</code> to the input value.</li>
        <li>User selects a priority from the Select block — <code>onChange</code> action sets <code>state.taskPriority</code> to the selected value.</li>
        <li>User clicks "+ Append Task" button — <code>onClick</code> script action:
          <ol>
            <li>Reads <code>this.state.taskTitle</code> and <code>this.state.taskPriority</code></li>
            <li>Calls <code>{'this.collections.Tasks.add({...})'}</code> with those values</li>
            <li>Resets <code>this.state.taskTitle = ""</code> to clear the form</li>
          </ol>
        </li>
        <li>The Table block bound to the Tasks collection re-renders with the new record.</li>
      </ol>

      <h2>Deleting a State Variable</h2>
      <ol>
        <li>In the Settings tab → State Variables section, find the variable.</li>
        <li>Click the <strong>trash icon</strong> next to it.</li>
        <li>The variable is removed. Any text using <code>{'{state.varName}'}</code> will show the literal string.</li>
      </ol>
    </>
  );
}
