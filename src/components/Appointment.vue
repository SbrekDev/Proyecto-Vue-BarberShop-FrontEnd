<script setup>
import { formatCurrency } from '@/helpers';
import { displayDate } from '@/helpers/date';
import { useAppointmentsStore } from '@/stores/appointments';

    const appointments = useAppointmentsStore()
    defineProps({
        appointment: {
            type: Object
        }
    })
</script>

<template>
    <div class="bg-white p-5 space-y-3 rounded-lg">
        <p class="text-sky-600 font-black">Fecha: <span class="font-bold text-gray-600">{{ displayDate(appointment.date) }}</span></p>
        <p class="text-sky-600 font-black">Hora: <span class="font-bold text-gray-600">{{ appointment.time }} horas.</span></p>
        <p class="text-sky-600 font-black text-lg">Servicios solicitados</p>
        <div v-for="service in appointment.services">
            <p>{{ service.name }}</p>
            <p class="font-black text-2xl text-sky-600">{{ formatCurrency(service.price) }}</p>
        </div>

        <p class="text-2xl font-black text-right">Total a Pagar: <span class="text-sky-600">{{ formatCurrency(appointment.totalAmount) }}</span></p>

        <div class="flex gap-2 items-center">
            <RouterLink :to="{name: 'edit-appointment', params: {id: appointment._id} }" class="bg-slate-600 hover:bg-slate-700 rounded-lg p-3 text-white uppercase font-black flex-1 md:flex-none">
                Editar Turno
            </RouterLink>
            <button class="bg-red-600 hover:bg-red-700 rounded-lg p-3 text-white uppercase font-black flex-1 md:flex-none" @click="appointments.cancelAppointment(appointment._id)">
                Cancelar Turno
            </button>
        </div>
    </div>
</template>