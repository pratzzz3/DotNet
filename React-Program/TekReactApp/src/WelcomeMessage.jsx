function WelcomeMessage (props)

{

    return(

  <div>

<h1>welcome to the, {props.myname}</h1>

</div>  

    )

}

export function Welcome2React(){

    return(

        <>

        <br/>

        <h4>Another function component</h4>

        <p>welcome to react</p>

        </>

    )

}

export default WelcomeMessage;