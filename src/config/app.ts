("use strict");
/**
 * Single entry point to overall application
 * main files load here
 */

import express, { Request, Response, NextFunction } from "express";
import { CONSTANT } from "../config/constant";
import bodyParser from "body-parser";
import fs from "fs";
import https from "https";
import moment from "moment";
import { HttpsOptions } from "../interface/configInterface";
import router from "../routes";
import cors from "cors";
import connectToDatabase from "../config/dbConnection";
import { errorHandler } from "../middlewares/errorHandler";
import helmet from "helmet";

// mongodb database connection
connectToDatabase();
const app = express();
app.use(cors());
app.use(helmet());

// for parsing application/json
app.use(bodyParser.json());
// for parsing application/x-www-form-urlencoded
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

app.use("/", router);

app.use((req: Request, res: Response, next: NextFunction) => {
  $jsonResponse(
    res,
    {
      status: false,
      msg: "Page not found",
      url: req.originalUrl,
    },
    CONSTANT.RESPONSE_NOT_FOUND
  );
});
app.use(errorHandler);
const port: number = parseInt(process.env.PORT as string);
const host: string = process.env.HOST || "0.0.0.0";
const isHttps: boolean = Boolean(process.env.HTTPS);
if (isHttps) {
  const options: HttpsOptions = {
    key: fs.readFileSync("./key.pem", "utf8"),
    cert: fs.readFileSync("./server.crt", "utf8"),
  };
  https.createServer(options, app).listen(port, host, listen_callback);
} else {
  app.listen(port, host, listen_callback);
}

export default app;

function listen_callback() {
  try {
    let host = process.env.HOST;
    let port = process.env.PORT;
    console.log(
      `Time: ${moment().format("LLLL")} App listening at http://${host}:${port}`
    );
  } catch (err) {
    throw new Error("Something went wrong! " + err);
  }
}
