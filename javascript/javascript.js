let tarefas=[];
const entradaTarefas = document.querySelector('#entradaTarefas');
const btnAdicionar= document.querySelector('#btnAdicionar');
const listaTarefas= document.querySelector('#listaTarefas');

btnAdicionar.addEventListener('click',(e)=>{
    e.preventDefault();
    const textotarefa = entradaTarefas.value.trim(); // valor em branco ou no final da tarefa
    
    if(textotarefa !== ''){
        tarefas.push({text:textotarefa, conluido:false});
        alert('Tarefa Adicionada com Sucesso!')
        entradaTarefas.value = '';
        mostraLista()
        
    }
})
function mostraLista(){
 listaTarefas.innerHTML = '';
 tarefas.forEach((tarefa, index)=>{
    const li = document.createElement('li');
    li.classList.toggle('completo',tarefa.conluido);
    li.innerHTML=`
    <span>${tarefa.text}</span>
    <input type="checkbox" ${tarefa.conluido ? 'checked':''}
    onclick="tarefaConcluida(${index})">
    <button class= "editar" onclick=editarTarefa(${index})"
    >Editar</button>
    <button class="excluir" onclick="excluirTarefa(${index})"
    >Excluir</button>9`
    listaTarefas.appendChild(li)
    
 })
}

function excluirTarefa(index){
    if(confirm("Você deseja excluir a tarefa?")){
        tarefas.splice(index, 1);
        mostraLista();
    }
}

function editarTarefa(index){
    if(confirm("Você deseja editar a tarefa?")){
        
    }
}