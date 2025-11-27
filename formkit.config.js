import { generateClasses } from "@formkit/themes"


const config = {
    config: {
        classes: generateClasses({
            global: {
                wrapper: 'space-y-2 mb-3',
                message: 'bg-red-500 text-white text-center font-bold uppercase p-2 my-5',
                label: 'block mb-1 font-bold text-lg text-white',
                input: 'w-full p-3 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400'
            }, 
            submit: {
                input: '$reset bg-sky-500 hover:bg-sky-600 rounded-lg text-white p-3 mt-10 w-full font-bold'
            }
        })
    }
}

export default config