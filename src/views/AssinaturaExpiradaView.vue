<template>
  <div class="flex flex-col w-full max-w-md mx-auto bg-white shadow-xl min-h-screen">
    <header class="w-full top-0 sticky z-50 bg-white">
      <div class="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <button 
          @click="redirectToLogin()"
          class="text-emerald-900 hover:bg-emerald-50 transition-colors p-2 
                 rounded-full active:opacity-80 scale-95 transition-all"
        >
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <div class="text-2xl font-black tracking-tight text-emerald-600">
          LarCa$h
        </div>
        <div class="w-10"></div>
      </div>
    </header>
    <main class="flex flex-col min-h-screen bg-white px-[30px] pt-[18px] pb-6">

      <div 
        class="flex flex-col items-center 
               gap-3.5 text-center mt-[18px]"
      >
        <span 
          class="w-[76px] h-[76px] rounded-full bg-amber-100 
                 text-amber-600 flex items-center justify-center"
        >
          <i class="pi pi-hourglass !text-[34px]"></i>
        </span>
        <h1 
          class="m-0 text-2xl font-extrabold 
                 text-gray-900 tracking-tight"
        >
          Seu período de teste chegou ao fim
        </h1>
        <p class="m-0 text-[15px] leading-relaxed text-slate-500 text-pretty">
          Que bom ter você com a gente! Para continuar organizando as compras 
          e o orçamento da sua família, renove sua assinatura.
        </p>
      </div>

      <div 
        class="mt-6 bg-slate-50 border-[1.5px] border-[#e6e9f0] 
               rounded-[18px] p-[18px] flex flex-col gap-3.5"
      >
        <div class="flex items-center justify-between gap-2.5">
          <div class="flex flex-col gap-px">
            <strong class="text-[15px] font-extrabold text-slate-800">
              Assinatura LarCa$h            
            </strong>
            <span class="text-[12.5px] text-slate-500">
              Renovação automática todo mês
            </span>
          </div>
          <Tag 
            rounded 
            value="Recorrente"             
            class="!bg-emerald-100 !text-lc-700 !text-[11px] !font-extrabold 
                   !uppercase !tracking-wider"
          >
          </Tag>
        </div>
        <ul class="m-0 p-0 list-none flex flex-col gap-[9px]">
          <li class="flex items-center gap-2.5 text-[13.5px] text-slate-600">
            <span 
              class="w-[22px] h-[22px] rounded-full bg-emerald-100 text-emerald-600 
                     flex items-center justify-center shrink-0"
            >
              <i class="pi pi-check !text-[11px] !font-black" aria-hidden="true"></i>
            </span>
            Pague uma vez e a renovação é automática
          </li>
          <li class="flex items-center gap-2.5 text-[13.5px] text-slate-600">
            <span 
              class="w-[22px] h-[22px] rounded-full bg-emerald-100 text-emerald-600 
                     flex items-center justify-center shrink-0"
            >
              <i class="pi pi-check !text-[11px] !font-black" aria-hidden="true"></i>
            </span>
            Pagamento via PIX copia e cola
          </li>
          <li class="flex items-center gap-2.5 text-[13.5px] text-slate-600">
            <span 
              class="w-[22px] h-[22px] rounded-full bg-emerald-100 text-emerald-600 
                     flex items-center justify-center shrink-0"
            >
              <i class="pi pi-check !text-[11px] !font-black" aria-hidden="true"></i>
            </span>
            Acesso liberado logo após a confirmação
          </li>
          <li class="flex items-center gap-2.5 text-[13.5px] text-slate-600">
            <span 
              class="w-[22px] h-[22px] rounded-full bg-emerald-100 text-emerald-600 
                     flex items-center justify-center shrink-0"
            >
              <i class="pi pi-check !text-[11px] !font-black" aria-hidden="true"></i>
            </span>
            Crie quantos usuários quiser
          </li>
        </ul>
        <div 
          class="flex items-center gap-2 bg-white border-[1.5px] border-dashed 
                 border-emerald-300 rounded-xl px-3 py-2.5 text-slate-500 text-center"
        >
          <i class="pi pi-lock !text-[13px]"></i>
          <span class="flex-1 min-w-0 text-[12.5px] font-semibold truncate">
            PIX copia e cola • {{ getPrecoDaAssinatura() }}/mês
          </span>
          
        </div>        
      </div>

      <div class="mt-[18px] flex flex-col gap-2">
        <label 
          for="cpf" 
          class="text-sm font-bold text-slate-800"
        >
          CPF do pagador
        </label>
        <InputText
          class="!w-full !rounded-xl !px-4 !py-[15px] !text-[15px] tracking-wide"
          v-model="cpfInformado"
          v-maska
          :invalid="isShowErro"
          name="cpf"
          data-maska="###.###.###-##"
          placeholder="000.000.000-00"
          @maska="onMaska"
        />
        <span 
          class="text-xs font-semibold" 
          :class="isShowErro ? 'text-red-700' : 'text-slate-500'"
        >
          {{ isShowErro ? msgErro : 'O PIX gerado fica vinculado a este CPF.' }}
        </span>
      </div>

      <Button 
        class="w-full border-none shadow-md hover:opacity-90 
               transition-all bg-vibrant-green mt-20"
        type="button"
        @click="abrirDialog()"
      >
        Assinar agora
        <span class="material-symbols-outlined">arrow_forward</span>
      </Button>

      <Dialog
        v-model:visible="isShowLink" 
        modal
        class="w-110"
      >
        <template #header>
          <h1 class="text-[19px] font-extrabold text-emerald-600">
            Pague com PIX
          </h1>
        </template>

        <div class="flex flex-col gap-3">
          <div class="flex items-baseline justify-center gap-1.5">
            <strong class="text-[26px] font-extrabold text-lc-600 text-emerald-600">
              {{ getPrecoDaAssinatura() }}
            </strong>
            <span class="text-[12.5px] font-bold text-slate-500">/ mês</span>
          </div>
          <div class="text-center text-[12.5px] text-slate-600 font-semibold">
            Vinculado ao CPF 
            <strong class="text-slate-800 tracking-wide">
              {{ cpfMascarado }}
            </strong>
          </div>
          <label class="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
            PIX copia e cola
          </label>
          <Textarea
            readonly 
            rows="5" 
            class="!w-full !resize-none !border-[1.5px] !border-dashed !border-emerald-300 
                   !bg-slate-50 !rounded-xl !font-mono !text-[11.5px] !leading-snug break-all"
            v-model="pixCopiaCola"       
          />
          <ol 
            class="m-0 pl-[18px] flex flex-col gap-1 text-[12.5px] 
                   text-slate-600 list-decimal"
          >
            <li>Toque em <strong>Copiar código</strong>.</li>
            <li>Abra o app ou internet banking do seu banco e escolha <strong>PIX copia e cola</strong>.</li>
            <li>Cole o código, confira o valor e confirme.</li>
          </ol>
        </div>

        <template #footer>
          <Button 
            type="button" 
            label="Copiar código"             
            class="w-full border-none shadow-md hover:opacity-90 
                   transition-all bg-vibrant-green"
            @click="copyLink"       
          >
            <i 
              class="pi pi-copy text-white" 
              style="font-size: 1.0rem; font-weight: 900;"
            >
            </i>
            <span class="ml-2">Copiar código</span>
          </Button>
        </template>
      </Dialog>  
      
      <p class="mt-3 mb-0 text-center text-[12.5px] text-slate-500">
        Geramos um código PIX copia e cola para você pagar no app do seu banco.
      </p>

      <footer class="flex flex-col items-center gap-2 w-full mt-auto">
        <p 
          class="font-['Inter'] text-xs font-medium text-slate-500  mt-10"
        >
          © 2026 LarCa$h • Sua Família, Seu Futuro
        </p>
      </footer>
      <GlobalLoading />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { vMaska } from 'maska/vue';
