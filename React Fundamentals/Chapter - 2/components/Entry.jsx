/* Lesson 24: Travel Journal: Spread object as props */
/* 
export function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt}/>
            </div>

            <div className="info-container">

                <div className="info-top">
                    <img className="marker" src="images/marker.png" alt='Marker'/>
                    <span className="country">{props.country}</span>
                    <a href={props.googleMapsLink}>View on Google Maps</a>
                </div>

                <h1 className="location">{props.title}</h1>

                <p className="date">{props.dates}</p>

                <p className='description'>{props.text}</p>
            </div>
        </article>
    )
}
 */

/* Lesson 23: Travel Journal: Pass object as props 👻*/
/**
 * Challenge: Fix our component! 😱
 */
/* export function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.entry.img.src} alt={props.entry.img.alt}/>
            </div>

            <div className="info-container">

                <div className="info-top">
                    <img className="marker" src="images/marker.png" alt='Marker'/>
                    <span className="country">{props.entry.country}</span>
                    <a href={props.entry.googleMapsLink}>View on Google Maps</a>
                </div>

                <h1 className="location">{props.title}</h1>

                <p className="date">{props.dates}</p>

                <p className='description'>{props.entry.text}</p>
            </div>
        </article>
    )
}
 */
/* Lesson 16: Pass props to Entry component 👻*/

/* 
export function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt}/>
            </div>

            <div className="info-container">

                <div className="info-top">
                    <img className="marker" src="images/marker.png" alt='Marker'/>
                    <span className="country">{props.country}</span>
                    <a href={props.googleMapsLink}>View on Google Maps</a>
                </div>

                <h1 className="location">{props.title}</h1>

                <p className="date">{props.dates}</p>

                <p className='description'>{props.text}</p>
            </div>
        </article>
    )
} */

export default function Entry({img, title, country, googleMapsLink, dates, text}) {
    return (
        <article className='journal-entry'>
            <div className="main-image-container">
                <img 
                    className="main-image" 
                    src={img.src}
                    alt={img.alt}
                />
            </div>

            <div className='info-container'>
                <img 
                    className='marker'
                    src="images/marker.png" 
                    alt="Location Marker"
                />

                <span className='country'>{country}</span>

                <a 
                    className='location'
                    href={googleMapsLink}
                    target='_blank'
                >
                    View on Google Maps
                </a>

                <h2 className='entry-title'>{title}</h2>

                <p className='trip-dates'>{dates}</p>
                <p className='entry-text'>{text}</p>
            </div>
        </article>
    )
}
/* Lesson 3: Travel Journal - Entry Component 👻*/
/**
 * Challenge: Build out the Entry component and render 1 instance of it
 * to the App
 * 
 * For now, just hard-code in the data, which you can find in
 * japan.md so you don't have to type it all out manually :)
 * 
 * Notes:
 * – Only render 1 instance of this Entry component for now
 * – I've pulled in marker.png for the little map marker icon
 *   that goes next to the location name
 * – The main purpose of this challenge is to show you where our limitations
 *   currently are, so don't worry about the fact that you're hard-coding all
 *   this data into the component.
 * 
 * Location:
Japan

Google Maps Link:
https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu

Dates:
12 Jan, 2021 - 24 Jan, 2021

Text:

 */

/* export default function Entry() {
    return (
        <article className='journal-entry'>
            <div className="main-image-container">
                <img 
                    className="main-image" 
                    src="https://scrimba.com/links/travel-journal-japan-image-url" 
                    alt="Mount fuji" 
                />
            </div>

            <div className='info-container'>
                <img 
                    className='marker'
                    src="images/marker.png" 
                    alt="Location Marker"
                />

                <span className='country'>Japan</span>

                <a 
                    className='location'
                    href="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
                >
                    View on Google Maps
                </a>

                <h2 className='entry-title'>Mount Fuji</h2>

                <p className='trip-dates'>12 Jan, 2021 - 24 Jan, 2021</p>
                <p className='entry-text'>Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
            </div>
        </article>
    )
} */