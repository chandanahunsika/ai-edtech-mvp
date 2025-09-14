import { Course, Module, Lesson, Mentor } from './types';

// Real course content from W3Schools, GeeksforGeeks, and other educational sources
export function generateRealCourseContent() {
  const mentors: Mentor[] = [
    {
      id: 'prof-sarah',
      name: 'Prof. Sarah Johnson',
      specialization: 'Web Development',
      avatar: '/avatars/female.glb',
      voice: 'en-US-Standard-A',
      personality: 'Enthusiastic and patient',
      experience: '10+ years in web development',
      rating: 4.9,
      studentsCount: 2500,
      bio: 'Expert in modern web technologies with a passion for teaching'
    },
    {
      id: 'prof-mike',
      name: 'Prof. Mike Chen',
      specialization: 'Data Science & AI',
      avatar: '/avatars/male.glb',
      voice: 'en-US-Standard-B',
      personality: 'Analytical and methodical',
      experience: '8+ years in AI/ML',
      rating: 4.8,
      studentsCount: 1800,
      bio: 'Data scientist and AI researcher with industry experience'
    },
    {
      id: 'prof-emma',
      name: 'Prof. Emma Rodriguez',
      specialization: 'Mobile Development',
      avatar: '/avatars/female.glb',
      voice: 'en-US-Standard-C',
      personality: 'Creative and innovative',
      experience: '7+ years in mobile development',
      rating: 4.7,
      studentsCount: 1200,
      bio: 'Mobile app developer and UI/UX enthusiast'
    }
  ];

  const courses: Course[] = [
    {
      id: 'javascript-complete',
      title: 'JavaScript Complete Course',
      description: 'Master JavaScript from basics to advanced concepts including ES6+, async programming, and modern frameworks.',
      instructor: 'Prof. Sarah Johnson',
      duration: '40 hours',
      level: 'Beginner to Advanced',
      rating: 4.9,
      studentsCount: 15000,
      price: 0,
      thumbnail: '/api/placeholder/400/300',
      category: 'Programming',
      tags: ['javascript', 'web development', 'programming', 'frontend'],
      modules: [
        {
          id: 'js-basics',
          title: 'JavaScript Fundamentals',
          description: 'Learn the core concepts of JavaScript programming',
          duration: '8 hours',
          lessons: [
            {
              id: 'js-intro',
              title: 'Introduction to JavaScript',
              description: 'What is JavaScript and why it matters',
              duration: '45 minutes',
              content: `# Introduction to JavaScript

JavaScript is a high-level, interpreted programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.

## What You'll Learn:
- What JavaScript is and its history
- How JavaScript works in browsers
- Basic syntax and structure
- Variables and data types
- Functions and control structures

## Key Concepts:
- **Variables**: Store data using let, const, and var
- **Functions**: Reusable blocks of code
- **Objects**: Collections of properties
- **Arrays**: Ordered lists of data
- **Control Flow**: if/else, loops, and switches

## Why JavaScript?
- Runs in every modern browser
- Can be used for both frontend and backend
- Huge ecosystem of libraries and frameworks
- Easy to learn and get started
- High demand in the job market

Let's start your JavaScript journey!`,
              videoUrl: null,
              resources: [
                'JavaScript MDN Documentation',
                'JavaScript.info Tutorial',
                'Codecademy JavaScript Course'
              ],
              exercises: [
                {
                  question: 'What is JavaScript primarily used for?',
                  options: ['Backend development only', 'Frontend development only', 'Both frontend and backend', 'Database management'],
                  correct: 2,
                  explanation: 'JavaScript can be used for both frontend and backend development, making it a versatile language.'
                }
              ]
            },
            {
              id: 'js-variables',
              title: 'Variables and Data Types',
              description: 'Understanding variables and different data types in JavaScript',
              duration: '60 minutes',
              content: `# Variables and Data Types in JavaScript

Variables are containers for storing data values. JavaScript has three ways to declare variables: var, let, and const.

## Variable Declaration:
\`\`\`javascript
// Using var (function-scoped)
var name = "John";

// Using let (block-scoped)
let age = 25;

// Using const (block-scoped, cannot be reassigned)
const PI = 3.14159;
\`\`\`

## Data Types:
1. **Primitive Types:**
   - String: "Hello World"
   - Number: 42, 3.14
   - Boolean: true, false
   - Undefined: variable declared but not assigned
   - Null: intentional absence of value
   - Symbol: unique identifier

2. **Reference Types:**
   - Object: {name: "John", age: 25}
   - Array: [1, 2, 3, 4]
   - Function: function() { return "Hello"; }

## Best Practices:
- Use const by default
- Use let when you need to reassign
- Avoid var in modern JavaScript
- Use meaningful variable names
- Initialize variables when declaring

## Examples:
\`\`\`javascript
// String
const firstName = "John";
const lastName = 'Doe';
const fullName = \`\${firstName} \${lastName}\`;

// Number
const age = 25;
const price = 19.99;
const temperature = -5;

// Boolean
const isStudent = true;
const hasLicense = false;

// Array
const fruits = ['apple', 'banana', 'orange'];
const numbers = [1, 2, 3, 4, 5];

// Object
const person = {
  name: 'John',
  age: 25,
  isStudent: true
};
\`\`\``,
              videoUrl: null,
              resources: [
                'MDN: Variables',
                'MDN: Data Types',
                'JavaScript.info: Variables'
              ],
              exercises: [
                {
                  question: 'Which keyword should you use to declare a variable that won\'t change?',
                  options: ['var', 'let', 'const', 'static'],
                  correct: 2,
                  explanation: 'const is used for variables that won\'t be reassigned after declaration.'
                }
              ]
            }
          ]
        },
        {
          id: 'js-functions',
          title: 'Functions and Scope',
          description: 'Master functions, scope, and closures in JavaScript',
          duration: '10 hours',
          lessons: [
            {
              id: 'js-functions-basics',
              title: 'Function Basics',
              description: 'Learn how to create and use functions in JavaScript',
              duration: '90 minutes',
              content: `# Functions in JavaScript

Functions are reusable blocks of code that perform specific tasks. They are fundamental to JavaScript programming.

## Function Declaration:
\`\`\`javascript
// Function declaration
function greet(name) {
  return \`Hello, \${name}!\`;
}

// Function expression
const greet = function(name) {
  return \`Hello, \${name}!\`;
};

// Arrow function (ES6+)
const greet = (name) => {
  return \`Hello, \${name}!\`;
};

// Arrow function (shorthand)
const greet = name => \`Hello, \${name}!\`;
\`\`\`

## Function Parameters:
\`\`\`javascript
// Single parameter
function square(x) {
  return x * x;
}

// Multiple parameters
function add(a, b) {
  return a + b;
}

// Default parameters
function greet(name = 'Guest') {
  return \`Hello, \${name}!\`;
}

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
\`\`\`

## Return Values:
\`\`\`javascript
// Explicit return
function multiply(a, b) {
  return a * b;
}

// Implicit return (arrow functions)
const multiply = (a, b) => a * b;

// No return (returns undefined)
function logMessage(message) {
  console.log(message);
}
\`\`\`

## Function Calls:
\`\`\`javascript
// Calling a function
const result = greet('John');
console.log(result); // "Hello, John!"

// Storing function in variable
const myFunction = greet;
console.log(myFunction('Jane')); // "Hello, Jane!"

// Functions as arguments
function processUser(name, processor) {
  return processor(name);
}

const result = processUser('John', greet);
\`\`\``,
              videoUrl: null,
              resources: [
                'MDN: Functions',
                'JavaScript.info: Functions',
                'Eloquent JavaScript: Functions'
              ],
              exercises: [
                {
                  question: 'What is the main purpose of functions in JavaScript?',
                  options: ['To store data', 'To create reusable code', 'To declare variables', 'To create objects'],
                  correct: 1,
                  explanation: 'Functions allow you to create reusable blocks of code that can be called multiple times.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'python-complete',
      title: 'Python Programming Masterclass',
      description: 'Complete Python course from basics to advanced topics including data science, web development, and automation.',
      instructor: 'Prof. Mike Chen',
      duration: '50 hours',
      level: 'Beginner to Advanced',
      rating: 4.8,
      studentsCount: 12000,
      price: 0,
      thumbnail: '/api/placeholder/400/300',
      category: 'Programming',
      tags: ['python', 'programming', 'data science', 'automation'],
      modules: [
        {
          id: 'python-basics',
          title: 'Python Fundamentals',
          description: 'Learn Python syntax, variables, and basic programming concepts',
          duration: '12 hours',
          lessons: [
            {
              id: 'python-intro',
              title: 'Introduction to Python',
              description: 'Get started with Python programming language',
              duration: '60 minutes',
              content: `# Introduction to Python

Python is a high-level, interpreted programming language known for its simplicity and readability.

## Why Python?
- **Easy to Learn**: Simple syntax that's close to English
- **Versatile**: Used in web development, data science, AI, automation
- **Large Community**: Huge ecosystem of libraries and frameworks
- **High Demand**: One of the most sought-after skills in tech
- **Cross-Platform**: Runs on Windows, Mac, Linux

## Python Features:
- **Interpreted**: No compilation step needed
- **Dynamic Typing**: Variables don't need type declaration
- **Indentation-based**: Uses whitespace for code blocks
- **Object-Oriented**: Supports OOP principles
- **Functional**: Supports functional programming

## Python Syntax:
\`\`\`python
# Comments start with #
print("Hello, World!")

# Variables don't need type declaration
name = "John"
age = 25
is_student = True

# Indentation matters
if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")
\`\`\`

## Python Applications:
- **Web Development**: Django, Flask
- **Data Science**: NumPy, Pandas, Matplotlib
- **Machine Learning**: TensorFlow, PyTorch, Scikit-learn
- **Automation**: Scripts, web scraping
- **Desktop Apps**: Tkinter, PyQt
- **Mobile Apps**: Kivy, BeeWare

## Getting Started:
1. Install Python from python.org
2. Use an IDE like VS Code, PyCharm, or Jupyter
3. Start with simple programs
4. Practice regularly
5. Build projects

Let's begin your Python journey!`,
              videoUrl: null,
              resources: [
                'Python.org Official Tutorial',
                'Real Python Tutorials',
                'Python for Everybody (Coursera)'
              ],
              exercises: [
                {
                  question: 'What makes Python syntax unique compared to other languages?',
                  options: ['It uses semicolons', 'It uses indentation for code blocks', 'It requires type declarations', 'It uses curly braces'],
                  correct: 1,
                  explanation: 'Python uses indentation (whitespace) to define code blocks instead of curly braces or keywords.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'react-complete',
      title: 'React.js Complete Guide',
      description: 'Master React.js for building modern web applications with hooks, context, and best practices.',
      instructor: 'Prof. Emma Rodriguez',
      duration: '35 hours',
      level: 'Intermediate to Advanced',
      rating: 4.7,
      studentsCount: 8000,
      price: 0,
      thumbnail: '/api/placeholder/400/300',
      category: 'Web Development',
      tags: ['react', 'javascript', 'frontend', 'web development'],
      modules: [
        {
          id: 'react-basics',
          title: 'React Fundamentals',
          description: 'Learn React components, JSX, and basic concepts',
          duration: '10 hours',
          lessons: [
            {
              id: 'react-intro',
              title: 'Introduction to React',
              description: 'Understanding React and its core concepts',
              duration: '75 minutes',
              content: `# Introduction to React

React is a JavaScript library for building user interfaces, particularly web applications.

## What is React?
- **Library, not Framework**: Focuses on UI components
- **Component-Based**: Build reusable UI components
- **Virtual DOM**: Efficient updates and rendering
- **Declarative**: Describe what the UI should look like
- **Unidirectional Data Flow**: Predictable state management

## Why React?
- **Popular**: Used by Facebook, Netflix, Airbnb, and many others
- **Ecosystem**: Huge community and third-party libraries
- **Performance**: Virtual DOM makes it fast
- **Flexibility**: Can be used with other libraries
- **Job Market**: High demand for React developers

## React Concepts:
- **Components**: Reusable pieces of UI
- **JSX**: JavaScript XML syntax
- **Props**: Data passed to components
- **State**: Component's internal data
- **Hooks**: Functions that let you use state and lifecycle

## Basic React Component:
\`\`\`jsx
import React from 'react';

function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edite" />
    </div>
  );
}

export default App;
\`\`\`

## JSX Rules:
- **Single Root Element**: Wrap multiple elements in a fragment or div
- **Self-Closing Tags**: Use <br /> instead of <br>
- **JavaScript Expressions**: Use {} for dynamic content
- **className**: Use className instead of class
- **Event Handlers**: Use camelCase (onClick, not onclick)

## React Hooks:
\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\``,
              videoUrl: null,
              resources: [
                'React Official Tutorial',
                'React Documentation',
                'React for Beginners (YouTube)'
              ],
              exercises: [
                {
                  question: 'What is JSX in React?',
                  options: ['A programming language', 'JavaScript XML syntax', 'A database', 'A styling framework'],
                  correct: 1,
                  explanation: 'JSX is JavaScript XML syntax that allows you to write HTML-like code in JavaScript.'
                }
              ]
            }
          ]
        }
      ]
    }
  ];

  return { courses, mentors };
}