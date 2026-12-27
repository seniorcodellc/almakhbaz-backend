import BakeryController from "../controller/bakeryController.js";
import BakeryRepo from "../repo/bakeryOwnerRepo.js";
import { NextFunction, Request, Response, Router } from "express";
import { uploadSingleImageAndDoIMageProcessing } from "../../../../presentation/middlewares/imageProcessingMiddleware.js";
{ uploadSingleImageAndDoIMageProcessing }
import { bakeryLoginValidation, bakerySignupValidation, verifyOtpValidation } from "../validations/bakeryValidation.js";
import asyncHandler from "express-async-handler";
import { printGreen } from "../../../../shared/utils/printColors.js";
const bakeryRouter = Router({ mergeParams: true });
const bakeryRepo = new BakeryRepo();
const bakeryController = new BakeryController(bakeryRepo);

bakeryRouter.post("/signup", asyncHandler((req: Request, res: Response, next: NextFunction) => {
    printGreen("post", "Bakery signup route called");
    //   printGreen("body", JSON.stringify(req.body));
    return next();
}), uploadSingleImageAndDoIMageProcessing('bakeryImage', 'public/images/bakeries'), bakerySignupValidation, bakeryController.signUp);
bakeryRouter.post("/verify-otp", asyncHandler((req: Request, res: Response, next: NextFunction) => {
    printGreen("post", "Bakery verify OTP route called");
    return next();
}), verifyOtpValidation, bakeryController.verifyOtp);
bakeryRouter.post("/login", asyncHandler((req: Request, res: Response, next: NextFunction) => {
    printGreen("post", "Bakery login route called");
    return next();
}), bakeryLoginValidation, bakeryController.login);
export default bakeryRouter;