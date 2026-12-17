import app from "./app.js";
import { base, port, connect } from "./db.js";
import { log } from "./api.js";
await connect();
app.listen(port, "127.0.0.1", () => log.info(base));
