import { Box } from "@mui/material";
import { OATab } from "../Common/OATab";
import { PageOneTab } from "./PageOne/PageOneTab";
import { PageTwoTab } from "./PageTwo/PageTwoTab";

export const HomePage = () => {
  const tabs = [
    { id: 0, label: "Page One", content: <PageOneTab /> },
    { id: 1, label: "Page Two", content: <PageTwoTab /> },
  ];
  return (
    <Box>
      <OATab tabs={tabs} />
    </Box>
  );
};
