// 2C = 2 de treboles
// 2D = 2 de diamantes
// 2H = 2 de  corazones
// 2S = 2 de espadas

(() => {
    let deck = [];
    const tipos = ['C', 'D', 'H', 'S']
    const especiales = ['A', 'J', 'Q', 'K']
    
    const btnPedir = document.querySelector('#btnPedir');
    const btnDetener = document.querySelector('#btnDetener');
    const btnNuevo = document.querySelector('#btnNuevo');
    let puntosJugador = 0;
        puntoscomputadora = 0;
    const puntajeAmbos = document.querySelectorAll('small');
    const divCartasJugador = document.querySelector('#jugador-cartas');
    const divCartasComputadora = document.querySelector('#computadora-cartas');
    
    const crearDeck = () => {
        for (let i = 2; i <= 10; i++){
            for(let tipo of tipos){
                deck.push(i +  tipo)
            }
        }
        for(let especial of especiales){
            for(let tipo of tipos){
                deck.push(especial + tipo);
            }
        }
        // console.log(deck);
        deck = _.shuffle(deck);
        // console.log(deck);
    }
    
    crearDeck();
    
    // nos permite obtener una carta diferente
    const pedirCarta = () => {
        if ( deck.length === 0 ) {
            throw 'No hay cartas en el deck'
        }
        const carta = deck.pop();
        // console.log(carta);
        return carta;
    }
    
    // pedirCarta();
    
    // obtenemos el string numerico y lo convierte en entero
    const valorCarta = ( carta ) => {
        const valor = carta.substring(0, carta.length - 1);
        // let puntos = 0;
        // console.log({valor});
        // if(isNaN(valor)){
            //     puntos = ( valor === 'A' ) ? 11 : 10;
            // } else {
                //     puntos = parseInt(valor);
        //     puntos = valor * 1;
        // }
        return ( isNaN(valor) ) ?
        ( valor === 'A' ) ? 11 : 10
        : valor * 1;
    }
    
    const turnoComputadora = (puntosMinimos) => {
        do { 
            const carta = pedirCarta();
    
            puntoscomputadora += valorCarta(carta);
            puntajeAmbos[1].innerText = puntoscomputadora;
            
            const imgCarta = document.createElement('img');
            imgCarta.src = `assets/cartas/${carta}.png`;
            imgCarta.classList.add('carta');
            divCartasComputadora.append(imgCarta);
    
            if (puntosMinimos > 21) {
                break;
            }
        } while ((puntoscomputadora < puntosMinimos) && (puntosMinimos <= 21));
    
        // Aquí llamas a determinarGanador una vez que la computadora termina su turno
        determinarGanador();
    };
    
    const valor = valorCarta( pedirCarta() );
    // console.log({valor});
    
    // eventos
    btnPedir.addEventListener('click', () => {
        const carta = pedirCarta();
    
        puntosJugador = puntosJugador + valorCarta(carta);
        puntajeAmbos[0].innerText = puntosJugador;
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        divCartasJugador.append(imgCarta);
    
        if ( puntosJugador > 21 ) {
            console.warn('Lo siento, perdiste');
            btnPedir.disabled = true;
            turnoComputadora( puntosJugador );
        } else if ( puntosJugador === 21 ) {
            console.warn('Ganaste!');
            btnPedir.disabled = true;
        }
    });
    
    btnDetener.addEventListener('click', () => {
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora(puntosJugador);
    });
    const determinarGanador = () => {
        setTimeout(() => {
            if (puntoscomputadora === puntosJugador) {
                alert('Empate');
            } else if (puntosJugador > 21) {
                alert('Perdiste');
            } else if (puntoscomputadora > 21) {
                alert('Ganaste');
            } else {
                alert((puntoscomputadora > puntosJugador) ? 'Perdiste' : 'Ganaste');
            }
        }, 100); // pequeño delay para que se rendericen las cartas
    };
    
    btnNuevo.addEventListener('click', () => {
        deck = [];
        crearDeck();
        puntosJugador = 0;
        puntoscomputadora = 0;
        puntajeAmbos[0].innerText = 0;
        puntajeAmbos[1].innerText = 0;
        divCartasJugador.innerHTML = '';
        divCartasComputadora.innerHTML = '';
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    
});
    
})();

(function(){
})();