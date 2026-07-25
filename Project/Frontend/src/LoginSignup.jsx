// Import the stylesheet for this page
import './LoginSignup.css';

// Import React's useState hook for storing component state
import { useState } from "react";

// Export this component so it can be used in other files
export default function LoginSignup() {

    // State variable for the username entered in the login form
    const [loginUsername, setLoginUsername] = useState("");

    // State variable for the password entered in the login form
    const [loginPassword, setLoginPassword] = useState("");

    // Runs when the Login button is clicked
    // Currently just prints the entered username and password to the console
    const handleLogin = () => {
        console.log(loginUsername, loginPassword);
    };

    // Placeholder function for the Sign-up button
    // This will eventually contain the sign-up logic
    const handleSignin = () => {};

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
                        <form method="get" id="loginForm">

                            {/* Username input */}
                            <div id="loginUsernameRow">
                                <label id="loginUsernameLabel">
                                    Username:
                                </label>

                                <input
                                    type="text"
                                    id="loginUsernameInput"

                                    // Controlled input value
                                    value={loginUsername}

                                    // Update the username state whenever the user types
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

                                    // Controlled input value
                                    value={loginPassword}

                                    // Update the password state whenever the user types
                                    onChange={(e) =>
                                        setLoginPassword(e.target.value)
                                    }
                                />
                            </div>

                            {/* Login button */}
                            <div id="loginButtonRow">
                                <button
                                    type="button"

                                    // Prevents form submission
                                    id="loginButton"

                                    // Calls handleLogin() when clicked
                                    onClick={handleLogin}
                                >
                                    Button
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* ---------------- Signup Section ---------------- */}
                    <div className="gjs-grid-column" id="signupColumn">

                        {/* Signup heading */}
                        <div id="signupHeader">
                            <b><u>Sign-in</u></b>
                        </div>

                        {/* Signup form */}
                        <form method="get" id="signupForm">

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
                        </form>

                        {/* Signup button */}
                        <div id="signupButtonRow">
                            <button
                                type="button"

                                // Calls the placeholder signup function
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