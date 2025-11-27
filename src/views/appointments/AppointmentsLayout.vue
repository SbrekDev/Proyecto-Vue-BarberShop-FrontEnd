<script setup>
import { useUserStore } from '@/stores/user';



const user = useUserStore()
</script>

<template>
    <div class="flex justify-between">
        <h1 class="text-2xl lg:text-6xl font-black text-white">Barbershop</h1>
        <div class="flex flex-col space-y-5">
            <div class="flex gap-2 items-center">
                <p class="text-white text-right">Hola: {{ user.getUsername }}</p>
                <button class="bg-red-600 hover:bg-red-600 text-white uppercase font-bold rounded-lg p-2" type="button" @click="user.logout">Cerrar Sesión</button>
            </div>

            <nav class="flex gap-2 items-center justify-end">
                <RouterLink :to="{name: 'my-appointments'}" class="p-3 text-gray-200 uppercase font-black rounded-lg" >Mis Citas</RouterLink>

                <RouterLink class="p-3 text-gray-200 uppercase font-black rounded-lg bg-sky-600" :to="{name: 'new-appointment'}">
                    Nueva Cita
                </RouterLink>
            </nav>
        </div>
    </div>

    <main>
        <RouterView />
    </main>
</template>