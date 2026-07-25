import './LoginSignup.css'
import { useState } from "react";


export default function LoginSignup() {
	const [loginUsername, setLoginUsername] = useState("");
	const [loginPassword, setLoginPassword] = useState("");

	const handleLogin =()=>{console.log(loginUsername,loginPassword)};
	const handleSignin=()=>{};



  return (
    <>
      <h1 id="welcomeTitle">Welcome to &lt;app&gt;</h1>
      <div id="authContainer">
        <div className="gjs-grid-row" id="authGrid">

          <div className="gjs-grid-column" id="loginColumn">
            <div id="loginHeader"><b><u id="loginHeaderText">Log-in</u></b></div>

            <form method="get" id="loginForm">
              <div id="loginUsernameRow">
                <label id="loginUsernameLabel">Username: </label>
                <input
                	type="text"
                	id="loginUsernameInput"
                	value={loginUsername}
                	onChange={(e) => setLoginUsername(e.target.value)} />
              </div>

              <div id="loginPasswordRow">
                <label id="loginPasswordLabel">Password: </label>
                <input
                	type="password"
                	id="loginPasswordInput"
                	value={loginPassword}
                	onChange={(e) => setLoginPassword(e.target.value)} />
              </div>

              <div id="loginButtonRow">
                <button type="button" id="loginButton" onClick={handleLogin}>Button</button>
              </div>
            </form>

          </div>

          <div className="gjs-grid-column" id="signupColumn">
            <div id="signupHeader"><b><u>Sign-in</u></b></div>

            <form method="get" id="signupForm">
              <div id="signupUsernameRow">
                <label id="signupUsernameLabel">Username: </label>
                <input type="text" id="signupUsernameInput" />
              </div>

              <div id="signupEmailRow">
                <label id="signupEmailLabel">Email: </label>
                <input type="email" id="signupEmailInput" />
              </div>
              <div id="signupPasswordRow">
                <label id="signupPasswordLabel">Password: </label>
                <input type="password" id="signupPasswordInput" />
              </div>
            </form>

            <div id="signupButtonRow">
              <button type="button" id="signupButton" onClick={handleSignin}>Button</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
