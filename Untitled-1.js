// =========================
// 1) CAPTURA DE ELEMENTOS
// =========================

const form = document.getElementById('form-cadastro');

const nome = document.getElementById('nome');
const email = document.getElementById('email');
const idade = document.getElementById('idade');
const nascimento = document.getElementById('nascimento');
const termos = document.getElementById('termos');
const areaTermos = document.getElementById('area-termos');

const erroNome = document.getElementById('erro-nome');
const erroEmail = document.getElementById('erro-email');
const erroIdade = document.getElementById('erro-idade');
const erroNascimento = document.getElementById('erro-nascimento');
const erroTermos = document.getElementById('erro-termos');

const mensagemFinal = document.getElementById('mensagem-final');

// =========================
// 2) FUNÇÕES / VALIDAÇÕES
// =========================
// VALIDAÇÕES GERAIS
  // RETIRAR CLASS ACERTO E ADD CLASS ERRO

  // rascunho -  prática de aplicações de estilos dinamicos

 

// VALIDAÇÕES ESPÉCIFICAS DE CADA CAMPO
// NOME
  // REGRAS: MINIMO DE 5 CARACTERES

  // 1 - escrever no campo nome
  // 2 - aplicar validação visual par o usuário
// ação: primeiro o usuário escreve
// reação: o campo mostra a validação (correto ou incorreto) -> evento

nome.addEventListener('input', function(element){
  console.log(element.target.value);

  // quantificar os caracteres de uma string :> .length 
  // .length -> conta a quantidade de itens de uma string ou array (lista)

  let nomeValue = element.target.value;
  console.log("nomeValue:",nomeValue.length)

  // validar minimo de 5 caracteres
  if(nomeValue.length >= 5){
    console.log('passou')

    // aplicando estilos dinamicos
    nome.classList.remove('input-erro');
    nome.classList.add('input-acerto');
    erroNome.textContent = "";
  } else{
    nome.classList.remove('input-acerto');
    nome.classList.add('input-erro');
    erroNome.textContent = "O campo nome precisa ter pelo menos 5 caracteres";
  }
})

// como escrever um evento no JS:
// variavel_html.addEventListener

// EVENTO NO JS: 

// EMAIL
  // REGRAS: FORMATO VALIDO COM @ E .
  
  // Pergunta: como validar o formato do email dentro do JavaScript?

  // PERGUNTA: COMO PODEMOS VERIFICAR SE O CARACTERES '@' E O '.' ESTÃO PRESENTES NO EMAIL INFORMADO NO INPUT PELO USUÁRIO?
  
// VERIFICAR A PRESENÇA DE @ E . NA STRING DO EMAIL
// USAREMOS: ESTRUTURA DE REPETIÇÃO: WHILE() DENTRO DE UM EVENTO VINCULADO AO CAMPO DE EMAIL.
// IDEIA CENTRAL: VERIFICAR OS CARACTERES PARA VER SE TEM O @ , SE VERDADEIRO, VERIFICAR A PRESENÇA DO .
// a mensagem de erro vai disparar até atingir a verdae que é a presença do @. Quando a verificação do @ retornar verdadeiro, manteremos a estilização de erro, mas mudaremos a mensagem indicando a necessidade da presença do .
// CASO NÃO EXISTE O @ NO EMAIL, NEM PRECISA VERIFICAR O PONTO.

email.addEventListener('input', function (element){
  // VARIÁVEIS
  // capturar o valor do input
  let emailValue = element.target.value;

  // variaveis para capturar o valor dos caracteres: @ e . quando presentes

  let capturaArroba = '';
  let capturaPonto = '';

  // variavel de contador para o while.
  let contador = 0;

  let emailSplit = emailValue.split('');
  // console.log(emailSplit)
  // montagem do while
  // condição: o While irá rodar do primeiro ao último caractere da string do email.
  // Como fica a condição para o while rodar em código de acordo com quantidade de caracteres?

  // condição: Enquanto o contador for menor que o tamanho do valor da string (value)
    
  while(contador < emailValue.length){
    // verificar a presença do @ no email
    // como comparar a string '@' com cada item do email? Como consigo capturar cada caractere do email para comparar com o @?
  
    if(emailSplit[contador] === '@'){
      // console.log(true);
      // contador = contador + 1;
      console.log(contador)
      console.log(emailSplit)
      if(emailSplit[contador] === '.'){
        console.log('entrou aqui');
        break;
      } else {
        contador = contador + 1;
      }
    } else{
      console.log('O email não tem @')
    }
   contador = contador + 1;
  }
})

// IDADE
  // REGRAS:  MÍNIMO DE 18 ANOS

// NASCIMENTO
  // REGRAS: FORMATO: DD/MM/AAAA

// TERMOS
  // REGRAS: 
    // -TODOS OS CAMPOS ACIMA PRECISAM ESTAR VALIDADOS
    // - O CHECKBOX DO TERMO DE ACEITE PRECISA ESTAR MARCADO

// =========================
// 3) EVENTOS
// =========================

// nome

// email

// idade

// data de nascimento

// termos
 