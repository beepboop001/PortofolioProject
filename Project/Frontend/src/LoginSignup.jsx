// Import the stylesheet for this page
import './LoginSignup.css';
import './Navbar.jsx';
import { useNavigate } from "react-router-dom";


// Import React's useState hook for storing component state
import { useState } from "react";

// Export this component so it can be used in other files
export default function LoginSignup() {

    const navigate = useNavigate();

    // Store the email, username & password entered in both forms
    const [loginUsername, setLoginUsername] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [signinUsername, setSigninUsername] = useState("");
    const [signinPassword, setSigninPassword] = useState("");
    const [signinEmail, setSigninEmail] = useState("");
    const [OTP, setOTP] = useState("");
    const username = localStorage.getItem("username");

    // Runs when the Login button is clicked
    // sends the username and password to backend for authentication
    const handleLogin = async () => {
        console.log("LOGIN CLICKED");


        try {
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: loginUsername,
                    password: loginPassword,
                    otp: OTP
                }),
            });

            console.log("FETCH SENT", res);
            const data = await res.json();
            console.log("Flask response:", data);
            //if login succceeds redirect to home page
            if (data.success) {
                localStorage.removeItem("firstTime");
                navigate("/home");
            }


        } catch (err) {
            console.log("FETCH ERROR:", err);
        }
    };


    // runs when Signin button is clicked
    // sends username and password to backend to create new user
    const handleSignin = async () => {
        try {

            const res = await fetch("http://localhost:5000/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: signinUsername,
                    password: signinPassword,
                    email: signinEmail
                }),
            });

            const data = await res.json();
            console.log("Signup response:", data);

            // if signup succeeds redirect to home page
            if (data.success) {
                //set username to generate qr code
                localStorage.setItem("username", signinUsername);
                //tell home page to show qr only to new users
                localStorage.setItem("firstTime", "true");
                navigate("/home");
            }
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
                            <div className="Rows">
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
                            <div className="Rows">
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
                            <div className="Rows">
                                <label>OTP: </label>
                                <input
                                    type="OTP"
                                    className="Inputs"
                                    value={OTP}
                                    onChange={(e) =>
                                        setOTP(e.target.value)
                                    }
                                />
                            </div>

                            {/* Login button */}
                            <div className="Rows">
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
                            <div className="Rows">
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
                            <div className="Rows">
                                <label id="signupEmailLabel">
                                    Email:
                                </label>
                                <input
                                    type="email"
                                    className='Inputs'
                                    value={signinEmail}
                                    onChange={(e) =>
                                        setSigninEmail(e.target.value)}
                                />
                            </div>

                            {/* Password input (currently uncontrolled) */}
                            <div className="Rows">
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
                        <div className="Rows">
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