/* Lesson 12: Destructuring props 👻*/
/**
 * Challenge: fix the bug, now that we've 
 * destructured the props object
 */
export default function Contact({name, img, phone, email}) {

    const alt = `Photo of ${name}`
    return(
        <article className="contact-card">
            <img 
                src={ img }
                alt={alt}
            />
            <h3>{ name }</h3>
            <div className="info-group">
                <img 
                    src="./images/phone-icon.png" 
                    alt="phone icon" 
                />
                <p>{phone}</p>
            </div>
            <div className="info-group">
                <img 
                    src="./images/mail-icon.png" 
                    alt="mail icon"
                />
                <p>{email}</p>
            </div>
        </article>
    )
}


/* Lesson 10: Props part 5: Receiving props in a component 👻*/
/* 
export default function Contact(props) {
    console.log(props)
    const alt = `Photo of ${props.name}`
    return(
        <article className="contact-card">
            <img 
                src={ props.img }
                alt={alt}
            />
            <h3>{props.name}</h3>
            <div className="info-group">
                <img 
                    src="./images/phone-icon.png" 
                    alt="phone icon" 
                />
                <p>{props.phone}</p>
            </div>
            <div className="info-group">
                <img 
                    src="./images/mail-icon.png" 
                    alt="mail icon"
                />
                <p>{props.email}</p>
            </div>
        </article>
    )
}
 */
/* Lesson 8: Props part 3: Create a contact component 👻*/
/* 
export default function Contact() {
    return(
        <article className="contact-card">
            <img 
                src="./images/mr-whiskerson.png"
                alt="Photo of Mr. Whiskerson"
            />
            <h3>Mr. Whiskerson</h3>
            <div className="info-group">
                <img 
                    src="./images/phone-icon.png" 
                    alt="phone icon" 
                />
                <p>(212) 555-1234</p>
            </div>
            <div className="info-group">
                <img 
                    src="./images/mail-icon.png" 
                    alt="mail icon"
                />
                <p>mr.whiskaz@catnap.meow</p>
            </div>
        </article>
    )
} */