<script setup>
import AuthApi from '@/api/AuthApi';
import { reset } from '@formkit/vue';
import { inject } from 'vue';

const toast = inject('toast')


const handleSubmit = async ({password_confirm, ...formdata})=> {
    try {
        const {data} = await AuthApi.register(formdata)
        toast.open({
            message: data.msg,
            type: 'success'
        })
        reset('registerForm')
    } catch (error) {
        toast.open({
            message: error.response.data.msg,
            type: 'error'
        })
    }
}

</script>

<template>
    <h1 class="text-6xl font-extrabold text-white text-center mt-10">Crear Cuenta</h1>
    <p class="text-2xl text-white text-center my-5">en BarberShop</p>

    <FormKit type="form" :actions="false" incomplete-message="Revisa todos los campos" @submit="handleSubmit" id="registerForm">
        <FormKit 
            type="text" 
            label="Nombre" 
            name="name" 
            placeholder="Tu Nombre"
            validation="required"
            :validation-messages="{
                required: 'El nombre es obligatorio'
            }"
        />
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
        <FormKit 
            type="password" 
            label="Contaseña" 
            name="password" 
            placeholder="Tu Contraseña - Mínimo 8 caracteres"
            validation="required|length:8"
            :validation-messages="{
                required: 'La contraseña es obligatoria',
                length: 'Debe contener al menos 8 caracteres'
            }"
        />
        <FormKit 
            type="password" 
            label="Repetir Contaseña" 
            name="password_confirm" 
            placeholder="Repite tu contraseña"
            validation="required|confirm"
            :validation-messages="{
                required: 'La contraseña es obligatoria',
                confirm: 'Las contraseñas deben coincidir'
            }"
        />

        <FormKit type="submit">Crear Cuenta</FormKit>
    </FormKit>
</template>