//ARQUIVO DAS CLASSES PARA AS NOTAS E OS FRAGMENTOS DAS NOTAS

//classe dos parágrafos das notas
class paragf {
	constructor(texto, id){
		this.content = texto;
		this.id = id;
	}
}

//fabrica dos parágrafos das notas
class paragf_fabrica {
	static newParagf(cont, id) {
		//TODO adicionar switches e métodos na criação de parágrafos e 
		//infraestrutura para possíveis outros tipos de parágrafos que herdam de paragf.
		return new paragf(cont, id);
	}
}

//classe das notas
class nota {
	constructor(id){
		this.parags = [];
		this.id = id;
	}

	addParagf (texto){
		this.parags.push(paragf_fabrica.newParagf(texto, (this.parags.length())));
	}

	toString (){
		return parags.toString;
	}
}

//fabrica de notas
class nota_fabrica {
	static newNota (id, ...inputs){
		let notinha = new nota(id);
		for p in inputs {
			notinha.addParagf(p);
		}
		return notinha;
	}
}
export default nota_fabrica;
