"use strict";
import { CONSTANT } from "../config/constant";
import { Response } from "express";

// Extend global type to include $jsonResponse
declare global {
  var $jsonResponse: (
    res: Response,
    response: { [key: string]: any },
    status?: number
  ) => Response;
}

global.$jsonResponse = (
  res: Response,
  response: { [key: string]: any },
  status?: number
) => {
  let statusCode: number = status || CONSTANT.RESPONSE_OK;
  res.status(statusCode);
  return res.json(response);
};
