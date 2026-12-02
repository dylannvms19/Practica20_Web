console.log("1.- Inicio");

setTimeout(function() {
    console.log("2.- Pasaron dos segundos");
    
},2000);

console.log("3.- fin");

function hornearPizza(callback) {
    console.log("Horneando pizza");
    setTimeout(function(){
        console.log("pizza lista!");
        callback();
    },3000)
}

hornearPizza(function(){
    console.log("Ahora si vamos a cenar");
    
})
