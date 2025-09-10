class AbrigoAnimais {

  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    this.brinquedosValidos = new Set();
    Object.values(this.animais).forEach(a => a.brinquedos.forEach(b => this.brinquedosValidos.add(b)));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Validação básica
    const brinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const brinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());

    // Validar duplicatas e validade dos animais
    const setAnimais = new Set();
    for (const animal of animaisOrdem) {
      if (!this.animais[animal] || setAnimais.has(animal)) {
        return { erro: 'Animal inválido' };
      }
      setAnimais.add(animal);
    }

    // Validar brinquedos válidos e duplicatas por pessoa
    const validarBrinquedos = (brinquedos) => {
      const set = new Set();
      for (const b of brinquedos) {
        if (!this.brinquedosValidos.has(b) || set.has(b)) {
          return false;
        }
        set.add(b);
      }
      return true;
    };

    if (!validarBrinquedos(brinquedos1) || !validarBrinquedos(brinquedos2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // Função para verificar se brinquedos da pessoa contém os brinquedos do animal na ordem desejada
    const isSubsequence = (animalBrinquedos, pessoaBrinquedos) => {
      let i = 0;
      for (const brinquedo of pessoaBrinquedos) {
        if (i < animalBrinquedos.length && brinquedo === animalBrinquedos[i]) {
          i++;
        }
      }
      return i === animalBrinquedos.length;
    };

    // Contadores de animais por pessoa
    const animaisPessoa1 = [];
    const animaisPessoa2 = [];

    // Resultado intermediário
    const resultado = [];

    for (const animal of animaisOrdem) {
      const dadosAnimal = this.animais[animal];
      const brinquedosAnimal = dadosAnimal.brinquedos;
      const tipoAnimal = dadosAnimal.tipo;

      let pessoa1Tem = false;
      let pessoa2Tem = false;

      if (animal === 'Loco') {
        // Loco não se importa com ordem se tiver companhia
        const locoTemCompanhia = animaisOrdem.length > 1;
        const locoBrinquedos = this.animais['Loco'].brinquedos;

        if (locoTemCompanhia) {
          pessoa1Tem = locoBrinquedos.every(b => brinquedos1.includes(b));
          pessoa2Tem = locoBrinquedos.every(b => brinquedos2.includes(b));
        } else {
          pessoa1Tem = isSubsequence(brinquedosAnimal, brinquedos1);
          pessoa2Tem = isSubsequence(brinquedosAnimal, brinquedos2);
        }
      } else if (tipoAnimal === 'gato') {
        // Para gatos: devem ter exatamente os brinquedos do animal, na ordem, sem extras
        const brinquedosFiltrados1 = brinquedos1.filter(b => brinquedosAnimal.includes(b));
        const brinquedosFiltrados2 = brinquedos2.filter(b => brinquedosAnimal.includes(b));
        pessoa1Tem = JSON.stringify(brinquedosAnimal) === JSON.stringify(brinquedosFiltrados1);
        pessoa2Tem = JSON.stringify(brinquedosAnimal) === JSON.stringify(brinquedosFiltrados2);
      } else {
        // Cães e outros animais
        pessoa1Tem = isSubsequence(brinquedosAnimal, brinquedos1);
        pessoa2Tem = isSubsequence(brinquedosAnimal, brinquedos2);
      }

      // Regra 4: Se ambas as pessoas tiverem condições, animal fica no abrigo
      if (pessoa1Tem && pessoa2Tem) {
        resultado.push(`${animal} - abrigo`);
      } else if (pessoa1Tem) {
        if (animaisPessoa1.length < 3) {
          animaisPessoa1.push(animal);
          resultado.push(`${animal} - pessoa 1`);
        } else {
          resultado.push(`${animal} - abrigo`);
        }
      } else if (pessoa2Tem) {
        if (animaisPessoa2.length < 3) {
          animaisPessoa2.push(animal);
          resultado.push(`${animal} - pessoa 2`);
        } else {
          resultado.push(`${animal} - abrigo`);
        }
      } else {
        resultado.push(`${animal} - abrigo`);
      }
    }

    // Ordenar resultado alfabeticamente pelo nome do animal
    resultado.sort((a, b) => a.localeCompare(b));

    return { lista: resultado };
  }
}

export { AbrigoAnimais };