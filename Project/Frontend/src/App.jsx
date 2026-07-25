import StudioEditor from '@grapesjs/studio-sdk/react';
import '@grapesjs/studio-sdk/style';
import './App.css';

export default function App() {

  const exportCode = () => {
  const editor = window.editor;
  if (!editor) return;

  const page = editor.Pages.getSelected();

  const html = editor.getHtml({ page });
  const css = editor.getCss({ page });

  console.log("HTML:", html);
  console.log("CSS:", css);
};
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>
      <style>{`body { margin: 0 }`}</style>

      {/* Your export button */}
      <button onClick={exportCode}>
        Export Code
      </button>
      <div style={{ textAlign: "center" }}>
      <h1 id="Title">Welcome to &lt;app&gt;</h1>
      </div>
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

      <StudioEditor
        style={{ flexGrow: 1 }}
        options={{
          onReady: editor => (window.editor = editor),
          gjsOptions: { storageManager: false },
          licenseKey: 'YOUR_LICENSE_KEY',
          project: {
            type: 'web',
            default: {
              pages: [
                { name: 'Home', component: '<h1>Home page</h1>' },
                { name: 'About', component: '<h1>About page</h1>' },
                { name: 'Contact', component: '<h1>Contact page</h1>' },
              ]
            },
          }
        }}
      />
    </div>
  );
}
