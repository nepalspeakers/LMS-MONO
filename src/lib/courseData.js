export const course = {
  title: 'Mastering JavaScript',
  description: 'A comprehensive guide to JavaScript programming.',
  modules: [
    {
      id: 'module-1',
      title: '1. Introduction to JavaScript',
      lessons: [
        {
          id: 'lesson-1-1',
          title: 'What is JavaScript?',
          content: `
# What is JavaScript?

JavaScript is a high-level, often just-in-time compiled language that conforms to the ECMAScript standard. It has dynamic typing, prototype-based object-orientation, and first-class functions.

Try playing with the simple greeting function below!
          `,
          code: `function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("World"));
`
        },
        {
          id: 'lesson-1-2',
          title: 'Variables and Data Types',
          content: `
# Variables and Data Types

In JavaScript, you can declare variables using \`var\`, \`let\`, or \`const\`.
Data types include Number, String, Boolean, Object, undefined, and null.

Check out the code snippet to see some variables in action.
          `,
          code: `const message = "JavaScript is fun";
let count = 42;
let isLearning = true;

console.log(message, count, isLearning);
`
        }
      ]
    },
    {
      id: 'module-2',
      title: '2. Functions and Scope',
      lessons: [
        {
          id: 'lesson-2-1',
          title: 'Arrow Functions',
          content: `
# Arrow Functions

Arrow functions provide a concise syntax for writing function expressions. They do not have their own \`this\`, \`arguments\`, \`super\`, or \`new.target\`.

Example:
\`\`\`js
const add = (a, b) => a + b;
\`\`\`
          `,
          code: `const multiply = (a, b) => {
  return a * b;
};

console.log(multiply(5, 6));
`
        }
      ]
    }
  ]
};

/**
 * Helper function to get a lesson by ID
 * @param {string} id
 */
export function getLesson(id) {
  for (const mod of course.modules) {
    const lesson = mod.lessons.find((l) => l.id === id);
    if (lesson) return lesson;
  }
  return null;
}
