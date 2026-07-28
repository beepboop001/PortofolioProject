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
    const handleSignin = () => {
        console.log('hi')
    };
    loginUsername

    return (
        <>
            {/* Main page heading */}
            <h1 id="welcomeTitle">Welcome to &lt;app&gt;</h1>

            {/* Container for both login and signup sections */}
            <div id="authContainer">

                {/* Grid layout containing two columns */}
                <div className="gjs-grid-row" id="authGrid">

                    {/* ---------------- Login Section ---------------- */}
                    <div className="gjs-grid-column" id="loginColumn">

                        {/* Login heading */}
                        <div id="loginHeader">
                            <b><u id="loginHeaderText">Log-in</u></b>
                        </div>

                        {/* Login form */}
                       <div id="loginForm">

                            {/* Username input */}
                            <div id="loginUsernameRow">
                                <label id="loginUsernameLabel">
                                    Username:
                                </label>

                                <input
                                    type="text"
                                    id="loginUsernameInput"
                                    value={loginUsername}
                                    onChange={(e) =>
                                        setLoginUsername(e.target.value)
                                    }
                                />
                            </div>

                            {/* Password input */}
                            <div id="loginPasswordRow">
                                <label id="loginPasswordLabel">
                                    Password:
                                </label>

                                <input
                                    type="password"
                                    id="loginPasswordInput"
                                    value={loginPassword}
                                    onChange={(e) =>
                                        setLoginPassword(e.target.value)
                                    }
                                />
                            </div>

                            {/* Login button */}
                            <div id="loginButtonRow">
                                <button
                                    type="button"
                                    id="loginButton"
                                    onClick={handleLogin}
                                >
                                    Button
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ---------------- Signup Section ---------------- */}
                    <div className="gjs-grid-column" id="signupColumn">

                        {/* Signup heading */}
                        <div id="signupHeader">
                            <b><u>Sign-in</u></b>
                        </div>

                        {/* Signup form */}
                        <div id="signupForm">

                            {/* Username input (currently uncontrolled) */}
                            <div id="signupUsernameRow">
                                <label id="signupUsernameLabel">
                                    Username:
                                </label>
                                <input
                                    type="text"
                                    id="signupUsernameInput"
                                />
                            </div>

                            {/* Email input (currently uncontrolled) */}
                            <div id="signupEmailRow">
                                <label id="signupEmailLabel">
                                    Email:
                                </label>
                                <input
                                    type="email"
                                    id="signupEmailInput"
                                />
                            </div>

                            {/* Password input (currently uncontrolled) */}
                            <div id="signupPasswordRow">
                                <label id="signupPasswordLabel">
                                    Password:
                                </label>
                                <input
                                    type="password"
                                    id="signupPasswordInput"
                                />
                            </div>
                        </div>

                        {/* Signup button */}
                        <div id="signupButtonRow">
                            <button
                                type="button"
                                id="signupButton"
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