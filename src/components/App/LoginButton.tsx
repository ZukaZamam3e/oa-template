//import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@mui/material";

export const LoginButton = () => {
  //const { loginWithRedirect } = useAuth0();

  const onClick = () => {
    //loginWithRedirect();
  };

  return <Button onClick={() => onClick()}>Log In</Button>;
};
