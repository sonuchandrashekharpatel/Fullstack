/* Chapter - 1: Static Pages */

/* Lesson 27: Solo Project - Business Card */


/* Lesson 26: Section 1 Recap */
/* 
What we  learned:
1. Why you should care React
2. Setting up a new React project
3. JSX
4. Custom Components
5. Styling
*/

/* Lesson 25: ReactFacts Project - Add Background Image 👻*/


/* Lesson 24: ReactFacts Project - Coloring the Bullets */


/* Lesson 23: ReactFacts Project - Main Content Section 👻*/
/**
 * Challenge: Build out the main content section!
 * 
 * For now, skip 2 aspects of the design and we'll work on them later:
 *   1. The colored bullets in the list
 *   2. The larger gray React logo on the side
*/


/* Lesson 22: ReactFacts Project - Navbar & Styling 👻*/


/* Lesson 21: Initial Project Setup 👻*/
/**
Challenge: Project setup

- Create an App component in a separate App.jsx file which is a sibling
  to this index.jsx file.
- Create a `components` folder
- Create the following components in separate files inside
  the components folder. In each one, just render an `h1` 
  with the name of the component (e.g. return <h1>Navbar goes here</h1>):
    - Navbar
    - Main
- Have App component import and render the Navbar and Main components
- Import and render the App component inside of index.jsx using ReactDOM
    - At this point you should have your "Navbar goes here" etc. showing up
      in the mini-browser.
- Go to Google fonts and get the "Inter" font with weights 400, 600, and 700.
  Put the `<links />` to those fonts ABOVE the style.css link in index.html.
  You may need to do some extra research to figure out how this 
  works if you haven't done it before.
*/


import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'

const root = createRoot(document.getElementById("root"))

root.render(
    <App />
)




/* Lesson 20: Make Mental Outline of Project 👻*/
/* 
<div.container>
    <header>
        <nav>
            <img>
            <span></span>
        </nav>
    </header>
    <main>
        <h1></h1>
        <ul>
            <li></li>
        </ul>
    </main>
</div.conteainer>
*/

/* Lesson 19: Organizing Components 👻👻*/
/**
 * Challenge: move the MainContent and Footer components to their own
 * separate files.
*/

/* 
import { createRoot } from 'react-dom/client'
import { Header } from './Header.jsx'
import { MainContent } from './MainContent.jsx'
import { Footer } from "./Footer.jsx"

const root = createRoot(document.getElementById("root"))

function Page() {
    return (
        <>
            <Header />
            <MainContent />
            <Footer /> 
        </>
    )
}

root.render(
    <Page />
)
 */

/* Lesson 18: Styling with Classes 👻👻👻*/
/**
 * Challenge:
 * 
 * - Add a `nav` > `ul` > `li` (x3). The 3 items should say:
 *   "Pricing", "About", and "Contact"
*/

/**
 * Challenge:
 * 
 * Using flexbox, line up the `li`s horizontally and put them inline
 * with the React logo.
 * 
 * NOTE: for practice's sake, don't select any
 * elements, but use classes for all styling.
 */

/* 
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))


function Header() {
    return (
        
        <header className="header">  
            <img className= "logo" src='images/react-logo.png' alt='React logo' />
            <nav>
                <ul className="nav-list">
                    <li>Pricing</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </nav>
        </header>
        
    )
}

function MainContent() {
    return (
        <main>
            <h1>Reasons I'm excited to learn React</h1>
            <ol>
                <li>React is a popular library, so I will be able to
                fit in with all the coolest devs out there! 😎</li>
                <li>I am more likely to get a job as a front end developer
                if I know React</li>
            </ol>
        </main>
    )
}

function Footer() {
    return  (
        <footer>
            <p>© 2026 Patel development. All rights reserved.</p>
        </footer>
    )
}

function Page() {
    return (
        <>
            <Header />
            <MainContent />
            <Footer /> 
        </>
    )
}

root.render(
    <Page />
)
*/


/* Lesson 17: Custom Components - Parent/Child Components 👻👻*/
/** 
 * Mini Challenge:
 * 
 * Move the `header` element from the Page component into 
 * its own component called "Header"
 * 
 * Then render an instance of the Header component inside
 * the Page component where the `header` used to be.
*/

/** 
 * Challenge: 
 * Move the `main` element into its own component called "MainContent" 
 * and render that component inside the Page component.
 * 
 * Do the same with the `footer` element, moving it into a new
 * component called "Footer"
*/

