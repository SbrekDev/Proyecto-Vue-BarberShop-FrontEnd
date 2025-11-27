<script setup>
    import { useUserStore } from '@/stores/user';
    import AdminAppointment from '@/components/AdminAppointment.vue';
    const user = useUserStore()

    

</script>

<template>
    <p class="text-white text-lg mt-5">A continuación podrás administrar los próximos turnos</p>

    <p v-if="user.loading" class="text-white text-2xl text-center mt-5">Cargando...</p>

    <div>
        <p v-if="user.noappointments" class="text-white text-2xl text-center mt-5">No tienes próximos turnos</p>

        <div v-else class="grid grid-cols-1 gap-5 mt-10">
            <AdminAppointment 
                v-for="appointment in user.userAppointments"
                :key="appointment._id"
                :appointment="appointment"
            />
        </div>

    </div>
</template>