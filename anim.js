// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "You ought to know that", time: 3 },
  { text: "I think we're one and the same", time: 4 },
  { text: "I don't think we could help it", time: 10 },
  { text: "No, I don't think we could help it", time: 12 },
  { text: "we don't talk much", time: 15 },
  { text: "Guess 'cause nothing has changed", time: 18 },
  { text: "And I'm not sure I like it", time: 21 },
  { text: "And I'm so tired of fighting", time: 26 },
  { text: "If I told you, you know how to", time: 30 },
  { text: "Go and break my heart in two", time: 32 },
  { text: "Cause I would anyways", time: 35 },
  { text: "We'd end up like always", time: 38 },
  { text: "You know me, you better show me", time: 42 },
  { text: "That you could say it to my face", time: 45 },
  { text: "Cause you know we're the same", time: 48 },
  { text: "There's worse things I can take", time: 51 },
  { text: "I know you hate it", time: 62 },
  { text: "When there's nothing to say", time: 65 },
  { text: "I'm not quite sure we'd fix it", time: 68 },
  { text: "Guess we're so used to it", time: 70 },
  { text: "Wish I had known this", time: 74 },
  { text: "From the beginning", time: 78 },
  { text: "We find it hard to work out", time: 80 },
  { text: "Why we have all this doubt", time: 84 },
  { text: "If I told you, you know how to", time: 87 },
  { text: "Go and break my heart in two", time: 90 },
  { text: "Cause I would anyways", time: 94},
  { text: "We'd end up like always", time: 96 },
  { text: "I You know me, you better show me", time: 100 },
  { text: "That you could say it to my face", time: 104 },
  { text: "Cause you know we're the same", time: 108 },
  { text: "There's worse things I can take", time: 112 },
]
// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);