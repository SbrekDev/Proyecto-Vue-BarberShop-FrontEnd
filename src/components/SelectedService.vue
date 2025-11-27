<script setup>
import { formatCurrency } from '@/helpers';
import { useAppointmentsStore } from '@/stores/appointments';

const appointments = useAppointmentsStore()
defineProps({
    service: {
        type:Object
    }
})
</script>

<template>
    <div class="border border-gray-600 rounded-lg p-5 flex justify-between items-center">
        <div>
            <p class="text-2xl text-white font-extrabold">{{ service.name }}</p>
            <p class="text-3xl text-sky-600 font-black">{{ formatCurrency(service.price) }}</p>
        </div>

        <button 
        type="button"
        class="bg-red-500 inline-flex rounded-md items-center p-2 text-white font-bold shadow-sm hover:bg-red-600 transition-colors"
        @click="appointments.onServiceSelected(service)"
        >Eliminar</button>
    </div>
</template>