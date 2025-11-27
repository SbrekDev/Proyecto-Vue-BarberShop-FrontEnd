<script setup>
    import {useRoute} from 'vue-router'
    import { useAppointmentsStore } from '@/stores/appointments';
import { onMounted } from 'vue';
    const route = useRoute()
    const appointments = useAppointmentsStore()

    onMounted(()=>{
        appointments.clearAppointmentData()
    })
</script>

<template>
    <nav class="my-5 flex gap-3">
        <RouterLink :to="{name: 'new-appointment'}" 
        class="flex-1 text-center p-3 uppercase font-extrabold hover:bg-sky-600 hover:text-white transition-colors"
        :class="route.name === 'new-appointment' ? 'bg-sky-600 text-white' : ' bg-white text-sky-600' "
        >
            Servicios
        </RouterLink>
        <RouterLink :to="{name: 'appointment-details'}" 
        class="flex-1 text-center p-3 uppercase font-extrabold hover:bg-sky-600 hover:text-white transition-colors"
        :class="route.name === 'appointment-details' ? 'bg-sky-600 text-white' : ' bg-white text-sky-600' "
        >
            Cita y resumen
        </RouterLink>
    </nav>
    <div class="space-y-5">
        <RouterView />
    </div>
    
</template>