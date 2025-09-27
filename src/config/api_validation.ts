import { Request, Response, NextFunction } from "express";
import _ from "lodash";
import { CONSTANT } from "./constant";
import { validationResult } from "express-validator";
export const userValidationChecking = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let response: {
    status: boolean;
    msg: string;
    res: null;
    errors?: any;
  } = {
    status: false,
    msg: "Something went wrong.",
    res: null,
  };
  let errorFormatter = ({
    location,
    msg,
    param,
    value,
    nestedErrors,
  }: {
    location?: string;
    msg: string;
    param?: string;
    value?: any;
    nestedErrors?: any;
  }) => {
    return `${msg}`;
  };
  let errors = await validationResult(req).formatWith(errorFormatter);
  if (!errors.isEmpty()) {
    response.errors = errors.array();
    response.msg = response.errors[0];
    $jsonResponse(res, response, CONSTANT.RESPONSE_VALIDATION_ERROR);
  } else {
    next();
  }
};
