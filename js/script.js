let elementoCriado = null;

function criar() {
    const texto = document.createElement('div');
    texto.textContent = '𓆉𓆝𓆟𓆞 𓆝 𓆟𓇼!';

    texto.classList.add('estilo');

    document.body.appendChild(texto);
    elementoCriado = texto;
}


function esccuro() {
    document.body.classList.add('dark');
    document.body.classList.remove('light');
}

function claro() {
    document.body.classList.add('light');
    document.body.classList.remove('dark');
}
function darkLight() {
    if (document.body.classList.contains("dark")) {
        document.body.classList.replace("dark", "light");
    }
    else if (document.body.classList.contains("light")) {
        document.body.classList.replace("light", "dark");
    }
    else{
        document.body.classList.add("dark");
    }}

function vermelho() {
    const square = document.createElement('div');
    square.style.width = '200px';
    square.style.height = '200px';
    square.style.backgroundColor = 'red';
    document.body.appendChild(square);
}

function azul() {
    const square = document.createElement('div');
    square.style.width = '200px';
    square.style.height = '200px';
    square.style.backgroundColor = 'blue';
    document.body.appendChild(square);
}

function criarQuadrados() {
    const blueSquare = document.createElement('div');
    blueSquare.style.width = '200px';
    blueSquare.style.height = '200px';
    blueSquare.style.backgroundColor = 'blue';
    blueSquare.style.display = 'flex';
    blueSquare.style.justifyContent = 'center';
    blueSquare.style.alignItems = 'center';
    blueSquare.style.margin = '20px';

    const redSquare = document.createElement('div');
    redSquare.style.width = '100px';
    redSquare.style.height = '100px';
    redSquare.style.backgroundColor = 'red';

    blueSquare.appendChild(redSquare);
    document.body.appendChild(blueSquare);
}

function mudarCor(cor) {
    document.body.style.backgroundColor = cor;
}