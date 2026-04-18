import hero from "../assets/hero.png"

export default function navbar(){
    return(
        <header>
            <nav>
                <img src={hero} width="55px"/>
                <span>React Facts</span>
            </nav>
        </header>
        
        
    )
}