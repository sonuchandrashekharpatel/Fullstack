/* Lesson 24: Travel Journal: Spread object as props */
/* 
import { Header } from './components/Header.jsx'
import { Entry } from './components/Entry.jsx'
import entries from './data.js'


export default function App() {

    const entryElements = entries.map(entry => {
        return <Entry 
            key = {entry.id}
            {...entry}
        />
    })

    console.log(entryElements)
    return (
        <>
            <Header />
            {entryElements}
        </>
    )
}
 */

/* Lesson 23: Travel Journal: Pass object as props 👻*/
/* 
import { Header } from './components/Header.jsx'
import { Entry } from './components/Entry.jsx'
import entries from './data.js'


export default function App() {

    const entryElements = entries.map(entry => {
        return <Entry 
            key = {entry.id}
            entry = {entry}
        />
    })

    console.log(entryElements)
    return (
        <>
            <Header />
            {entryElements}
        </>
    )
}
 */

/* Lesson 21: Travel Journal: Map Entry components 👻*/
/* 
import { Header } from './components/Header.jsx'
import { Entry } from './components/Entry.jsx'
import entries from './data.js'


export default function App() {

    const entryElements = entries.map(entry => {
        return <Entry 
            key = {entry.id}
            img = {entry.img}
            title = {entry.title}
            country = {entry.country}
            googleMapsLink = {entry.googleMapsLink}
            dates = {entry.dates}
            text = {entry.text}
        />
    })

    console.log(entryElements)
    return (
        <>
            <Header />
            {entryElements}
        </>
    )
}
 */
/* Lesson 19: Mapping components 👻*/
/**
 * Challenge: See if you can correctly pass the necessary props to the 
 * Joke component in the .map() (and render the jokeElements array) so 
 * the jokes show up on the page again
*/

/* 
import jokesData  from "./jokesData"
import Joke from './components/Joke.jsx'

export default function App() {
    console.log(jokesData)

    const jokeElements = jokesData.map(joke => {
        return <Joke 
            setup = {joke.setup}
            punchline = { joke.punchline}
        />
    })

    console.log(jokeElements)

    return (
        <main>
            {jokeElements}
        </main>
    )
}
 */

/* Lesson 18: React can render arrays 👻*/
/**
 * Challenge: manually turn this string array into an array of
 * JSX elements by surrounding each ninja turtle with an <h2> element
*/

/* 
export default function App() {

    const ninjaTurtles = ["Donatello", "Michaelangelo", "Rafael", "Leonardo"]


    return (
        <main>
            <h1>This is cat.</h1>
            {jsx}
        </main>
    )
} */

/* Lesson 16: Pass props to Entry component 👻*/
/* 
import { Header } from './components/Header.jsx'
import { Entry } from './components/Entry.jsx'

export default function App() {
    return (
        <>
            <Header />
            <Entry 
                img = {{ src: "https://scrimba.com/links/travel-journal-japan-image-url", alt: "Mount Fuji" }}
                title = "Mount Fuji"
                country = "Japan"
                googleMapsLink = "https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
                date = "12 Jan, 2021 - 24 Jan, 2021"
                text = "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
            />
        </>
    )
} */

import Header from "./components/Header.jsx"
import Entry from "./components/Entry.jsx"

export default function App() {
    return (
        <>
            <Header />
            <Entry
                img={{ 
                    src: 'https://scrimba.com/links/travel-journal-japan-image-url',
                    alt: 'Mount Fuji'
                }}
                title='Mount Fuji'
                country='Japan'
                googleMapLink='https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu'
                dates='12 Jan, 2021 - 24 Jan, 2021'
                text='Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.'
            />
        </>
    )
}


/* Lesson 14: Non-string props 👻*/

/**
 * Challenge: Think critically - how would you pass in a prop that 
 * isn't a string datatype.
 * 
 * E.g. Say you want each Joke component to receive an "upvotes" 
 * and "downvotes" prop that is a number, as well as a prop with 
 * an array of comments, and a boolean of whether the joke is a 
 * pun (`isPun`).
*/

/* 
import Joke from "./components/Joke"
export default function App() {
    return (
        <main>
            <Joke
                punchline="It's hard to explain puns to kleptomaniacs because they always take things literally."
            />
            <Joke
                setup="How did the hacker escape the police?"
                punchline="He just ransomware!"
            />
            <Joke
                setup="Why don't pirates travel on mountain roads?"
                punchline="Scurvy."
            />
            <Joke
                setup="Why do bees stay in the hive in the winter?"
                punchline="Swarm."
            />
            <Joke
                setup="What's the best thing about Switzerland?"
                punchline="I don't know, but the flag is a big plus!"
            />
        </main>
    )
}
 */


/* Lesson 13: Props practice 👻*/
/**
 * Challenge: create a page that displays your favorite jokes
 * - Create a Joke component in its own file.
 * - Import and render 4-5 <Joke /> components
 * - Each Joke should receive a "setup" prop and a "punchline" prop
 *   and render those however you'd like
 * - Use your favorite 2-part jokes (setup & punchline), or check
 *   jokes.md file for some examples.
 * 
 * EXTRA CREDIT:
 * Some jokes are only a punchline with no setup:
 * 
 * E.g.: "It’s hard to explain puns to kleptomaniacs because 
 * they always take things literally."
 * 
 * If you don't pass in a "question" prop, how might you make it only 
 * show the punchline?
 */

/* 
import Joke from "./components/Joke"

export default function App() {
    return (
        <>
            <Joke 
                setup="What's the best thing about Switzerland?"
                punchline="I don't know, but the flag is a big plus!"
            />
             <Joke
                setup="Why do bees stay in the hive in the winter?"
                punchline="Swarm."
            />
             <Joke 
                setup="I got my daughter a fridge for her birthday."
                punchline="I can't wait to see her face light up when she opens it."
            />
             <Joke 
                setup="Why don't pirates travel on mountain roads?"
                punchline="Scurvy."
            />
            <Joke 
                setup="How did the hacker escape the police?"
                punchline="He just ransomware!"
            />
 
        </>
    )
}
 */

/* Lesson 8: Props part 3: Create a contact component 👻*/
/**
 * Challenge:
 * - Create a Contact component in another file
 * - Move one of the contact card articles below into that file
 * - import and render 4 instances of that contact card
 *     - Think ahead: what's the problem with doing it this way?
 */

/* 
import Contact from './components/Contact.jsx'

function App() {
    return (
        <div className="contacts">
            <Contact
                img="./images/mr-whiskerson.png"
                name="Mr. Whiskerson"
                phone="(212) 555-1234"
                email="mr.whiskaz@catnap.meow"

            />
            <Contact
                img="./images/fluffykins.png"
                name="Fluffykins"
                phone="(212) 555-2345"
                email="fluff@me.com"

            />
            <Contact
                img="./images/felix.png"
                name="Felix"
                phone="(212) 555-4567"
                email="thecat@hotmail.com"

            />
            <Contact
                img="./images/pumpkin.png"
                name="Pumpkin"
                phone="(0800) CAT KING"
                email="pumpkin@scrimba.com"
            />

        </div>
    )
}

export default App
 */
/* Lesson 3: Travel Journal - Entry Component 👻*/
/* 
import Header from "./components/Header.jsx"
import Entry from "./components/Entry.jsx"

export default function App() {
    return (
        <>
            <Header />
            <Entry />
        </>
    )
}
 */
/* Lesson 2: Travel Journal - Header 👻*/
/* 

import Header from "./components/Header.jsx"

export default function App() {
    return (
        <Header />
    )
}
*/