/* 
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

function Header() {
    return (
        <header>  
            <img src='images/react-logo.png' width = '40px' alt='React logo' />
        </header>
    )
}

function MainContent() {
    return (
        <main>
            <h1>Reasons I'm excited to learn React</h1>
            <ol>
                <li>React is a popular library, so I will be able to
                fit in with all the coolest devs out there! 😎</li>
                <li>I am more likely to get a job as a front end developer
                if I know React</li>
            </ol>
        </main>
    )
}

function Footer() {
    return  (
        <footer>
            <p>© 2026 Patel development. All rights reserved.</p>
        </footer>
    )
}

function Page() {
    return (
        <>
            <Header />
            <MainContent />
            <Footer /> 
        </>
    )
}

root.render(
    <Page />
)
 */


/* Lesson 16: Fragments */
/* 
<Fragment> help us not to use an extra dom node to contain 
the dom element inside in side the return statement but it 
needs to be imported from 'react'

<> this serves the same purpose without import.
*/

/* 
import { createRoot } from 'react-dom/client'
import  { Fragment }  from 'react';

const root = createRoot(document.getElementById("root"))


function Page() {
    return  (
        <Fragment>
            <header>  
                <img src='images/react-logo.png' width = '40px' alt='React logo' />
            </header>
            <main>
                <h1>Reasons I'm excited to learn React</h1>
                <ol>
                    <li>React is a popular library, so I will be able to
                    fit in with all the coolest devs out there! 😎</li>
                    <li>I am more likely to get a job as a front end developer
                    if I know React</li>
                </ol>
            </main>
            <footer>
                <p>© 2026 Patel development. All rights reserved.</p>
            </footer>
        </Fragment>
    )
}

root.render(
    <Page />
)
 */

/* Lesson 15: Custom Components Quiz 👻*/

/* 
1. What is a React component?
Ans. React Component is a small piece of reusable code.

Bob: A function that returns React elements. (UI)

2. What's wrong with this code?
```
function myComponent() {
    return (
        <small>I'm tiny text!</small>
    )
}
```
Ans. It's name should be in PascalCase not in camelCase.

3. What's wrong with this code?
```
function Header() {
    return (
        <header>
            <img src="./react-logo.png" width="40px" alt="React logo" />
        </header>
    )
}

root.render(Header())
```
<Header /> instead Header() 

Ans. Component in the render function should used like HTML element not like function calling.
*/


/* Lesson 14: Custom Components Challenge Part 2 👻*/
/**
Challenge: 

Part 2: 
- Add a `<header>` element with an `<img />` element with the image of the 
  React logo inside (src="react-logo.png") and make sure to set the 
  width to something more manageable so it doesn't take up the whole screen.
  Also, as always, you should include some alt text on the image.
- Add an `<h1>` with some text describing the page. (E.g. "Reasons
  I'm excited to learn React"). Place it above the ordered list, then wrap
  the `<h1>` and `<ol>` inside a `<main>` element to keep our semantic
  structure flowing well.
- Add a `<footer>` after the list that says: 
    "© 20xx <last name here> development. All rights reserved."
*/

/* 
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

function Header() {
    return (
        <header>  
            <img src='images/react-logo.png' width = '40px' alt='React logo' />
        </header>
    )
}

function Main() {
    return (
        <main>
            <h1>Reasons I'm excited to learn React</h1>
            <ol>
                <li>React is a popular library, so I will be able to
                fit in with all the coolest devs out there! 😎</li>
                <li>I am more likely to get a job as a front end developer
                if I know React</li>
            </ol>
        </main>
    )
}

function Footer() {
    return  (
        <footer>
            <p>© 2026 Patel development. All rights reserved.</p>
        </footer>
    )
}


function Page() {
    return (
        <div>
            <Header />
            <Main />
            <Footer /> 
        </div>
    )
}

root.render(
    <Page />
)
 */

/* Lesson 13: Custom Components 👻*/
/**
 * Challenge (part 1):
 * Create a custom "Page" component
 * 
 * It should return an ordered list with the reasons why you're
 * excited to be learning React :)
 * 
 * Render the Page component.
*/

/* 
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

root.render(
    <Page />
)

function Page() {
    return (
        <ol>
            <li>This makes developing frontend easier.</li>
            <li>This is most popular library.</li>
            <li>This gives a high paying job.</li>
        </ol>
    )
}
 */

