export function validate(inputs){

    for(let input of inputs){

        if(input.value.trim()===""){

            return{

                success:false,

                message:input.previousElementSibling.innerText+" را وارد کنید",

                input:input

            };

        }

    }

    return{

        success:true

    };

}