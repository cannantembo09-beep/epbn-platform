import { createApp } from "./app.js";
import { getPort } from "./config.js";

const port = getPort();
const app = createApp();

app.listen(port, "0.0.0.0", () => {
  console.log(`EPBN API listening on port ${port}`);
});
