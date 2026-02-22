// Envelope click animation + redirect
// var envelope = document.getElementById('envelope');

// envelope.addEventListener('click', function(){
//     var topFold = envelope.querySelector('.top-fold');
//     var letter = envelope.querySelector('.letter');
//     var shadow = envelope.querySelector('.shadow');

//     // Animate envelope open
//     topFold.style.transform = "rotateX(180deg)";
//     letter.style.height = "200px";
//     shadow.style.width = "300px";

//     // Redirect after 500ms
//     setTimeout(function(){
//         window.location.href = "invite.html";
//     }, 500);
// });

// Get envelope element
var envelope = document.getElementById('envelope');

envelope.addEventListener('click', function(){
    var topFold = envelope.querySelector('.top-fold');
    var letter = envelope.querySelector('.letter');
    var shadow = envelope.querySelector('.shadow');

    // Animate envelope open
    topFold.style.transform = "rotateX(180deg)";
    letter.style.height = "40%"; // proportional
    shadow.style.width = "95%";  // proportional shadow

    // Redirect after 500ms
    setTimeout(function(){
        window.location.href = "invite.html";
    }, 500);
});