import { usePerfilStore } from '@/composables/usePerfilStore';
import { useSweetAlert2 } from '@/composables/useSweetAlert2';
import type { MaskaDetail } from 'maska';
import Assinatura from '@/dto/Assinatura';
import PixClient from '@/client/PixClient';
import StringUtil from '@/util/StringUtil';
import FamiliaClient from '@/client/FamiliaClient';
import DateUtil from '@/util/DateUtil';

const pixClient = new PixClient();

const familiaClient = new FamiliaClient();

const router = useRouter();

const perfilStore = usePerfilStore();

const alert = useSweetAlert2();

const { 
  getPrecoDaAssinatura,
  getIdDaFamilia,
  logout
} = perfilStore;

const isShowLink = ref<boolean>(false);

const isShowErro = ref<boolean>(false)

const msgErro = ref<string>("");

const cpfInformado = ref<string>("");  

const cpfMascarado = ref<string>("");

const pixCopiaCola = ref<string>("");

const isManterExecucao = ref<boolean>(true);

const intervalId = ref<number>(0); 
  
onUnmounted(() => {
  pararValidacao();
});

const abrirDialog = () => {

  if (cpfInformado.value.length > 0){

    isShowErro.value = false;            

    pixClient.gerarCopiaECola(cpfInformado.value).then((novoPixCopiaCola: string) => {      
      pixCopiaCola.value = novoPixCopiaCola;
      mascararCPF();
      pararValidacao();
      iniciarValidacao();
      isShowLink.value = true;
    });

  }else{
    isShowErro.value = true;
    msgErro.value = "Informe o CPF para gerar o PIX.";
  }

}

