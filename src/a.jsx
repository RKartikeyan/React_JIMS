import React from "react";
import "./a.css";

function a(){
    return(

        <div className="x">

            <div className="y">
                <h1>facebook</h1>
            </div>

            <div className="z">

                <input type="text" placeholder="Email or phone number" />

                <input type="password" placeholder="Password" />

                <button>Log In</button>

                <p>Forgotten password?</p>

                <hr/>

                <button className="b">Create New Account</button>

            </div>

        </div>

    );
}

export default a;