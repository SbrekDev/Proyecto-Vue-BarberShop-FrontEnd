<script setup>

import AuthApi from '@/api/AuthApi';
import { reset } from '@formkit/core';
import { inject } from 'vue';

const toast = inject('toast')

const handleSubmit = async ({email}) => {
    try {
        const {data} = await AuthApi.forgotPassword({email})
        toast.open({message : data.msg, type: 'success'});
        reset('forgotPassword')
    } catch (error) {
        toast.open({message : error.response.data.msg, type: 'error'});
    }
}

</script>

<template>

    <h1 class="text-6xl font-extrabold text-white text-center mt-10">Olvidé mi Contraseña</h1>
    <p class="text-2xl text-white text-center my-5">Recuperar acceso</p>

       <FormKit type="form" :actions="false" incomplete-message="Revisa todos los campos" @submit="handleSubmit" id="forgotPassword">
            <FormKit 
                type="email" 
                label="Email" 
                name="email" 
                placeholder="Tu Email"
                validation="required|email"
                :validation-messages="{
                    required: 'El email es obligatorio',
                    email: 'Email no válido'
                }"
            />

            <FormKit type="submit">Enviar Instrucciones</FormKit>
       </FormKit>
</template>