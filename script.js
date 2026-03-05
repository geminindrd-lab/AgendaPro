function login(){

let nome = document.getElementById("nome").value
let senha = document.getElementById("senha").value

let lista = JSON.parse(localStorage.getItem("profissionais")) || []

let usuario = lista.find(p => p.nome === nome && p.senha === senha)

if(usuario){

localStorage.setItem("usuarioLogado", nome)

window.location.href = "admin.html"

}else{

alert("Login inválido")

}

}




function cadastrar(){

let nome = document.getElementById("nome").value
let servico = document.getElementById("servico").value
let whatsapp = document.getElementById("whatsapp").value
let senha = document.getElementById("senha").value

let profissional = {
nome: nome,
servico: servico,
whatsapp: whatsapp,
senha: senha
}

let lista = JSON.parse(localStorage.getItem("profissionais")) || []

lista.push(profissional)

localStorage.setItem("profissionais", JSON.stringify(lista))

alert("Cadastro realizado!")

window.location.href = "login.html"

}
function agendar(horario){

let nome = prompt("Digite seu nome")
let whatsapp = prompt("Digite seu WhatsApp")

let agendamento = {
nome: nome,
whatsapp: whatsapp,
horario: horario
}

let lista = JSON.parse(localStorage.getItem("agenda")) || []

lista.push(agendamento)

localStorage.setItem("agenda", JSON.stringify(lista))

alert("Agendamento confirmado para " + horario)

}