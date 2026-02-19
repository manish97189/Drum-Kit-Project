var n = document.querySelectorAll(".drum").length;

for(var i =0; i<n; i++){
    document.querySelectorAll("button")[i].addEventListener("click",function(){
        var buttonInnerHTML = this.innerHTML;

        switch (buttonInnerHTML) {
            case "w":
                var audio1 = new Audio("audios/audio1.mp3");
                audio1.play()
                break;

            case "a":
                var audio2 = new Audio("audios/audio2.mp3");
                audio2.play()
                break;
            
            case "s":
                var audio3 = new Audio("audios/audio3.mp3");
                audio3.play()
                break;
            
            case "d":
                var audio4 = new Audio("audios/audio4.mp3");
                audio4.play()
                break;
            
            case "j":
                var audio5 = new Audio("audios/audio5.mp3");
                audio5.play()
                break;

            case "k":
                var audio6 = new Audio("audios/audio6.mp3");
                audio6.play()
                break;

            case "l":
                var audio7 = new Audio("audios/audio7.mp3");
                audio7.play()
                break;
        
        
            default:
                break;
        }

        document.addEventListener("keypress", function(event){
            makeSound(event.key);
        });

    function makeSound(key){
        switch (key) {
            case "w": new Audio("audios/audio1.mp3").play(); break;
            case "a": new Audio("audios/audio2.mp3").play(); break;
            case "s": new Audio("audios/audio3.mp3").play(); break;
            case "d": new Audio("audios/audio4.mp3").play(); break;
            case "j": new Audio("audios/audio5.mp3").play(); break;
            case "k": new Audio("audios/audio6.mp3").play(); break;
            case "l": new Audio("audios/audio7.mp3").play(); break;
        }
    }

       
    });
}





// document.querySelectorAll("button")[0].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[1].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[2].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[3].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[4].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[5].addEventListener("click",function(){
//     alert("HEllo");
// });
// document.querySelectorAll("button")[6].addEventListener("click",function(){
//     alert("HEllo");
// });

