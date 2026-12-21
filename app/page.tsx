import SignInButton from "@/components/SignIn";
import { Info } from "@/components/common/Info";
export default function Index() {
  return (
    <>
      <div className = "flex flex-col justify-center items-center">
      <img alt="Flames" className = "left-1/2 -translate-x-1/2 absolute w-1/4 md:w-1/8 bottom-0 z-0" src = "/assets/fire_sparks.gif"/>
        <img alt="Header (top)" className = "w-1/4" src = "/assets/header.png"/>
          <h1 className ="text-8xl py-4">RPG</h1>
        <img alt="Header (bottom)" className = "w-1/4 rotate-180" src = "/assets/header.png"/>
          <p className = "py-2">are you ready to level up?</p>
          <div className = "block my-2 z-10" id = 'menu'>
            <SignInButton/>
          </div>
      </div>
    </>
  );
}
