<script setup>
    import AppointmentApi from '@/api/AppointmentApi';
    import { onMounted } from 'vue';
    import {useRoute, useRouter} from 'vue-router'
    import { useAppointmentsStore } from '@/stores/appointments';

    const appointments = useAppointmentsStore()
    const route = useRoute()
    const router = useRouter()

    const {id} = route.params

    onMounted(async ()=> {
        try {
            const {data} = await AppointmentApi.getById(id)
            appointments.setSelectedAppointment(data)
            
            
        } catch (error) {
            router.push({name: 'my-appointments'})
            
        }
    })
</script>

<template>
    <nav class="my-5 flex gap-3">
        <RouterLink :to="{name: 'edit-appointment'}" 
        class="flex-1 text-center p-3 uppercase font-extrabold hover:bg-sky-600 hover:text-white transition-colors"
        :class="route.name === 'edit-appointment' ? 'bg-sky-600 text-white' : ' bg-white text-sky-600' "
        >
            Servicios
        </RouterLink>
        <RouterLink :to="{name: 'edit-appointment-details'}" 
        class="flex-1 text-center p-3 uppercase font-extrabold hover:bg-sky-600 hover:text-white transition-colors"
        :class="route.name === 'edit-appointment-details' ? 'bg-sky-600 text-white' : ' bg-white text-sky-600' "
        >
            Cita y resumen
        </RouterLink>
    </nav>
    <div class="space-y-5">
        <RouterView />
    </div>
    
</template>