import clientHttp from "@/composables/useAxios";

export default class PixClient {

  private URI: string = "/asaas";

  public async gerarCopiaECola(cpf: string): Promise<string> {
    
    const response = await clientHttp.post(`${this.URI}/pix`, { 'cpf': cpf });

    return response.data.pix;

  }

}