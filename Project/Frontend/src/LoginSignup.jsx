import './LoginSignup.css'

export default function LoginSignup() {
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
                <input type="text" id="loginUsernameInput" />
              </div>

              <div id="loginPasswordRow">
                <label id="loginPasswordLabel">Password: </label>
                <input type="email" id="loginPasswordInput" />
              </div>

              <div id="loginButtonRow">
                <button type="button" id="loginButton">Button</button>
              </div>
            </form>

            <form method="get" id="loginExtraForm1">
              <div id="loginExtraDiv1"></div>
            </form>

            <form method="get" id="loginExtraForm2"></form>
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

              <div id="signupExtraDiv"></div>
            </form>

            <div id="signupButtonRow">
              <button type="button" id="signupButton">Button</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