const mascararCPF = () => {
  cpfMascarado.value = StringUtil.substituirChars(cpfInformado.value, 0, 2, "*");
  cpfMascarado.value = StringUtil.substituirChars(cpfMascarado.value, 12, 13, "*");  
}

// Evento disparado pela biblioteca toda vez que o input muda
const onMaska = (event: CustomEvent<MaskaDetail>) => {
  cpfInformado.value = event.detail.unmasked;
  isShowErro.value = cpfInformado.value.length === 0;
}

const copyLink = async () => {
  
  await navigator.clipboard.writeText(pixCopiaCola.value);

  isShowLink.value = false;

  alert.showSuccess("Link copiado com sucesso");

}

const iniciarValidacao = () => {
  isManterExecucao.value = true;  
  validarPagto();
}

const pararValidacao = () => {
  isManterExecucao.value = false;
  clearInterval (intervalId.value); // Interrompe o intervalo
}

const validarPagto = () => {

  intervalId.value = setInterval (() => { 

      if (isManterExecucao.value){

        familiaClient.buscarAssinaturaPor(getIdDaFamilia())
          .then((assinatura: Assinatura) => {

            let acessoInMillis = assinatura.acessoAte?.getTime() ?? 0;

            let agoraInMillis = new Date().getTime();

            if (acessoInMillis > agoraInMillis){

              alert.showConfirmWithHTML(
                "Acesso Renovado!",
                `Acesso renovado até 
                <strong>${DateUtil.formatarData(assinatura.acessoAte ?? "")}</strong> 
                está ativa. Faça login para acessar.`,
                "Ir para o login",
                () => {                 
                  redirectToLogin(); 
                }
              );

            }

          });

      }else{
        clearInterval (intervalId.value); // Interrompe o intervalo
      }
 
  }, 10000); // Executa a cada 10000 milissegundos (10 segundos)

}

const redirectToLogin = () => {
  logout();
  router.push("/login");
}
</script>

<style lang="css" scoped>
.bg-vibrant-green {
  background: #10b981 !important;
  border-color: #10b981 !important;
}

.p-button {
  border-radius: 12px !important;
  padding: 12px !important;
  font-weight: 600 !important;
}
</style>