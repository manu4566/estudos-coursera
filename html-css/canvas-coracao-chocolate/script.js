const canvas = document.getElementById("meuCanvas");
const ctx = canvas.getContext("2d");

// --- Coração (jogador) ---
const tamanhoCoracao = 40;
let x = canvas.width / 2;   // centro do coração
let y = canvas.height / 2;
const velocidade = 4;

// --- Chocolate ---
const chocoLargura = 30;
const chocoAltura = 24;
let chocoX = 0;             // canto superior esquerdo
let chocoY = 0;

let pontos = 0;

const teclas = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false,
};

document.addEventListener("keydown", (evento) => {
  if (evento.key in teclas) {
    teclas[evento.key] = true;
    evento.preventDefault();
  }
});

document.addEventListener("keyup", (evento) => {
  if (evento.key in teclas) {
    teclas[evento.key] = false;
  }
});

// sorteia uma nova posição para o chocolate dentro do canvas
function novoChocolate() {
  chocoX = Math.random() * (canvas.width - chocoLargura);
  chocoY = Math.random() * (canvas.height - chocoAltura);
}

// desenha um coração com curvas; (cx, cy) é o centro
function desenharCoracao(cx, cy, tamanho) {
  const topo = cy - tamanho / 2;
  ctx.beginPath();
  ctx.moveTo(cx, topo + tamanho / 4);
  ctx.bezierCurveTo(cx, topo, cx - tamanho / 2, topo, cx - tamanho / 2, topo + tamanho / 4);
  ctx.bezierCurveTo(cx - tamanho / 2, topo + tamanho / 2, cx, topo + tamanho * 0.75, cx, topo + tamanho);
  ctx.bezierCurveTo(cx, topo + tamanho * 0.75, cx + tamanho / 2, topo + tamanho / 2, cx + tamanho / 2, topo + tamanho / 4);
  ctx.bezierCurveTo(cx + tamanho / 2, topo, cx, topo, cx, topo + tamanho / 4);
  ctx.fillStyle = "crimson";
  ctx.fill();
}

// desenha um pedaço de chocolate com divisões
function desenharChocolate() {
  ctx.fillStyle = "#5a3825";
  ctx.fillRect(chocoX, chocoY, chocoLargura, chocoAltura);

  ctx.strokeStyle = "#3b2314";
  ctx.lineWidth = 2;
  ctx.strokeRect(chocoX, chocoY, chocoLargura, chocoAltura);

  // linhas que dividem em quadradinhos
  ctx.beginPath();
  ctx.moveTo(chocoX + chocoLargura / 2, chocoY);
  ctx.lineTo(chocoX + chocoLargura / 2, chocoY + chocoAltura);
  ctx.moveTo(chocoX, chocoY + chocoAltura / 2);
  ctx.lineTo(chocoX + chocoLargura, chocoY + chocoAltura / 2);
  ctx.stroke();
}

// verifica se a caixa do coração encosta na caixa do chocolate
function encostou() {
  const metade = tamanhoCoracao / 2;
  return (
    x + metade > chocoX &&
    x - metade < chocoX + chocoLargura &&
    y + metade > chocoY &&
    y - metade < chocoY + chocoAltura
  );
}

function atualizar() {
  if (teclas.ArrowLeft)  x -= velocidade;
  if (teclas.ArrowRight) x += velocidade;
  if (teclas.ArrowUp)    y -= velocidade;
  if (teclas.ArrowDown)  y += velocidade;

  const metade = tamanhoCoracao / 2;
  x = Math.max(metade, Math.min(canvas.width - metade, x));
  y = Math.max(metade, Math.min(canvas.height - metade, y));

  if (encostou()) {
    pontos++;
    novoChocolate();
  }
}

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  desenharChocolate();
  desenharCoracao(x, y, tamanhoCoracao);

  ctx.fillStyle = "#222";
  ctx.font = "20px Arial";
  ctx.fillText("Chocolates: " + pontos, 10, 25);
}

function loop() {
  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}

novoChocolate();
loop();
