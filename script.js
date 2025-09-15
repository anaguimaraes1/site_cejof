// Obtenha todos os botões de matérias
const botoesMaterias = document.querySelectorAll('.materia');

// Obtenha a área onde o card será exibido
const materiaCard = document.getElementById('materia-card');
const materiaTitulo = document.getElementById('materia-titulo');
const materiaDescricao = document.getElementById('materia-descricao');

// Função para exibir o card com a descrição da matéria
const exibirMateria = (materia) => {
    let titulo = '';
    let descricao = '';

    // Defina as informações da matéria com base no botão clicado
    switch (materia) {
        case 'programacao-mobile':
            titulo = 'Programação Mobile';
            descricao = 'Parte legal: Criar aplicativos que as pessoas usam todos os dias no celular! Você aprende a desenvolver para Android e iOS, podendo trabalhar com recursos como GPS, câmera, sensores, e até notificações. Ver seu app rodando no celular é super gratificante.';
            break;
        case 'logica-computacional':
            titulo = 'Lógica Computacional';
            descricao = 'Parte chamativa: É o “cérebro” por trás da programação. Aqui você aprende a pensar de forma estruturada e lógica, resolver problemas complexos, criar algoritmos eficientes e entender como computadores “pensam”. Fundamental para qualquer área da computação.';
            break;
        case 'banco-de-dados':
            titulo = 'Banco de Dados';
            descricao = 'Parte interessante: Aprender a organizar, armazenar e recuperar dados de forma rápida e eficiente. Você pode criar sistemas que manipulam milhões de dados, o que é essencial para qualquer aplicação moderna — desde redes sociais até bancos e lojas online.';
            break;
        case 'analise-desenvolvimento':
            titulo = 'Análise e Desenvolvimento de Sistemas';
            descricao = 'Destaque: Entender todo o ciclo de vida de um sistema, desde a ideia até a entrega. É um curso que junta análise de requisitos, modelagem, projeto e desenvolvimento, permitindo que você crie soluções completas e úteis para problemas reais.';
            break;
        case 'programacao-backend':
            titulo = 'Programação Back-end';
            descricao = 'Parte mais legal: Construir a “máquina” que roda nos servidores, responsável por processar dados, controlar usuários, conectar com bancos de dados e garantir que tudo funcione corretamente por trás das telas. Você faz a parte que ninguém vê, mas que é fundamental.';
            break;
        case 'ciencias-de-dados':
            titulo = 'Ciências de Dados';
            descricao = 'Chamativo: Usar estatísticas, programação e inteligência artificial para extrair informações valiosas de grandes volumes de dados (big data). É uma área em alta, que ajuda a prever tendências, melhorar negócios e até salvar vidas com análises avançadas.';
            break;
        case 'programacao-frontend':
            titulo = 'Programação Front-end';
            descricao = 'Parte divertida: Criar as interfaces e experiências que o usuário vê e interage na web ou em apps. Você trabalha com design, animações e tecnologias como HTML, CSS e JavaScript para deixar tudo bonito, rápido e intuitivo.';
            break;
        case 'programacao-des-sistemas':
            titulo = 'Programação no Des. de Sistemas';
            descricao = 'Destaque: Combina várias linguagens e técnicas para construir sistemas robustos, integrando diferentes componentes de software e garantindo que tudo funcione perfeitamente em conjunto. É a parte prática e aplicada da programação.';
             break;
        case 'computacao-grafica':
            titulo = 'Computação Gráfica';
            descricao = 'Parte mais legal: Criar imagens, animações, jogos e simulações em 3D! Você aprende a trabalhar com renderização, modelagem e efeitos visuais, abrindo portas para trabalhar em áreas como videogames, cinema, realidade aumentada e virtual.';
            break;
        default:
            titulo = '';
            descricao = '';
    }

    // Exiba o título e a descrição no card
    materiaTitulo.textContent = titulo;
    materiaDescricao.textContent = descricao;

    // Exiba o card
    materiaCard.style.display = 'block';
};

// Adicione o evento de clique a cada botão de matéria
botoesMaterias.forEach(botao => {
    botao.addEventListener('click', () => {
        const materia = botao.getAttribute('data-materia');
        exibirMateria(materia);
    });
});
