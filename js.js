  let totalPostsCarregados = 0;
 
  async function carregarPost() {
  
    const idAleatorio = Math.floor(Math.random() * 100) + 1;
 
    
    document.getElementById('card-post').classList.remove('visible');
    document.getElementById('erro').classList.remove('visible');
 
   
    document.getElementById('loading').classList.add('visible');
 
    try {
      
      const resposta = await fetch(`https://jsonplaceholder.typicode.com/posts/${idAleatorio}`);
 
      
      const dados = await resposta.json();
 
     
      document.getElementById('loading').classList.remove('visible');
 
      
      document.getElementById('post-numero').innerText = `POST #${dados.id}`;
      document.getElementById('post-titulo').innerText = dados.title;
      document.getElementById('post-corpo').innerText  = dados.body;
 
   
      document.getElementById('card-post').classList.add('visible');
 
      
      totalPostsCarregados++;
      document.getElementById('contador').innerText =
        `Posts carregados nesta sessão: ${totalPostsCarregados}`;
 
    } catch (erro) {
      
      document.getElementById('loading').classList.remove('visible');
      document.getElementById('erro').textContent = '✕ Erro ao carregar o post. Verifique sua conexão com a internet.';
      document.getElementById('erro').classList.add('visible');
      console.error('Erro na requisição:', erro);
    }
  }