// const myCanvas = document.getElementById('canvas-proyect');

// console.log('canvas', myCanvas.width, myCanvas.height);

// const ctx = myCanvas.getContext('2d');

// const rectangles = [];


// function setup(){

//     for (let i = 0; i < 1000; i++) {

//         const red = Math.round(Math.random() * 255);
//         const green = Math.round(Math.random() * 255);
//         const blue = Math.round(Math.random() * 255);
//         const alpha = Math.random();

//         const width = 3;
//         const height = 3;
        
//         const randomX = Math.random() * (800 - width);
//         const randomY = Math.random() * (800 - height);

//         const randomVX = Math.random() * 4 - 2;
//         const randomVY = Math.random() * 4 - 2;

//         const rect = {
//             x: 400,
//             y: 400,
//             width: width,
//             height: height,
//             color: 'rgba(' + red + ', ' + green + ', ' + blue + ', ' + alpha +')',
//             vX: randomVX,
//             vY: randomVY
//         }
        
//         rectangles.push(rect);
//     }

// }

// setup();
// console.log(rectangles)


// function update() {
    
//     for (const rect of rectangles) {
//         rect.x = rect.x + rect.vX;
//         rect.y = rect.y + rect.vY;

//         if (rect.x + rect.width > 800 || rect.x < 0) {
//             rect.vX = rect.vX * -1;
//         }

//         if (rect.y + rect.height > 800 || rect.y < 0) {
//             rect.vY = rect.vY * -1;
//         }

//         const diceX = Math.random();
//         if (diceX > 0.8) {
//             rect.vX += Math.random() * 3
//         }
//         if (diceX < 0.2) {
//             rect.vX -= Math.random() * 3
//         }

//         const diceY = Math.random();
//         if (diceY > 0.8) {
//             rect.vY += Math.random() * 3
//         }
//         if (diceY < 0.2) {
//             rect.vY -= Math.random() * 3
//         }

//         if (rect.vX > 3) {
//             rect.vX = 3
//         }
//         if (rect.vX < -3) {
//             rect.vX = -3
//         }
//         if (rect.vY > 3) {
//             rect.vY = 3
//         }
//         if (rect.vY < -3) {
//             rect.vY = -3
//         }


//     }
// }


// function draw() {

//     //ctx.clearRect(0, 0, 800, 800);

//     ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
//     ctx.fillRect(0, 0, 800, 800);

//     for (const rect of rectangles) {

//         ctx.fillStyle = rect.color;
//         ctx.fillRect(rect.x, rect.y, rect.width, rect.height)
//     }

// }

// setInterval(() => {
    
//     update();

//     draw();

// }, 18);

const NUM_CONFETTI = 350; 
// Numero totale di coriandoli da generare

const COLORS = [[85,71,106], [174,61,99], [219,56,83], [244,92,68], [248,182,70]];
// Lista di colori RGB disponibili per i coriandoli

const PI_2 = 2 * Math.PI;
// Costante per semplificare il disegno di cerchi (2π)

const canvas = document.getElementById("canvas-proyect");
// Prende dal DOM il canvas dove verrà disegnato l’effetto

const context = canvas.getContext("2d");
// Ottiene il contesto 2D del canvas per poter disegnare

let w = 0, h = 0;
// Variabili che conterranno larghezza e altezza del canvas

function resizeWindow() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
// Funzione che ridimensiona il canvas alla misura della finestra

window.addEventListener("resize", resizeWindow, false);
// Ogni volta che si ridimensiona la finestra, si aggiorna la grandezza del canvas

window.onload = () => setTimeout(resizeWindow, 0);
// Appena la pagina è caricata, imposta la dimensione iniziale del canvas

function range(a, b) {
  return (b - a) * Math.random() + a;
}
// Restituisce un numero casuale tra a e b

function drawCircle(x, y, r, style) {
  context.beginPath();
  context.arc(x, y, r, 0, PI_2, false);
  context.fillStyle = style;
  context.fill();
}
// Disegna un cerchio (coriandolo) nel canvas alla posizione x,y con raggio e colore dati

let xpos = 0.5;
// Variabile che rappresenta la posizione del mouse in percentuale orizzontale

document.onmousemove = (e) => {
  xpos = e.pageX / w;
};
// Aggiorna xpos in base alla posizione X del mouse (per controllare direzione del vento)

window.requestAnimationFrame = 
  window.requestAnimationFrame ||
  window.webkitRequestAnimationFrame ||
  window.mozRequestAnimationFrame ||
  window.oRequestAnimationFrame ||
  window.msRequestAnimationFrame ||
  function(callback) {
    return window.setTimeout(callback, 1000 / 60);
  };
// Polyfill: assicura che requestAnimationFrame funzioni in tutti i browser

class Confetti {
  constructor() {
    this.style = COLORS[Math.floor(range(0, 5))];
    // Sceglie un colore casuale dalla lista

    this.rgb = `rgba(${this.style[0]},${this.style[1]},${this.style[2]}`;
    // Crea una stringa base per il colore RGBA (l’alpha sarà aggiunta dopo)

    this.r = Math.floor(range(2, 6));
    // Raggio del coriandolo, valore casuale tra 2 e 5

    this.r2 = 2 * this.r;
    // Dimensione doppia del raggio (usata nei calcoli di posizione)

    this.replace();
    // Inizializza posizione e velocità del coriandolo
  }

  replace() {
    this.opacity = 0;
    // Opacità iniziale a 0 (trasparente)

    this.dop = 0.03 * range(1, 4);
    // Velocità con cui l’opacità aumenta o diminuisce

    this.x = range(-this.r2, w - this.r2);
    // Posizione X iniziale casuale

    this.y = range(-20, h - this.r2);
    // Posizione Y iniziale casuale, leggermente sopra lo schermo

    this.xmax = w - this.r;
    this.ymax = h - this.r;
    // Massimi valori per non uscire dallo schermo

    this.vx = range(0, 2) + 8 * xpos - 5;
    // Velocità orizzontale influenzata dal mouse (vento)

    this.vy = 0.7 * this.r + range(-1, 1);
    // Velocità verticale: più il confetto è grande, più cade veloce
  }

  draw() {
    this.x += this.vx;
    this.y += this.vy;
    // Aggiorna le posizioni del coriandolo

    this.opacity += this.dop;
    // Aggiorna l’opacità (fade in / fade out)

    if (this.opacity > 1) {
      this.opacity = 1;
      this.dop *= -1;
    }
    // Se diventa troppo trasparente o troppo visibile, inverti il fade

    if (this.opacity < 0 || this.y > this.ymax) {
      this.replace();
    }
    // Se il coriandolo è uscito dallo schermo o è completamente trasparente, resetta

    if (!(this.x > 0 && this.x < this.xmax)) {
      this.x = (this.x + this.xmax) % this.xmax;
    }
    // Se va fuori a sinistra o destra, rientra dall’altro lato (effetto wrap-around)

    drawCircle(Math.floor(this.x), Math.floor(this.y), this.r, `${this.rgb},${this.opacity})`);
    // Disegna il coriandolo applicando l’opacità
  }
}

const confetti = Array.from({ length: NUM_CONFETTI }, () => new Confetti());
// Crea un array con 350 oggetti Confetti

function step() {
  requestAnimationFrame(step);
  // Richiede al browser di ridisegnare al frame successivo

  context.clearRect(0, 0, w, h);
  // Pulisce tutto il canvas

  confetti.forEach(c => c.draw());
  // Disegna ogni coriandolo sulla scena
}

step();
// Avvia il loop di animazione

