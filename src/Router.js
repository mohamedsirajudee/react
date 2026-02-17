import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import ForgotPassword from "./Forgotpassword";
import ResetPassword from "./ResetPassword";
import Login from "./Login";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/forgot-password" component={ForgotPassword} />
        <Route path="/reset-password/:uidb64/:token" component={ResetPassword} />
        <Route path="/login" component={Login} />
        {/* Other routes */}
      </Switch>
    </Router>
  );
}

export default App;
