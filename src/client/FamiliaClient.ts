import clientHttp from "@/composables/useAxios";
import Assinatura from "@/dto/Assinatura";
import MembroDaFamilia from "@/dto/MembroDaFamilia";
import { plainToInstance } from "class-transformer";

export default class FamiliaClient {
  
  private URI: string = "/familias";

  public async listarTodos(): Promise<MembroDaFamilia[]> {
  
    let membros: MembroDaFamilia[] = [];
    
    const response = await clientHttp.get(`${this.URI}/membros`);

    response.data.forEach((membro: MembroDaFamilia) => {
      membros.push(plainToInstance(MembroDaFamilia, membro as MembroDaFamilia));
    });

    return membros;

  }

  public async buscarAssinaturaPor(idDaFamilia: number): Promise<Assinatura> {

    const response = await clientHttp.get(`${this.URI}/${idDaFamilia}/assinatura`);

    return plainToInstance(Assinatura, response.data as Assinatura);

  }

}