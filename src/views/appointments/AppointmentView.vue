<script setup>
import SelectedService from "@/components/SelectedService.vue";
import { formatCurrency } from "@/helpers";
import { useAppointmentsStore } from "@/stores/appointments.js";
import { ref } from "vue";
import VTD from "vue-tailwind-datepicker";

const appointments = useAppointmentsStore();
const formatter = ref({
    date: "DD/MM/YYYY",
    month: "MMM",
});
const disableDate = (date)=> {
    const today = new Date()
    return date < today || date.getMonth() > today.getMonth() + 1 || [0,6].includes(date.getDay())
}

</script>

<template>
    <h2 class="text-4xl font-extrabold text-white mt-10">Detalles y Resumen</h2>
    <p class="text-white text-lg mt-5">
        Verifica la informacion y confirmá tu turno
    </p>
    
    <h3 class="text-3xl font-extrabold text-white">Servicios</h3>
    <p
    v-if="appointments.noServicesSelected"
    class="text-white text-2xl text-center"
    >
    No hay servicios seleccionados
</p>
<div class="grid gap-5" v-else>
    <SelectedService
    v-for="service in appointments.services"
    :key="service._id"
    :service="service"
    />
    
    <p class="text-right text-white font-bold text-2xl">
        Total a pagar:
        <span class="text-sky-500 font-black">{{
            formatCurrency(appointments.totalAmount)
        }}</span>
    </p>
</div>

<div class="space-y-8" v-if="!appointments.noServicesSelected">
    <h3 class="text-3xl font-extrabold text-white">Fecha y Hora</h3>
    <div class="lg:flex gap-5 items-start">
        <div class="w-full lg:w-96 bg-white flex justify-center rounded-lg">
            <VTD
                :disable-date="disableDate"
                disable-in-range
                i18n="es-mx"
                as-single
                no-input
                :formatter="formatter"
                v-model="appointments.date"  
            />
        </div>
        <div v-if="appointments.isDateSelected" class="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-5 mt-5 lg:mt-0">
            <button 
            v-for="hour in appointments.hours" 
            class="block text-sky-500 rounded-lg text-xl p-3  font-black disabled:opacity-25"
            :class="appointments.time === hour ? 'bg-sky-500 text-white' : 'bg-white'"
            @click="appointments.time = hour"
            :disabled="appointments.disabledTime(hour) ? true : false"
            >
                {{ hour }}
            </button>
        </div>
    </div>
    <div v-if="appointments.isVaildReservation" class="flex justify-end">
        <button @click="appointments.saveAppointment" class="w-full md:w-auto bg-sky-600 p-3 rounded-lg font-black text-white">Confirmar Turno</button>
    </div>
</div>
</template>
