import AppointmentApi from "@/api/AppointmentApi.js";
import AuthApi from "@/api/AuthApi";
import { defineStore } from "pinia";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";


export const useUserStore = defineStore('user', ()=> {

    const router = useRouter()
    const user = ref({})
    const userAppointments = ref([])
    const loading = ref(true)

    onMounted(async()=> {
        try {
            const {data} = await AuthApi.auth()
            user.value = data
            await getUserAppointments()
        } catch (error) {
            console.log(error);
        } finally {
            loading.value = false
        }
    })

    async function getUserAppointments(){
        const {data} = await AppointmentApi.getUserAppointments(user.value._id)
        userAppointments.value = data      
    }

    function logout(){
        localStorage.removeItem('AUTH_TOKEN')
        user.value = {}
        router.push({name: 'login'})
    }

    const getUsername = computed(() => user.value?.name ? user.value?.name : '')

    const noappointments = computed(()=> userAppointments.value.length === 0)


    return{
        user,
        getUsername,
        logout,
        userAppointments,
        noappointments,
        loading,
        getUserAppointments
    }
})