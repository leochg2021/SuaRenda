// 1. TIMER DE ESCASSEZ
// Configura o timer para 1 hora (3600 segundos) a partir do carregamento da página.
// Em um site real, isso deveria ser baseado em cookies para persistir o tempo.
var countDownDate = new Date().getTime() + (60 * 60 * 1000); 

var x = setInterval(function() {
    var now = new Date().getTime();
    var distance = countDownDate - now;
    
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    var displayHours = (hours < 10) ? "0" + hours : hours;
    var displayMinutes = (minutes < 10) ? "0" + minutes : minutes;
    var displaySeconds = (seconds < 10) ? "0" + seconds : seconds;
    
    document.getElementById("timer").innerHTML = displayHours + ":" + displayMinutes + ":" + displaySeconds;
    
    if (distance < 0) {
        clearInterval(x);
        document.getElementById("timer").innerHTML = "OFERTA ENCERRADA!";
    }
}, 1000);

// 2. EFEITO PULSANDO NO BOTÃO CTA (CSS Animation)
// Adiciona uma animação pulsante ao botão de compra para chamar a atenção
var style = document.createElement('style');
style.type = 'text/css';
style.innerHTML = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(255, 140, 0, 1); } /* Pulsa Laranja */
        100% { transform: scale(1); }
    }
    @keyframes pulse-final {
        0% { transform: scale(1); }
        50% { transform: scale(1.03); box-shadow: 0 0 20px rgba(50, 205, 50, 0.8); } /* Pulsa Verde */
        100% { transform: scale(1); }
    }
    .pulse {
        animation: pulse 2s infinite;
    }
    .pulse-final {
        animation: pulse-final 2s infinite;
    }
`;
document.getElementsByTagName('head')[0].appendChild(style);