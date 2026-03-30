import { URL } from "./configApi";

/*
Função para buscar todas as pessoas
*/
export async function getPeople() {

    // realiza requisição GET
    const response = await fetch(`${URL}/people`);

    // converte resposta para JSON
    const data = await response.json();

    // retorna lista
    return data;
}

/*
Função para criar nova pessoa
*/
export async function createPerson(person) {

    const response = await fetch(`${URL}/people`, {
        method: "POST", // método HTTP
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(person) // transforma objeto em JSON
    });

    return response.json();
}

/*
Função para atualizar pessoa
*/
export async function updatePerson(id, person) {

    const response = await fetch(`${URL}/people/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(person)
    });

    return response.json();
}

/*
Função para deletar pessoa
*/
export async function deletePerson(id) {

    fetch(`${URL}/people/${id}`, {
        method: "DELETE"
    });
}