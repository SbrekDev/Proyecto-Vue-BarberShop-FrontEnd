<script setup>
    import AuthApi from '@/api/AuthApi';
import { inject } from 'vue';
import { useRouter } from 'vue-router';

    const toast = inject('toast')
    const router = useRouter()

    const handleSubmit = async (formdata)=> {
        try {
            const {data: {token}} = await AuthApi.login(formdata)
            localStorage.setItem('AUTH_TOKEN', token)
            
            router.push({name: 'my-appointments'})
        } catch (error) {
           toast.open({
            message: error.response.data.msg,
            type: 'error'
           })
            
        }
    }
</script>

<template>
    <h1 class="text-6xl font-extrabold text-white text-center mt-10">Iniciar Sesión</h1>
    <p class="text-2xl text-white text-center my-5">en BarberShop</p>

    <FormKit type="form" :actions="false" incomplete-message="Revisa todos los campos" @submit="handleSubmit" id="loginForm">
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
            placeholder="Tu Contraseña"
            validation="required"
            :validation-messages="{
                required: 'La contraseña es obligatoria',
            }"
        />
 
        <FormKit type="submit">Iniciar Sesión</FormKit>
    </FormKit>    
</template>