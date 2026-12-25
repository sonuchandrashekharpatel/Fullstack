/* Chapter - 2: Data-Driven React */

/* Lesson 25: Section 2 Recap */
/* 
  What we've learned:
  1. Why reusability is important.
  2. Props
  3. Creating components from an array of data

*/

/* Lesson 24: Travel Journal: Spread object as props */


/* Lesson 23: Travel Journal: Pass object as props 👻*/


/* Lesson 22: Travel Journal: key prop */


/* Lesson 21: Travel Journal: Map Entry components 👻*/


/* Lesson 20: Map quiz! 👻*/
/* 
1. What does the `.map()` array method do?
Returns a new array. Whatever gets returned from the callback
function provided is placed at the same index in the new array.
Usually we take the items from the original array and modify them
in some way.


2. What do we usually use `.map()` for in React?
Convert an array of raw data into an array of JSX elements
that can be displayed on the page.


3. Critical thinking: why is using `.map()` better than just
   creating the components manually by typing them out?
    1. We often don't have the data ahead of time when we're building
       the app, so we simply can't manually type them out.
    2. It makes our code more "self-sustaining" - not requiring additional
       changes to the code whenever the data changes.

*/

/* Lesson 19: Mapping components 👻*/


/* Lesson 18: React can render arrays 👻*/
/* 
import ReactDOM from 'react-dom/client';
import App from "./App"

ReactDOM.createRoot(document.getElementById('root'))
    .render(<App />);
 */
/* Lesson 17: Review - array .map() 👻👻👻*/

/* 

// 
// Challenge 1:
// Given an array of numbers, return an array of each number, squared
// 
const nums = [1, 2, 3, 4, 5]

const square = nums.map(num => num*num )
console.log(square)
// -->       [1, 4, 9, 16, 25]
// Your code here

// 
// Challenge 2:
// Given an array of strings, return an array where 
// the first letter of each string is capitalized
// 

const names = ["alice", "bob", "charlie", "danielle"]
// -->        ["Alice", "Bob", "Charlie", "Danielle"]
// Your code here
const capitalized = names.map(name => {
  return name.slice(0, 1).toUpperCase() + name.slice(1)
})

console.log(capitalized)

// 
// Challenge 3:
// Given an array of strings, return an array of strings that wraps each
// of the original strings in an HTML-like <p></p> tag.

// E.g. given: ["Bulbasaur", "Charmander", "Squirtle"]
// return: ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
// 

const pokemon = ["Bulbasaur", "Charmander", "Squirtle"]
// -->          ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
// Your code here
const htmlPokemon = pokemon.map(character => {
  return `<p>${character}</p>`
})

console.log(htmlPokemon) */

/* Lesson 16: Pass props to Entry component 👻*/

/* import ReactDOM from 'react-dom/client';
import App from "./App"

ReactDOM.createRoot(document.getElementById('root'))
    .render(<App />); */

/* Lesson 15: Importing static assets */


/* Lesson 14: Non-string props 👻*/


/* Lesson 13: Props practice 👻*/


/* Lesson 12: Destructuring props 👻*/


/* Lesson 11: Prop quiz! (Get it?? 😆) 👻*/

/* 
1. What do props help us accomplish?
Make a component more reusable.


2. How do you pass a prop into a component?
<MyAwesomeHeader title="???" />


3. Can I pass a custom prop (e.g. `blahblahblah={true}`) to a native
   DOM element? (e.g. <div blahblahblah={true}>) Why or why not?
No, because the JSX we use to describe native DOM elements will
be turned into REAL DOM elements by React. And real DOM elements
only have the properties/attributes specified in the HTML specification.
(Which doesn't include properties like `blahblahblah`)


4. How do I receive props in a component?
function Navbar(props) {
    console.log(props.blahblahblah)
    return (
        <header>
            ...
        </header>
    )
}


5. What data type is `props` when the component receives it?
An object!
*/

/* Lesson 10: Props part 5: Receiving props in a component 👻*/


/* Lesson 9: Props part 4: Passing data into a component 👻*/


/* Lesson 8: Props part 3: Create a contact component 👻*/
/* 
import ReactDOM from 'react-dom/client';
import App from "./App"

ReactDOM.createRoot(document.getElementById('root'))
    .render(<App />); */


/* Lesson 7: Aside: JS inside JSX 👻👻*/
/**
 * Challenge: finish off the h1 below so it says "Hello Joe Schmoe"
*/

/* 
import ReactDOM from 'react-dom/client';

function App() {
  const firstName = "Joe"
  const lastName = "Schmoe"
  
  
  return (
<h1>Hello {firstName}  { lastName }</h1>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
 */

/**
 * Challenge: change the hard-coded "night" to display the
 * text we determined from the logic above.
 */

/* 
import ReactDOM from 'react-dom/client';

function App() {
  const hours = new Date().getHours()
  let timeOfDay

  if (hours < 12) {
    timeOfDay = "morning"
  } else if (hours >= 12 && hours < 17) {
    timeOfDay = "afternoon"
  } else if (hours < 21) {
    timeOfDay = "evening"
  } else {
    timeOfDay = "night"
  }
  

  return (
  <h1>Good {timeOfDay}</h1>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
*/

/* Lesson 6: Props Part 2: Reusable Components */


/* Lesson 5: Props Part 1: Understanding the Concept 👻👻*/
/* 
function addTwoNumbersTogether() {
    return 1 + 2
}

*/

/* 
// Solution
function addTwo NumbersTogether(a, b) {
    return a + b;
}
 */

/* Lesson 4: Problem - Not reusable */


/* Lesson 3: Travel Journal - Entry Component 👻*/


/* Lesson 2: Travel Journal - Header 👻*/
/**
 * Challenge:
 * 
 * - Create an App component in a separate file.
 *   Import it here and render it
 * - Create a "components" folder and a Header component.
 *   Render the Header inside the App component.
 * - Follow the Travel Journal design to build the Header
 *   for our page.
 */

import { createRoot } from "react-dom/client"
import App from "./App.jsx"

const root = createRoot(document.getElementById("root"))

root.render(<App />)

/* 
import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'

const root = createRoot(document.getElementById("root"))

root.render(<App />) 
*/

/* Lesson 1: Section 2 Intro */
/* 
What we'll learn:

1. Why reusability is important
2. Props
3. Creating components from an array of data

    + Tons of challenge along the way!
*/
