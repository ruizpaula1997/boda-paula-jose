/* ==================================================
   PAULA & JOSE
   script.js
================================================== */


/* ==================================================
   SCROLL ANIMATIONS
================================================== */

const screens = document.querySelectorAll('.screen');

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},
{
    threshold:0.15
}

);

screens.forEach(screen => {

    observer.observe(screen);

});


/* ==================================================
   HERO BUTTON
================================================== */

const heroButton = document.querySelector('.outline-button');

if(heroButton){

    heroButton.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector('#dia');

        target.scrollIntoView({

            behavior:'smooth'

        });

    });

}


/* ==================================================
   IMAGE FADE IN
================================================== */

const images = document.querySelectorAll('img');

images.forEach(img => {

    img.setAttribute('loading','lazy');

});


/* ==================================================
   MAP BUTTONS
================================================== */

const mapButtons = document.querySelectorAll('.map-buttons a');

mapButtons.forEach(button => {

    button.addEventListener('mouseenter', () => {

        button.style.transform = 'translateY(-2px)';

    });

    button.addEventListener('mouseleave', () => {

        button.style.transform = 'translateY(0px)';

    });

});


/* ==================================================
   INFORMATION CARDS
================================================== */

const cards = document.querySelectorAll('.info-list a');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-4px)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0px)';

    });

});


/* ==================================================
   RSVP
================================================== */

const form = document.querySelector('.rsvp');

if(form){

    form.addEventListener('submit', function(e){

        e.preventDefault();

        const button = form.querySelector('button');

        button.innerHTML = '¡Confirmación enviada!';

        button.style.background = '#4a4a4a';

        button.style.pointerEvents = 'none';

    });

}


/* ==================================================
   SOFT REVEAL FOR IMAGES
================================================== */

const mediaElements = document.querySelectorAll(

'.hero-illustration,' +
'.full-photo,' +
'.secondary-photo,' +
'.map-background,' +
'.dots-image,' +
'.footer-art'

);

const imageObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0px)';

        }

    });

},
{
    threshold:0.15
}

);

mediaElements.forEach(element=>{

    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all .8s ease';

    imageObserver.observe(element);

});

/* ==================================================
   CONSOLE
================================================== */

console.log(
'Paula & José · Wedding website loaded ♡'
);

/* ==========================
   DRESS CODE MODAL
========================== */

const openDressCode =
document.getElementById('openDressCode');

const dressCodeModal =
document.getElementById('dressCodeModal');

const closeDressCode =
document.getElementById('closeDressCode');

if(openDressCode){

    openDressCode.addEventListener('click', (e)=>{

        e.preventDefault();

        dressCodeModal.classList.add('active');

    });

}

if(closeDressCode){

    closeDressCode.addEventListener('click', ()=>{

        dressCodeModal.classList.remove('active');

    });

}

window.addEventListener('click',(e)=>{

    if(e.target === dressCodeModal){

        dressCodeModal.classList.remove('active');

    }

});
function setupModal(openId, modalId, closeId){

    const openBtn = document.getElementById(openId);
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeId);

    if(!openBtn || !modal || !closeBtn) return;

    openBtn.addEventListener('click',(e)=>{

        e.preventDefault();
        modal.classList.add('active');

    });

    closeBtn.addEventListener('click',()=>{

        modal.classList.remove('active');

    });

    modal.addEventListener('click',(e)=>{

        if(e.target === modal){

            modal.classList.remove('active');

        }

    });

}


/* DRESS CODE */

setupModal(
    'openDressCode',
    'dressCodeModal',
    'closeDressCode'
);


/* PARKING */

setupModal(
    'openParking',
    'parkingModal',
    'closeParking'
);


/* ALERGIAS */

setupModal(
    'openAlergias',
    'alergiasModal',
    'closeAlergias'
);


/* MUSICA */

setupModal(
    'openMusica',
    'musicaModal',
    'closeMusica'
);

function comprobarPassword(){

    const password =
    document.getElementById('password').value;

    if(password === '25042027'){

        document
        .getElementById('login-screen')
        .style.display = 'none';

        document
        .getElementById('main-site')
        .style.display = 'block';

    }

    else{

        alert(
            'La contraseña no es correcta'
        );

    }

}