/* Lesson 12: Pop quiz 👻*/
/* 
1. Where does React put all of the elements I create in JSX when I 
   call `root.render()`?
Ans. All the elements I render get put inside the div with id of "root"
(or whatever other element I might select when calling createRoot)


2. What would show up in my console if I were to run this line of code:
```
console.log(<h1>Hello world!</h1>)
```
An object! unlike creating an HTML element in vanilla DOM JS, what 
get created from the JSX we have in our React code is a plain JS 
object that React will use to fill in view.

3. What's wrong with this code:
```
root.render(
    <h1>Hi there</h1>
    <p>This is my website!</p>
)
```
You can only render 1 parent element at a time. That parent element can have
as many children elements as you want.

4. What does it mean for something to be "declarative" instead of "imperative"?
*Imperative* means we need to give specific step-by-step instructions on how to
accomplish a task.
*Declarative* means we can write our code to simply "describe" *what* should show up
on the page and allow the rool (React, e.g.) to handle the details on *how* to 
put those things on the page.


5. What does it mean for something to be "composable"?
We have small pieces that we can put together to make something
larger or greater than the individual pieces themselves.

*/

/* Lesson 11: ReactFacts Project - Markup 👻*/
/*
Challenge: Starting from scratch, build and render the 
HTML for our section project. Check the Google slide for 
what you're trying to build.

We'll be adding more styling to it later.

Hints:
* The React logo is a file in the project tree, so you can
  access it by using `src="react-logo.png"` in your image
  element
* You can also set the `width` attribute of the image element
  just like in HTML. In the slide, I have it set to 40px

*/

/* 
import { createRoot } from "react-dom/client"

const root = createRoot(document.getElementById("root"))

root.render(
    <main>
        <img src="images/react-logo.png" width = "40px" alt='react logo' />
        <h1>Fun facts about React</h1>
        <ul>
            <li>Was first released in 2013</li>
            <li>Was originally created by Jordan Walke</li>
            <li>Has well over 100K stars on GitHub</li>
            <li>Is maintained by Meta</li>
            <li>Powers thousands of enterprise apps, including mobile apps</li>
        </ul>
    </main>
)
 */

/* Lesson 10: Random housekeeping 👻*/
/**
 * Challenge: set up a new React app from scratch!
 * Hints:
 * 1. Need to import the method to create a new root 
 *    from the "react-dom/client" package)
 * 2. Use that root to render some JSX. For now, just render
 *    an h1 element that says anything you want.
*/

/* 
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

root.render(<h1>Hello, React!</h1>)
 */

/* Lesson 9: Why React? It's Declarative! */
/*
Why react?
  . It's Composable!
      . Can create easily reusable and interchangeable "pieces of the 
        web" that can be  combined in various ways to create complex systems.

  . It's Declarative!
      Can lean on the library to handle the manual, tedious talks
      that we otherwise would have to worry about overselves.

      What is "Declarative?"
        Declarative: "What should be done?"

        "Just tell me what needs to happen, and i'll worry about how to do"

        Imperative: "How should it be done?"
        
        "Describe to me every step on how to do something and i'll do it."
*/

/* 
import { createRoot } from "react-dom/client"
const root = createRoot(document.getElementById("root"))

root.render(
    <h1 className="header">Hello, React!</h1>
)
 */

/* 
Challenge - recreate the above line of code in vanilla JS by creating and
appending an h1 to our div#root (without using innerHTML).

- Create a new h1 element (createElement)
- Give it some textContent
- Give it a class name of "header"
- append it as a child (using `appendChild`) of the div#root

Don't use innerHTML to accomplish any of this.
    
*/

/* 
const h1 = document.createElement("h1")

h1.textContent = "This is h1"

h1.className = "header"

document.getElementById("root").appendChild(h1)
*/


/* Lesson 8: Why React? It's Composable! */
/* 
Why react?
  . It's Composable!
      . Can create easily reusable and interchangeable "pieces of the 
        web" that can be  combined in various ways to create complex systems.
*/

/**
 * Challenge:
 * Create your very first custom React component!
 * Call it "MainContent", and have it return a simple
 * h1 element that says "React is great!"
 * 
 * Afterward, render it on the line below MyAwesomeNavbar
 */

