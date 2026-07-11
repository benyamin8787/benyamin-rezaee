import { form, getInputs, showMessage, focusInput } from "../view/loginView.js";
import { validate } from "../model/loginModel.js";

export function init(){

    form.addEventListener("submit",function(e){

        e.preventDefault();

        const inputs = getInputs();

        const result = validate(inputs);

        if(!result.success){

            showMessage(result.message);

            focusInput(result.input);

            return;

        }

        showMessage("ورود با موفقیت انجام شد.");

        // form.submit();

    });

}