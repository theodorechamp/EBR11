import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config({
	path: fileURLToPath(new URL("../.env", import.meta.url)),
});

await import("./OPCUA_Server.js");
