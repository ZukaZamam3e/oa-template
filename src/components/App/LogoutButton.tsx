//import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@mui/material";

export const LogoutButton = () => {
  //const { logout } = useAuth0();

  const onClick = () => {
    //logout({ logoutParams: { returnTo: window.location.origin } });
  };

  return <Button onClick={() => onClick()}>Log Out</Button>;
};
