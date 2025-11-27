<script setup>

import AuthApi from '@/api/AuthApi';
import { inject, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()
const toast = inject('toast')
const route = useRoute()
const {token} = route.params

const validToken = ref(false)

onMounted(async ()=> {
    try {
        const {data} =await AuthApi.verifyPasswordResetToken(token)
        validToken.value = true
        
    } catch (error) {
        toast.open({
            message: error.response.data.msg,
            type: 'error'
        })
    }
})

const handleSubmit = async({password}) => {
    try {
        const {data} = await AuthApi.updatePassword(token, {password})
         toast.open({
            message: data.msg,
            type: 'success'
        })
        setTimeout(() => {
            router.push({name: 'login'})
        }, 2000);
    } catch (error) {
        toast.open({
            message: error.response.data.msg,
            type: 'error'
        })
    }
}


</script>

<template>
    <div v-if="validToken">
        <h1 class="text-6xl font-extrabold text-white text-center mt-10">Nueva Contraseña</h1>
        <p class="text-2xl text-white text-center my-5">Recuperar acceso</p>

        <FormKit type="form" :actions="false" incomplete-message="Revisa todos los campos" @submit="handleSubmit" id="newPasswordForm">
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

                <FormKit type="submit">Guardar Cambios</FormKit>
        </FormKit>
    </div>

    <p v-else class="text-center text-2xl text-white font-black">Token no válido</p>

</template>