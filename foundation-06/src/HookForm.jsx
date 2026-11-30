import React,{useState} from 'react'
import { useForm } from "react-hook-form"

const ROLES = ["Frontend","Backend","AI engineer"]


const HookForm = () => {

    const {
      register,
      handleSubmit,
      formState:{errors , isSubmitSuccessful , isSubmitting},
      getValues
    } = useForm({defaultValues:{name:"hitesh"},mode:"onTouched"});

    function submit(){
      return new Promise((res) => console.log("submitted",data));
    }

    if(isSubmitSuccessful){
      return (
        <div>
          <h1>Form Submitted Successfully</h1>
        </div>
      );
    }
  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <label>Full Name 

          <input {...register('name',{required:'name is required'})}/>

          {errors.name && <span>{errors.name.message}</span>}
        </label>

        <label>
          Email 
          <input {...register('email',{required:'Email is required'})}/>

          {errors.email && <span>{errors.email.message}</span>}
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default HookForm