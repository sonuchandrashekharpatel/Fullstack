/* Lesson 22: ReactFacts Project - Navbar & Styling 👻*/

/**
 * Challenge: complete the Navbar to match the Figma design
 * 
 * Hints:
 * - for semantic HTML purposes, the Navbar should render
 *   a <header> with a <nav> nested inside. The image and "ReactFacts"
 *   text elements can both be rendered as children inside the <nav>
 * - reference the Figma design for the most accurate info about
 *   colors, sizes, font information, etc.
 */
/* 
export function Navbar() {
    return (
        <header>
            <nav>
                <img className="logo" src="images/react-logo.png" alt="react-logo"/>
                <h2 className="title">ReactFacts</h2>
            </nav>
        </header>
    )
} */
/* Lesson 22: ReactFacts Project - Navbar & Styling 👻*/

/* Lesson 21: Initial Project Setup 👻*/

export function Navbar() {
    return (
        <nav className='navbar'>
            <img className='logo' src='images/react-logo.png'  />
            <h1 className='title'>ReactFacts</h1>
        </nav>
    )
}