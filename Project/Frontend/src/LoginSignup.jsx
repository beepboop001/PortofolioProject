// Import the stylesheet for this page
import './LoginSignup.css';

// Import React's useState hook for storing component state
import { useState } from "react";

// Export this component so it can be used in other files
export default function LoginSignup() {
    // State variable for the username entered in the login
    const [loginUsername, setLoginUsername] = useState("");

    // State variable for the password entered in the login form
    const [loginPassword, setLoginPassword] = useState("");

    // State variable for the username entered in the signin form
    const [signinUsername, setSigninUsername] = useState("");

    // State variable for the password entered in the signin form
    const [signinPassword, setSigninPassword] = useState("");

    // Runs when the Login button is clicked
    // Currently just prints the entered username and password to the console
    const handleLogin = async () => {
        console.log("LOGIN CLICKED");

        try {
            const res = await fetch("http://localhost:5000/login", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    username: loginUsername,
                    password: loginPassword,
              }),
        });

        console.log("FETCH SENT", res);
        const data = await res.json();
        console.log("Flask response:", data);

        } catch (err) {
            console.log("FETCH ERROR:", err);
        }
    };


    // Placeholder function for the Sign-up button
    // This will eventually contain the sign-up logic
    const handleSignin = async () => {
        try {
            const res = await fetch("http://localhost:5000/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: signinUsername,
                    password: signinPassword,
                }),
            });

            const data = await res.json();
            console.log("Signup response:", data);
        } catch (err) {
            console.log("Signup error:", err);
        }
    };

    return (
        <>
            {/* Main page heading */}
            <h1 id="welcomeTitle">Welcome to &lt;app&gt;</h1>

            {/* Container for both login and signup sections */}
            <div id="authContainer">

                {/* Grid layout containing two columns */}
                <div className="gjs-grid-row" id="authGrid">

                    {/* ---------------- Login Section ---------------- */}
                    <div className="gjs-grid-column">

                        {/* Login heading */}
                        <div className="Headers">
                            <b><u>Log-in</u></b>
                        </div>

                        {/* Login form */}
                       <div>
                            {/* Username input */}
                            <div className ="Rows">
                                <label id="loginUsernameLabel">
                                    Username:
                                </label>

                                <input
                                    type="text"
                                    className="Inputs"
                                    value={loginUsername}
                                    onChange={(e) =>
                                        setLoginUsername(e.target.value)
                                    }
                                />
                            </div>

                            {/* Password input */}
                            <div className ="Rows">
                                <label id="loginPasswordLabel">
                                    Password:
                                </label>

                                <input
                                    type="password"
                                    className="Inputs"
                                    value={loginPassword}
                                    onChange={(e) =>
                                        setLoginPassword(e.target.value)
                                    }
                                />
                            </div>

                            {/* Login button */}
                            <div className ="Rows">
                                <button
                                    type="button"
                                    className="Buttons"
                                    onClick={handleLogin}
                                >
                                    Button
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ---------------- Signup Section ---------------- */}
                    <div className="gjs-grid-column">

                        {/* Signup heading */}
                        <div className="Headers">
                            <b><u>Sign-in</u></b>
                        </div>


                        {/* Signup form */}
                        <div>
                            {/* Username input (currently uncontrolled) */}
                            <div className ="Rows">
                                <label id="signupUsernameLabel">
                                    Username:
                                </label>
                                <input
                                    type="text"
                                    className="Inputs"
                                    value={signinUsername}
                                    onChange={(e) =>
                                        setSigninUsername(e.target.value)}
                                />
                            </div>

                            {/* Email input (currently uncontrolled) */}
                            <div className ="Rows">
                                <label id="signupEmailLabel">
                                    Email:
                                </label>
                                <input
                                    type="email"
                                    className='Inputs'
                                />
                            </div>

                            {/* Password input (currently uncontrolled) */}
                            <div className ="Rows">
                                <label id="signupPasswordLabel">
                                    Password:
                                </label>
                                <input
                                    type="password"
                                    className='Inputs'
                                    value={signinPassword}
                                    onChange={(e) =>
                                        setSigninPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Signup button */}
                        <div className ="Rows">
                            <button
                                type="button"
                                className="Buttons"
                                onClick={handleSignin}
                            >
                                Button
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}