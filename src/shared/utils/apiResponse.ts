import { Response } from "express";
import  STATUS_CODES  from "../constants/statusCodes.js"; // adjust to your path
import { formatJson } from "./formatJson.js"; // adjust to your path
import listType from "../constants/types.js";

interface SuccessOptions<T> {
    data?: T;
    message: string;
    status: boolean;
    code?: number;
}

export function sendSuccess<T>(
    res: Response,
    { data, message, status, code = STATUS_CODES.OK }: SuccessOptions<T>
) {
    return res.status(code).json(data !== undefined ? formatJson({
            data: data,
            message: message,
            status: status,
        }) : formatJson({
            message: message,
            status: status,
        }));
}

export function sendCreated<T>(
    res: Response,
    data: T,
    message = "Created successfully"
) {
    return sendSuccess<T>(res, {
        data: data,
        message: message,
        status: true,
        code: STATUS_CODES.CREATED,
    });
}
export function sendDeleted<T>(
    res: Response,
    message = "Deleted successfully"
) {
    return sendSuccess(res, {
        message: message,
        status: true,
        code: STATUS_CODES.OK,
    });
}
export function sendUpdated<T>(
    res: Response,
    data: T,        ) {
    return sendSuccess<T>(res, {
        data: data,
        message: "Updated successfully",
        status: true,
        code: STATUS_CODES.OK,
    });
}
export function getListSuccess<T>(
    res: Response,
    list: listType<T>,) {
    return sendSuccess(res, {
        data: {
            "list": list.data,
            "pagination": list.pagination
        },
        message: "List retrieved successfully",
        status: true,
        code: STATUS_CODES.OK,
    });
}