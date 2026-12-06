import { usePerfilStore } from '@/composables/usePerfilStore';
import { createRouter, createWebHistory } from 'vue-router';
import type { RouteLocationNormalized, RouteRecordRaw } from 'vue-router';
import ConfigDeContaView from '@/views/ConfigDeContaView.vue';
import DespesaView from '@/views/DespesasView.vue';
import HomeView from '@/views/HomeView.vue';
import LoginView from '@/views/LoginView.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import NovaContaView from '@/views/NovaContaView.vue';
import GerenciarOrcamentoView from '@/views/GerenciarOrcamentoView.vue';
import ConfigDeCategoriaView from '@/views/ConfigDeCategoriaView.vue';
import NovoMembroView from '@/views/NovoMembroView.vue';
import PainelDeComprasView from '@/views/PainelDeComprasView.vue';
import ProdutosView from '@/views/ProdutosView.vue';
import MontarListaView from '@/views/MontarListaView.vue';
import ListasCriadasView from '@/views/ListasCriadasView.vue';
import CompraView from '@/views/CompraView.vue';
import IndicadoresGerais from '@/views/IndicadoresGerais.vue';
import NotificacaoDeListaView from '@/views/NotificacaoDeListaView.vue';
import AtivacaoDeContaView from '@/views/AtivacaoDeContaView.vue';
import LoginResetadoView from '@/views/LoginResetadoView.vue';
import NovaSenhaView from '@/views/NovaSenhaView.vue';
import AssinaturaExpiradaView from '@/views/AssinaturaExpiradaView.vue';

const perfilStore = usePerfilStore();

const { 
  isTokenValido, 
  isCategsConfiguradas, 
  isChefeDeFamilia,
  isAssinaturaExpirada
} = perfilStore;

const routes: RouteRecordRaw[] = [

  {
    path: '/',
    component: HomeView,
    meta: {
      titulo: 'Home',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/painel-compras',
    component: PainelDeComprasView,
    meta: {
      titulo: 'Compras',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/produtos',
    component: ProdutosView,
    meta: {
      titulo: 'Produtos',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/lista-compra/montagem/:idDaLista?',
    component: MontarListaView,
    props: route => ({//Registra um parametro numérico e opcional
      idDaLista: route.params.idDaLista ? Number(route.params.idDaLista) : undefined
    }),
    meta: {
      titulo: 'Montagem',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/lista-compra/executar/:idDaLista',
    component: CompraView,
    props: route => ({ 
      idDaLista: Number(route.params.idDaLista) 
    }) ,
    meta: {
      titulo: 'Compra',
      authentication: {
        required: true
      }
    }
  },  

  {
    path: '/lista-compra/listagem',
    component: ListasCriadasView,
    meta: {
      titulo: 'Listagem',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/despesas',
    component: DespesaView,
    meta: {
      titulo: 'Despesas',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/orcamento/:modo',    
    name: 'orcamento',
    component: GerenciarOrcamentoView,    
    props: true,
    meta: {
      titulo: 'Orçamento',
      authentication: {
        required: true
      }
    }
  },  

  {
    path: '/notificacao/lista/:idDaLista',
    component: NotificacaoDeListaView,
    props: route => ({ 
      idDaLista: Number(route.params.idDaLista) 
    }) ,
    meta: {
      titulo: 'Notificação',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/config-conta',
    component: ConfigDeContaView,
    meta: {
      titulo: 'Configuração da Conta',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/config-categs',
    component: ConfigDeCategoriaView,
    meta: {
      titulo: 'Configuração das Categorias',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/indicadores/gerais',
    component: IndicadoresGerais,
    meta: {
      titulo: 'Indicadores Gerais',
      authentication: {
        required: true
      }
    }
  },

  {
    path: '/login',
    component: LoginView,
    meta: {
      titulo: 'Login',
      authentication: {
        required: false
      }
    }
  },
  
  {
    path: '/assinatura-expirada',
    component: AssinaturaExpiradaView,
    meta: {
      titulo: 'Assinatura Expirada',
      authentication: {
        required: true
      }
    }
  },  

  {
    path: '/nova-conta',
    component: NovaContaView,
    meta: {
      titulo: 'Nova Conta',
      authentication: {
        required: false
      }
    }
  },  

  {
    path: '/ativacao-conta/:modo',
    name: 'ativacao-conta',
    component: AtivacaoDeContaView,    
    props: true,
    meta: {
      titulo: 'Ativação de Conta',
      authentication: {
        required: false
      }
    }
  },

  {
    path: '/novo-membro/:token',
    name: 'novo-membro',
    component: NovoMembroView,
    props: true,
    meta: {
      titulo: 'Nova Membro',
      authentication: {
        required: false
      }
    }
  },

  {
    path: '/reset-login',
    component: LoginResetadoView,    
    meta: {
      titulo: 'Login Resetado',
      authentication: {
        required: false
      }
    }
  },

  {
    path: '/nova-senha',
    component: NovaSenhaView,    
    meta: {
      titulo: 'Nova Senha',
      authentication: {
        required: false
      }
    }
  },
  
  {
    path: '/404',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      titulo: 'Página Não Encontrada',
      authentication: {
        required: false
      }
    }
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'catch-all',
    component: NotFoundView,
    meta: {
      authentication: {
        required: true
      }
    }
  }  

];

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_URL),
  routes
});

const ROTAS_PUBLICAS: string[] = [
  '/login', 
  '/nova-conta', 
  '/novo-membro', 
  '/ativacao-conta',
  '/reset-login',
  '/nova-senha'
];

const isRotaEncontradaPara = (to: RouteLocationNormalized) => {
  return to.matched.length > 0 && to.matched[0].name !== 'catch-all';
};

const isRotaPublica = (to: RouteLocationNormalized): boolean => {
  
  const path = to.path.toLowerCase();

  const isPublicPath = ROTAS_PUBLICAS.some(route => {
    return path === route || path === route + '/' || path.startsWith(route + '/');
  });

  const hasPublicMeta = to.meta?.authentication?.required === false;

  return isPublicPath || hasPublicMeta;

};

router.beforeEach(async (to, _from, next) => {

  try {

    const path = to.path.toLowerCase();

    if (isRotaPublica(to)) {

      //Se o usuário acessar a página de nova conta e já tiver logado
      //o sistema encaminha para a tela principal
      if (path === '/nova-conta'){

        if (isTokenValido()){
          return next({ path: '/' });    
        }
      }

      return next();

    }

    if (isRotaEncontradaPara(to)){

      if (!isTokenValido()) {        
        return next({ path: '/login' });
      }

      if (isAssinaturaExpirada() && path !== '/assinatura-expirada'){
        return next({ path: '/assinatura-expirada' });
      }
      
      if (path === '/despesas'){
        if (!isCategsConfiguradas()){
          if (isChefeDeFamilia()){
            return next({ path: '/config-categs' });
          }
        }
      } else if (path === '/config-categs') {
        if (!isChefeDeFamilia()){
          return next({ path: '/' });
        }  
      }

    }

    return next();

  } catch(error) {    
    return next({ path: '/login' });
  }

});

router.beforeEach((to) => {

  if (to.meta.titulo) {
    document.title = `${to.meta.titulo} - LarCa$h`;
  }

});

export default router;