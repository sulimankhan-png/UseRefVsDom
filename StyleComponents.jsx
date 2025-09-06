import { useRef } from "react";

function StyleComponents(){
    const userRef=useRef();
    const PasswordRef=useRef()

    const data=(event)=>{
        event.preventDefault();
        const user=document.getElementById('user').value
        const password=document.getElementById('password').value;

        console.log("Form 1 : ",user,password);
    }
    const dataRef=(event)=>{
        event.preventDefault();
        const user=userRef.current.value;
        const pass=PasswordRef.current.value;
        console.log("Form 2 : ",user,pass);
    }
    return (
        <div>
            <h1>Form using dom method</h1>
            <form action="" onSubmit={data}>
                <input type="text" id="user" placeholder="enter user name" />
                <br /><br />
                <input type="password" id="password" placeholder="enter password"/>
              <br /><br />
                <button>submit</button>
            </form>
            <hr />

            <h1>Form using useref method</h1>
            <form action="" onSubmit={dataRef}>
                <input type="text" ref={userRef} id="userRef" placeholder="enter user name" />
                <br /><br />
                <input type="password" ref={PasswordRef} id="passwordRef" placeholder="enter password"/>
                
                <button>submit Ref</button>
            </form>
        </div>
    )
}
export default StyleComponents;