export default class StringUtil {
  static substituirChars = (
    texto: string, 
    indexIni: number, 
    indexFim: number, 
    char: string
  ): string => {

    if (!Number.isInteger(indexIni) || !Number.isInteger(indexFim)) {
      throw new TypeError("Os limites do intervalo devem ser números inteiros.");
    }

    if (char.length === 0) {
      throw new TypeError("O caractere substituto deve ser uma string não vazia.");
    }

    if (texto.length === 0) {
      return "";
    }

    // Normaliza e ordena os índices dentro dos limites válidos da string
    const de = Math.max(0, Math.min(indexIni, indexFim));
    const ate = Math.min(texto.length - 1, Math.max(indexIni, indexFim));

    if (de > ate){
      return texto;
    }

    const count = ate - de + 1;
    const replacement = char.repeat(count);//Gera a nova string com o char informado

    return texto.slice(0, de) + replacement + texto.slice(ate + 1);

  }
}