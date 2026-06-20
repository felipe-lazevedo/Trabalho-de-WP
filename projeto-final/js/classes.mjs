//ARQUIVO DAS CLASSES PARA AS NOTAS E OS FRAGMENTOS DAS NOTAS

//classe dos parágrafos das notas
class paragf {
  constructor(texto, id) {
    this.id = id;

    this.setContent(texto);
  }

  setContent(cont) {
    let text = cont;
    try {
      text = String(text);
    } catch (typeError) {
      console.log(`Log de conteúdo como texto falhou para ${this.id}.`);
    } finally {
      this.content = text;
    }
  }

  getContent() {
    return String(this.content);
  }
}

//fabrica dos parágrafos das notas
class paragf_fabrica {
  static newParagf(cont, id) {
    //TODO adicionar switches e métodos na criação de parágrafos e
    //infraestrutura para possíveis outros tipos de parágrafos que herdam de paragf.
    return new paragf(String(cont), id);
  }
}

//classe das notas
class nota {
  constructor(id, x, y) {
    this.parags = [];
    this.id = id;
    this.x = x;
    this.y = y;
  }

  addParagf(texto) {
    this.parags.push(paragf_fabrica.newParagf(texto, this.parags.length));
  }

  getCont() {
    let content = [];
    for (let p of this.parags) {
      content.push(p.getContent());
    }
    return content;
  }

  getNota() {
    let js = {
      id: this.id,
      parags: this.parags,
      x: this.x,
      y: this.y,
    };
    return js;
  }
}

//fabrica de notas
export class nota_fabrica {
  static newNota(id, x, y, ...inputs) {
    let notinha = new nota(id);
    for (let p of inputs) {
      notinha.addParagf(p);
    }
    return notinha;
  }
}
