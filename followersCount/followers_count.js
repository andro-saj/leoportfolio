
let count = 0; // Initialize count to 0



function displayCount() {
    document.getElementById('countDisplay').innerHTML=count; // Exibir a contagem no HTML
    }




  function checkCountValue() {
    if (count === 10) {
      alert("Seu post no Instagram ganhou 10 seguidores! Parabéns!");
    } else if (count === 20) {
      alert("Seu post no Instagram ganhou 20 seguidores! Continue assim!");
    }else if(count===0){
        alert("seus poste no intagran zerou");
    }
  }


  
  function increaseCount() {
    count++; // Incrementar a contagem em 1
  displayCount(); // Exibir a contagem
  checkCountValue();

  }
  
  
  // Reseta contagem para zero
function resetCount() {
    count = 0;
    displayCount();
    alert("redefinido");
}
