import {ref} from 'vue';

export function usePost() {
    const result = ref([]);
    const loading= ref(false);
    const error=ref(null);

async function loadData(){
    loading.value = true;
    error.value=null;

    try{
        const res= await fetch('https://jsonplaceholder.typicode.com/posts')
        const data= await res.json()
        console.log(data);
        result.value=data.slice(0,5);}
    catch(e){
        error.value="Помилка"
    }finally{
        loading.value = false;

    }
}
return{result,loading,error,loadData}
}