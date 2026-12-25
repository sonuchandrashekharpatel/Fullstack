export default function Joke(props) {
    console.log(props)
    return(
        <>
            {props.setup && <p>Setup: {props.setup}</p>}
            <p>Punchline: {props.punchline}</p>
        </>
    )
}