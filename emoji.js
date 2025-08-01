var score = 0;

function playGame() {
  setInterval(moveEmoji, 1000);
  setTimeout(endGame, 15 * 1000);
}
function playGame1() {
   setInterval(moveEmoji, 400);
   setTimeout(endGame, 5 * 1000);
}

function moveEmoji(){
  var x = randomNumber(0, 3);
  var y = randomNumber(0, 3);
  setPosition("emoji", 60 + (x * 60), 60 + (y * 50));
    }
function endGame(){
if (score<400) {
  setScreen("puntuacion");
  setText("puntuacion2", score);
  setText("mensaje", "eres malo en este juego");
} else {
  setScreen("puntuacion");
  setText("puntuacion2", score);
  setText("mensaje", "eres bueno jugando esto");
}
//UHUHUHUHUHUHUHU 

   ;
 ;
}
onEvent("inicio", "click", function() {
 setScreen("juego");
 playSound("sound://category_alerts/playful_quirky_positive_game_cue_1.mp3", false);
 score+=0;
 playGame();
});

onEvent("emoji", "click", function( ) {
  //E4STO ES UN COMENTARIO 
  setText("puntuacion1", score+=100);
  setText("emoji", "🥳");
  playSound("sound://category_accent/puzzle_game_accent_a_04.mp3", false);
  playSound("sound://default.mp3", false);
 //ESTO ES EL USO DE BOOLEANOS
 //ESTO ES UN COMENTARIO
  console.log(score>=100);
  // RFRFRFRFGBGGBGG
  //ESTO ES UN COMENTARIO
  setText("alerta", score >= 100);
  //if que determina la pantalla a mostarr en base a la puntuacion obtenida 
  if (score > 400) {
    playGame1();
    setText("show", "Nivel 2");
  }
  
});
onEvent("image2", "click", function( ) {
  setText("puntuacion1", score-=100);
  playSound("sound://category_accent/puzzle_game_accent_boing_02.mp3", false);


  setText("emoji", "😣");
  
  //if (score=true) {
  //  setText("alerta", "vamos");
  //} else {
  //  setText("alerta", "animo");
  //}
  
  
 });

onEvent("ddd", "click", function(event) {
  open("https://twitter.com");
  

});
onEvent("mensaje", "click", function(event) {

});
onEvent("again", "click", function(event) {

  setScreen("bienvenida");
  var score = 0;
});
onEvent("salir", "click", function(event) {
  setScreen("puntuacion");

});
onEvent("inicio", "click", function(event) {

});
onEvent("emoji", "click", function(event) {

});
onEvent("ddd", "click", function(event) {

});
//APARTADO DE LÓGICA MATEMÁTICA
//ESTE ES UN COMENTARIO

onEvent("logic", "click", function(event) {
    setScreen("logica");
 });
onEvent("operador", "click", function(event) {
   var pp = false(getText("proposicion"));
   console.log(pp);
   setText("resultado", pp);
 });
