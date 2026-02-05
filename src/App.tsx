import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./Auth/LoginPage";

import OAuthSuccess from "./Pages/OAuthSuccess";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />}>
            <Route path="/oauth-success" element={<OAuthSuccess />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
