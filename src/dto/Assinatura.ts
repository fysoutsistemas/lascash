import { Expose, Type } from "class-transformer";
import Familia from "./Familia";

export default class Assinatura {

  private _familia: Familia;

  private _dataDeCriacao: Date | null;

  private _acessoAte: Date | null;

  private _dataDeCancelamento: Date | null;

  constructor(
    public id?: number,
    familia?: Familia,
    public tipoDeConta: string = "",
    dataDeCriacao?: Date,
    acessoAte?: Date,
    dataDeCancelamento?: Date
  ){
    this._familia = familia ?? new Familia();
    this._dataDeCriacao = dataDeCriacao ?? null;
    this._acessoAte = acessoAte ?? null;
    this._dataDeCancelamento = dataDeCancelamento ?? null;
  }

  @Expose({ name: 'familia' })
  @Type(() => Familia)
  public get familia(): Familia {
    return this._familia;
  }
  
  public set familia(valor: Familia){
    this._familia = valor;
  }

  @Expose({ name: 'dataDeCriacao' })
  @Type(() => Date)
  public get dataDeCriacao(): Date | null{
    return this._dataDeCriacao;
  }
    
  public set dataDeCriacao(valor: Date){    
    this._dataDeCriacao = valor;
  }

  @Expose({ name: 'acessoAte' })
  @Type(() => Date)
  public get acessoAte(): Date | null{
    return this._acessoAte;
  }
    
  public set acessoAte(valor: Date){    
    this._acessoAte = valor;
  }

  @Expose({ name: 'dataDeCancelamento' })
  @Type(() => Date)
  public get dataDeCancelamento(): Date | null{
    return this._dataDeCancelamento;
  }
    
  public set dataDeCancelamento(valor: Date){    
    this._dataDeCancelamento = valor;
  }

}