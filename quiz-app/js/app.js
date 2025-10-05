const soruListesi = [
    new Soru("1-Hangisi Javascript paket yönetim uygulamasıdır?" , {a: "Node.js", b: "TypeScript", c: "Nuget", d: "Npm"}, "d"),
    new Soru("2-Hangisi frontend kapsamında değerlendirilemez?" , {a: "css", b: "html", c: "javascript", d: "sql"}, "d"),
    new Soru("3-Hangisi backend kapsamında değerlendirilir?" , {a: "Node.js", b: "TypeScript", c: "Angular", d: "React"}, "a"),
    new Soru("4-Hangisi Javascript programlama dilini kullanmaz?" , {a: "React", b: "Angular", c: "Vue.js", d: "Asp.net"}, "d"),
];

const quiz = new Quiz(soruListesi);
const ui = new UI();

ui.btnStart.addEventListener("click", function(){
    startTimerLine();
    startTimer(10);
    ui.quizBox.classList.add("active");
    ui.buttonBox.classList.remove("active");
    ui.soruGoster(quiz.soruGetir());
    ui.soruSayisiniGoster(quiz.soruIndex+1, quiz.sorular.length);
})

ui.btnNext.addEventListener("click", function(){
    if(quiz.sorular.length != quiz.soruIndex){
        startTimer(10);
        startTimerLine();   
        ui.soruGoster(quiz.soruGetir());
        ui.soruSayisiniGoster(quiz.soruIndex+1, quiz.sorular.length);
        ui.btnNext.classList.remove("show");

    }else{
        ui.scoreBox.classList.add("active");
        ui.quizBox.classList.remove("active");
        ui.skoruGoster(quiz.dogruCevapSayisi,quiz.sorular.length);
        ui.btnNext.classList.remove("show");
    }
});

function optionSelected(e){
    clearInterval(counter);
    clearInterval(counterLine);
    const cevap = e.currentTarget.textContent[0];
    const soru = quiz.soruGetir();

    if(soru.cevabiKontrolEt(cevap)){
        quiz.dogruCevapSayisi += 1;
        e.currentTarget.classList.add("correct");
        e.currentTarget.insertAdjacentHTML("beforeend", ui.correctIcon);
    }else {
        e.currentTarget.classList.add("incorrect");
        e.currentTarget.insertAdjacentHTML("beforeend", ui.incorrectIcon);
    }
    quiz.soruIndex += 1;
    ui.disableAllOption();
    ui.btnNext.classList.add("show");
}

ui.btnQuit.addEventListener("click", function(){
window.location.reload();
})

ui.btnReplay.addEventListener("click", function(){
    quiz.soruIndex=0;
    quiz.dogruCevapSayisi=0;
    ui.btnStart.click();
    ui.scoreBox.classList.remove("active");
})

let counter;

function startTimer(time){
    counter = setInterval(timer, 1000);

    function timer() {
        ui.timeSecond.textContent = time;
        time--;

        if(time < 0 ) {
            clearInterval(counter);
            ui.timeText.textContent = "Süre Bitti!";

            ui.disableAllOption();
            quiz.soruIndex += 1 ;
            ui.btnNext.classList.add("show");   
        }
    }
}

let counterLine;

function startTimerLine(){
    let line_width = 0 ;

    counterLine = setInterval(timer, 20);

    function timer (){
        line_width +=1;

        ui.timeLine.style.width = line_width + "px";

        if(line_width > 549){
            clearInterval(counterLine);
        }
    }
}