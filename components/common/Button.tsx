import useSound from "use-sound"
export default function Button({children, className, onClickAction, href, disabled, type, form, shouldPreventDefault=true}: {children: React.ReactNode, className?: string, onClickAction?: any, href?: string, disabled?: boolean, type?: "button" | "submit" | "reset", form?: string, shouldPreventDefault?: boolean}){
   const [ play, { stop }] = useSound("/assets/ui_change_selection_audio.mp4", { volume: 0.75 }) 
   const [ clickPlay ] = useSound("/assets/ui_button_confirm_audio.mp4", { volume: 0.75 })
   
   function handleClick(event: any){
        if (shouldPreventDefault){
            event.preventDefault();
        }
        clickPlay();
        if (onClickAction){
            onClickAction();
        }
   }
   
   return (
        <button form = {form} type={type} className = {`w-full group ${ disabled ? "brightness-60" : "hover:bg-radial hover:scale-110 transition duration-300 ease-in-out hover:from-white/70 hover:to-60%" } my-3 flex flex-row items-center justify-center justify-items-center  ${className}`} onMouseEnter={() => play()} onMouseLeave={() => stop()} onClick={(event) => handleClick(event)}>
            <img alt="Left arrow" className = "w-6 -rotate-45 align-middle self-start" src = "/assets/arrow.png"/>
            <span className = "align-middle self-middle px-2">
                { disabled 
                    ? children
                    : <a href = {href}>{children}</a>
                }
            </span>  
            <img alt="Right arrow" className = "w-6 rotate-135 align-middle self-end" src = "/assets/arrow.png"/>
        </button>
    )
}