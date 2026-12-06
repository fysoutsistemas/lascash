import { ref } from "vue";

const isEmEspera = ref<boolean>(false);

let intervalo: ReturnType<typeof setInterval> | null = null;

const pararTemporizador = (): void => {

  isEmEspera.value = false;

  if (intervalo !== null) {
    clearInterval(intervalo);
    intervalo = null;
  }

};

export const useTemporizador = () => {

  const iniciarTemporizador = (
    intervaloInMillis: number = 1000, 
    funcao: Function
  ): void => {

    if (!isEmEspera.value){

    }  

  }  

}  