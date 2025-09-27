"use strict";

import { Request, Response, NextFunction } from "express";
import { CONSTANT } from "../config/constant";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  $jsonResponse(
    res,
    {
      status: false,
      msg: err.message || "Internal Server Error",
      url: req.originalUrl,
      stack:
        process.env.NODE_ENV === "development" ||
        process.env.NODE_ENV === "local"
          ? err.stack
          : undefined,
    },
    err.status || CONSTANT.RESPONSE_SERVER_ERROR
  );
}
