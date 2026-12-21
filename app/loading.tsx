export default function Loading(){
    return (
        <div className = "h-screen w-screen">
            <div className = "absolute right-10 bottom-10 flex flex-row gap-10 items-center justify-center">
                <h2>Loading...</h2>
                <img alt="A GIF of Orpheus dancing" className = "h-32" src = "/assets/ezgif.gif"/>
            </div>
        </div>
    )
}