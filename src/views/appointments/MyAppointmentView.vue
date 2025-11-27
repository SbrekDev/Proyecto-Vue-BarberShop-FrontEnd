<script setup>
import { useUserStore } from '@/stores/user';
import Appointment from '@/components/Appointment.vue';

const user = useUserStore()
</script>

<template>
    <h2 class="text-4xl font-extrabold text-white mt-10">Mis CItas</h2>
    <p class="text-white text-lg mt-5">A continuación podrás administrar tus próximas citas</p>

    <p v-if="user.loading" class="text-center text-white text-2xl">Cargando...</p>

    <div v-else>
        <p v-if="user.noappointments" class="text-center text-white text-2xl">No tienes turnos pendientes</p>

        <div v-else class="grid grid-cols-1 gap-5 mt-10">
            <Appointment 
                v-for="appointment in user.userAppointments"
                :key="appointment._id"
                :appointment="appointment"
            />
        </div>
    </div>
</template>