/* 
function MainContent() {
    return (
        <h1>React is great!</h1>
    )
}

import { createRoot } from "react-dom/client"
const root = createRoot(document.getElementById("root"))

function MyAwesomeNavbar() {
    return (
        <nav className="navbar navbar-expand-sm navbar-dark bg-dark" aria-label="Third navbar example">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">MyAwesomeNavbar</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExample03" aria-controls="navbarsExample03" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarsExample03">
                    <ul className="navbar-nav me-auto mb-2 mb-sm-0">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Link</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link disabled" aria-disabled="true">Disabled</a>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown" aria-expanded="false">Dropdown</a>
                            <ul className="dropdown-menu">
                                <li><a className="dropdown-item" href="#">Action</a></li>
                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                            </ul>
                        </li>
                    </ul>
                    <form role="search">
                        <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                    </form>
                </div>
            </div>
        </nav>
    )
}


root.render(
    <div>
        <MyAwesomeNavbar />
        <MainContent />        
    </div>
)
 */

/* Lesson 7: JSX */
/* 
import { createRoot } from "react-dom/client"
import { createElement } from 'react'

const  root = createRoot(document.getElementById("root"))

const reactElement = createElement("h1", null, "Hello from JSX!")

// Both are the same

// const reactElement = <h1>Hello from JSX!</h1>

console.log(reactElement)

root.render(
  reactElement
)
*/

/* Lesson 6: React.createElement() */

/* 
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

// const element = createElement(type, props, ...children)
const reactElement = createElement("h1", null, "Hello from createElement!")

console.log(reactElement)

root.render(reactElement)
*/

/* Lesson 5: Libraries/Frameworks */

/* 
Libraries
. Collection of reusable code
. Reduces need of write repetitive/complex things from scratch
. You can control how/when it's used. No/few boundries.

Frameworks
. Predefined architecture - you follow a specified pattern of development.
. You work within the boundries set by the framework.
. "Right" and "Wrong" ways to use it.

History:
2006: jQuery 

2010: Angular.js, ember, Backbone.js

2013: React.js, Angular.js II  Vue.js

2016: SVELTE, NEXT.js,

2020: Remix, Solid, Astro, quik etc..


Why choose React?
. Highest job demand
. Largest ecosystem/community
. Less "magic"
. Compoasable/Declarative
. Active development

"Do I really need to learn JavaScript before React?  Yes!"

When you might NOT want framework
. Small projects
. Network load concerns
. Learning Curve
. Maintenace concerns
. Incompatibility with existing codebase

*/

/* Lesson 4: Local Setup w/ Vite */


/* Lesson 3: First React Challenge 👻*/
/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
 */


/* 
import {createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById("root"))

root.render(
  <ul>
    <li>React is composable.</li>
    <li>React is most popular library for building Frontend.</li>
    <li>React is Makes easier to develop the frontend.</li>
  </ul>
)
 */

/* Lesson 2: First React Code 🎉 👻*/
/* 
  Challenge: Re-write the first lines of React code we just had.
  You can render anything you want to the screen, doesn't have
  to be an h1 element.
*/

/* 
import { createRoot } from "react-dom/client"

// create Root
const root = createRoot(document.getElementById('root'))

// Render Markup on that root
root.render(<h1>Hello, React!</h1>)
 */

/* Lesson 1: What we'll learn */
/* 
What we'll learn:
  1. Why should care about React
  2. Setting up a new React Project
  3. JSX
  4. Custom Components
  5. Styling

  + Tons of challenges along the way!


*/

/* 
import lessonGenerator from "../../Aside/index.js"

const chapterName = "Static Pages"
const chapterNum = 1
const lesson = [
  "What we'll learn",
  "First React Code 🎉",
  "First React Challenge",
  "Local Setup w/ Vite",
  "Libraries/Frameworks",
  "React.createElement()",
  "JSX",
  "Why React? It's Composable!",
  "Why React? It's Declarative!",
  "Random housekeeping",
  "ReactFacts Project - Markup",
  "Pop quiz",
  "Custom Components",
  "Custom Components Challenge Part 2",
  "Custom Components Quiz",
  "Fragments",
  "Custom Components - Parent/Child Components",
  "Styling with Classes",
  "Organizing Components",
  "Make Mental Outline of Project",
  "Initial Project Setup",
  "ReactFacts Project - Navbar & Styling",
  "ReactFacts Project - Main Content Section",
  "ReactFacts Project - Coloring the Bullets",
  "ReactFacts Project - Add Background Image",
  "Section 1 Recap",
  "Solo Project - Business Card"
];

lessonGenerator(chapterName, lesson, chapterNum)  */