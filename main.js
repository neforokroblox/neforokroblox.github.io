var passiv1;
var passiv2;
let sychka = 0
let mosh = 1
let cena = 100
let cena2 = 1000
let lv1 = 1;
let lv2 = 1;
const knopka = document.querySelector('#mraz')
const tekstik = document.querySelector('.tojmraz')
const kal = document.querySelector('#kal')
let truetextik = document.createElement('h1')
const dengi = document.querySelector('#denge')
let truedengi = document.createElement('p')
const dengi2 = document.querySelector('#denge2')
const ponos = document.querySelector('#kalofkal')
let truedenga = document.createElement('p')
const dep = document.querySelector('#depdepperedep')
const forma = document.querySelector('#forma')
truetextik.textContent = sychka
const kef = document.querySelector('#kef')
const castom = document.querySelector('#castom')
const fon = document.querySelector('#castom-fon')
const obv = document.querySelector('#castom-obvodka')
const rad = document.querySelector('#castom-radius')
const level1 = document.querySelector('#lvl1')
const level2 = document.querySelector('#lvl2')
let newlvl1 = document.createElement('p')
let newlvl2 = document.createElement('p')
const von = document.querySelector('#castom-von')
const tekst = document.querySelector('#castom-text')
const inpyt1 = document.querySelector('#i-castom-fon')
const inpyt2 = document.querySelector('#i-castom-obv')
const inpyt3 = document.querySelector('#i-castom-rad')
const inpyt4 = document.querySelector('#i-castom-von')
const inpyt5 = document.querySelector('#i-castom-text')
const inpyt6 = document.querySelector('#i-castom-fn')
const kaz_inpyt = document.querySelector('#ckokdepnyl')
const form_fon = document.querySelector('#castom-fn')
const tema1 = document.querySelector('#t-dark')
const tema2 = document.querySelector('#t-default')
const tema3 = document.querySelector('#t-fire')
const tema4 = document.querySelector('#t-ocean')
const tema5 = document.querySelector('#t-forest')
const sekret = document.querySelector('#sekret')
const knopki = document.querySelectorAll('.knopka')
const inpyti = document.querySelectorAll('.inpyt_')
const sohranenie = document.querySelector('#soxr')
const zagruzka = document.querySelector('#zagr')
let kol_save = 0
let passiv_;
// const sekr = document.querySelector('#nado')
// const s_tema1 = document.createElement('button')
// s_tema1.setAttribute('class', 'knopka')
// s_tema1.setAttribute('id', 'st-ng')
// s_tema1.textContent = 'новогодняя тема'

// без понятия зачем нужны 2 разных функции с почти одинаковым действием(это можно было законтрить, но мне лень)

// const jsgovno = () => {
//     sychka++
//     truetextik.textContent = sychka
//     tekstik.replaceWith(truetextik)
// }

// я щас решил переписать код для уровней чтобы сохранения работали нормально и перечитав этот шедевр вообще не понял, как оно функционирует
// const jscal = () => {
//     sychka++
//     truetextik.textContent = sychka += mosh
//     tekstik.replaceWith(truetextik)
// }

// const pasiv1 = () => {
//     sychka += 10
//     truetextik.textContent = sychka
//     tekstik.replaceWith(truetextik)
// }

// const pasiv2 = () => {
//     sychka += 100
//     truetextik.textContent = sychka
//     tekstik.replaceWith(truetextik)
// }

// const pasiv3 = () => {
//     sychka += 1000
//     truetextik.textContent = sychka
//     tekstik.replaceWith(truetextik)
// }

// эта конченная мразь не давала мне использовать clearInterval() пока я не сделал все эти махинации. худший язык программирования в моей жизни

// function passiv1() {
//     pasivv1 = setInterval(pasiv1, 1000)
// }

// function passiv2() {
//     pasivv2 = setInterval(pasiv2, 1000)
// }

function passiv(level, int) {
    int = setInterval(() => {
        sychka += level
        truetextik.textContent = sychka
        tekstik.replaceWith(truetextik)
    }, 1000)
}


// эту функцию я украл подчистую
function getRandomInt(min, max) {
    min = Math.ceil(min); 
    max = Math.floor(max); 
    return Math.floor(Math.random() * (max - min + 1)) + min; 
}

// все же мои руки дошли до того, чтобы переписать базовые механики + я немного (ну как немного, почти что полностью) преписал прогрессию, теперь надо больше гриндить

knopka.addEventListener('click', () => {
    sychka += mosh
    truetextik.textContent = sychka
    tekstik.replaceWith(truetextik)
})

kal.addEventListener('click', () => {
    if (sychka < cena) {
        alert('не хватает денег')
    }
    else {
        sychka -= cena
        truetextik.textContent = sychka
        tekstik.replaceWith(truetextik)
        mosh += 1
        cena = Math.floor(cena * 1.1)
        truedengi.textContent = `щас нужн денег: ${cena}`
        dengi.replaceWith(truedengi)
        lv1 += 1
        newlvl1.textContent = `текущий уровень: ${lv1}`
        level1.replaceWith(newlvl1)
    }
})

ponos.addEventListener('click', () => {
    if (sychka < cena2) {
        alert('не хватает денег')
    }
    else {
        sychka -= cena2
        truetextik.textContent = sychka
        tekstik.replaceWith(truetextik)
        lv2 += 1
        newlvl2.textContent = `текущий уровень: ${lv2}`
        level2.replaceWith(newlvl2)
        cena2 = Math.floor(cena2 * 1.1)
        truedenga.textContent = `щас нужн денег: ${cena2}`
        dengi2.replaceWith(truedenga)
        passiv(Math.floor(lv2 * 1.5), passiv_)
    }
})

// старый код

// kal.addEventListener('click', () => {
//     // адский говнокод
//     switch(true) {
//         case lv1 === 1:
//             if(sychka < cena){
//                 alert('не хватает денег')
//                 return;
//             }
//             else{    
//                 sychka -= 100
//                 lv1 += 1
//                 newlvl1.textContent = `текущий уровень: ${lv1}`
//                 level1.replaceWith(newlvl1)
//                 truedengi.textContent = 'щас нужн денег: 500'
//                 dengi.replaceWith(truedengi)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena = 500
//                 break;
//             }
//         case lv1 === 2:
//             if(sychka < cena){
//                 alert('не хватает денег')
//                 return;
//             }
//             else{
//                 sychka -= 500
//                 lv1 += 1
//                 newlvl1.textContent = `текущий уровень: ${lv1}`
//                 level1.replaceWith(newlvl1)
//                 truedengi.textContent = 'щас нужн денег: 1000'
//                 dengi.replaceWith(truedengi)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena = 1000
//                 break;
//             }
            
//         case lv1 >= 3:
//             if(sychka < cena){
//                 alert('не хватает денег')
//                 return;
//             }
//             else {
//                 sychka -= 1000
//                 lv1 += 1
//                 newlvl1.textContent = `текущий уровень: ${lv1}`
//                 level1.replaceWith(newlvl1)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena = 1000
//                 break;
//             } 
            
//     }
    
//     knopka.removeEventListener('click', jsgovno)
//     mosh++
//     knopka.addEventListener('click', jscal)

    
// })

// ponos.addEventListener('click', () => {
//     switch(true) {
//         case lv2 === 1:
//             if(sychka < cena2){
//                 alert('не хватает денег')
//                 return;
//             }
//             else{    
//                 sychka -= 1000
//                 lv2 += 1
//                 newlvl2.textContent = `текущий уровень: ${lv2}`
//                 level2.replaceWith(newlvl2)
//                 truedenga.textContent = 'щас нужн денег: 5000'
//                 dengi2.replaceWith(truedenga)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena2 = 5000
//                 passiv1()
//                 break;
//             }
        
//         case lv2 === 2:
//             if(sychka < cena2){
//                 alert('не хватает денег')
//                 return;
//             }
//             else{    
//                 clearInterval(pasivv1)
//                 passiv2()
//                 sychka -= 5000
//                 lv2 += 1
//                 newlvl2.textContent = `текущий уровень: ${lv2}`
//                 level2.replaceWith(newlvl2)
//                 truedenga.textContent = 'щас нужн денег: 10000'
//                 dengi2.replaceWith(truedenga)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena2 = 10000
//                 break;
//             }
        
//         case lv2 >= 3:
//             if(sychka < cena2){
//                 alert('не хватает денег')
//                 return;
//             }
//             else{    
//                 clearInterval(pasivv2)
//                 sychka -= 10000
//                 lv2 += 1
//                 newlvl2.textContent = `текущий уровень: ${lv2}`
//                 level2.replaceWith(newlvl2)
//                 truedenga.textContent = 'щас нужн денег: 10000'
//                 dengi2.replaceWith(truedenga)
//                 truetextik.textContent = sychka
//                 tekstik.replaceWith(truetextik)
//                 cena2 = 10000
//                 setInterval(pasiv3, 1000)
//                 break;
//             }
//     }
// })

dep.addEventListener('click', () => {
    let itog = forma.dep_kol.value
    Number(itog)
    // оказывается был метод isNaN
    if(isNaN(itog)) {
        alert('введите число')
    }
    else {
        if(sychka < itog) {
            alert('не хватает денег')
        }
        else {
            sychka -= itog
            truetextik.textContent = sychka
            tekstik.replaceWith(truetextik)
            console.log(Number(kef.value))
            switch(Number(kef.value)){
                case 2:
                    let chokak = getRandomInt(0, 1)
                    if(chokak === 0) {
                        console.log('поражение')
                    }
                    else {
                        console.log('выигрыш')
                        sychka += itog * Number(kef.value)
                        truetextik.textContent = sychka
                        tekstik.replaceWith(truetextik)
                    }
                    break;
                
                case 5:
                    let chokak5 = getRandomInt(0, 5)
                    if(chokak5 === 0) {
                        console.log('выигрыш')
                        sychka += itog * Number(kef.value)
                        truetextik.textContent = sychka
                        tekstik.replaceWith(truetextik)
                    }
                    else {
                        console.log('поражение')
                    }
                    break;

                case 10:
                    let chokak10 = getRandomInt(0, 10)
                    if(chokak10 === 0) {
                        console.log('выигрыш')
                        sychka += itog * Number(kef.value)
                        truetextik.textContent = sychka
                        tekstik.replaceWith(truetextik)
                    }
                    else {
                        console.log('поражение')
                    }
                    break;

                case 100:
                    let chokak100 = getRandomInt(0, 25)
                    if(chokak100 === 0) {
                        console.log('выигрыш')
                        sychka += itog * Number(kef.value)
                        truetextik.textContent = sychka
                        tekstik.replaceWith(truetextik)
                    }
                    else {
                        console.log('поражение')
                    }
                    break;
            }
                
        }
        
    }
})





// РАНЬШЕ ЗДЕСЬ БЫЛ ГОВНОКОД
// но я решил хоть немножко оптимизировать код (как бы это противоестественно не звучало). вообще, реализацией я вдохновился у нейронки (вдохновился, а не как это обычно бывает - полностью скопировал), хоть и идея мне пришла ко мне сама
// я мог бы удалить весь этот лишний мусор, но, честно говоря, мне очень жалко все это удалять, учитывая сколько времени я на это потратил + много комментариев по всему этому просто канули бы в лету, так что я решил все это дело закомментировать. не думаю, что кто то реально будет все это читать, но все же..

// почему то я сделал так, чтобы переменная cvet каждый раз пересоздавалась при ипользовании одной из этих функций. скорее всего, это было потому что иначе оно работать не будет. я надеюсь что это именно из за этого, а не из за того, насколько я конченный

// фон кнопок
fon.addEventListener('click', () => {
    let cvet = castom.i_kastom_fon.value
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.backgroundColor = cvet
    }
    // knopka.style.backgroundColor = cvet
    // kal.style.backgroundColor = cvet
    // ponos.style.backgroundColor = cvet
    // dep.style.backgroundColor = cvet
    // fon.style.backgroundColor = cvet
    // obv.style.backgroundColor = cvet
    // rad.style.backgroundColor = cvet
    // von.style.backgroundColor = cvet
    // tekst.style.backgroundColor = cvet
    // form_fon.style.backgroundColor = cvet
    // tema1.style.backgroundColor = cvet
    // tema2.style.backgroundColor = cvet
    // tema3.style.backgroundColor = cvet
    // tema4.style.backgroundColor = cvet
    // tema5.style.backgroundColor = cvet
    // sekret.style.backgroundColor = cvet
})

// обводка кнопок
obv.addEventListener('click', () => {
    let cvet = castom.i_kastom_obvodka.value
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.borderColor = cvet
    }
    // knopka.style.borderColor = cvet
    // kal.style.borderColor = cvet
    // ponos.style.borderColor = cvet
    // dep.style.borderColor = cvet
    // fon.style.borderColor = cvet
    // obv.style.borderColor = cvet
    // rad.style.borderColor = cvet
    // von.style.borderColor = cvet
    // tekst.style.borderColor = cvet
    // form_fon.style.borderColor = cvet
    // tema1.style.borderColor = cvet
    // tema2.style.borderColor = cvet
    // tema3.style.borderColor = cvet
    // tema4.style.borderColor = cvet
    // tema5.style.borderColor = cvet
    // sekret.style.borderColor = cvet
})

// тут решил также сделать с переменной потому что если честно страшно что то менять в таком проекте

// скругление кнопок
rad.addEventListener('click', () => {
    let radius = `${castom.i_kastom_radius.value}px`
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.borderRadius = radius
    }
    // knopka.style.borderRadius = radius
    // kal.style.borderRadius = radius
    // ponos.style.borderRadius = radius
    // dep.style.borderRadius = radius
    // fon.style.borderRadius = radius
    // obv.style.borderRadius = radius
    // rad.style.borderRadius = radius
    // von.style.borderRadius = radius
    // tekst.style.borderRadius = radius
    // form_fon.style.borderRadius = radius
    // tema1.style.borderRadius = radius
    // tema2.style.borderRadius = radius
    // tema3.style.borderRadius = radius
    // tema4.style.borderRadius = radius
    // tema5.style.borderRadius = radius
    // sekret.style.borderRadius = radius
})

// фон страницы
von.addEventListener('click', () => {
    let cvet = castom.i_castom_von.value
    document.body.style.backgroundColor = cvet;
})

// цвет текста
tekst.addEventListener('click', () => {
    let cvet = castom.i_castom_text.value
    document.body.style.color = cvet
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.color = cvet
    }
    for(let i = 0; i < Object.keys(inpyti).length; i++) {
        inpyti[i].style.color = cvet
    }
    // document.body.style.color = cvet
    // knopka.style.color = cvet
    // kal.style.color = cvet
    // ponos.style.color = cvet
    // dep.style.color = cvet
    // fon.style.color = cvet
    // obv.style.color = cvet
    // rad.style.color = cvet
    // von.style.color = cvet
    // tekst.style.color = cvet
    // form_fon.style.color = cvet
    // tema1.style.color = cvet
    // tema2.style.color = cvet
    // tema3.style.color = cvet
    // tema4.style.color = cvet
    // tema5.style.color = cvet
    // sekret.style.color = cvet
    // inpyt1.style.color = cvet
    // inpyt2.style.color = cvet
    // inpyt3.style.color = cvet
    // inpyt4.style.color = cvet
    // inpyt5.style.color = cvet
    // inpyt6.style.color = cvet
    // kaz_inpyt.style.color = cvet
    // kef.style.color = cvet
})

// фон полей
form_fon.addEventListener('click', () => {
    let cvet = castom.i_castom_fn.value
    for(let i = 0; i < Object.keys(inpyti).length; i++) {
        inpyti[i].style.backgroundColor = cvet
    }
    // inpyt1.style.backgroundColor = cvet
    // inpyt2.style.backgroundColor = cvet
    // inpyt3.style.backgroundColor = cvet
    // inpyt4.style.backgroundColor = cvet
    // inpyt5.style.backgroundColor = cvet
    // inpyt6.style.backgroundColor = cvet
    // kaz_inpyt.style.backgroundColor = cvet
    // kef.style.backgroundColor = cvet
})


// функция для смены темы. какое же это адское хрючево, больно на это смотреть. справедливости ради, изначально я хотел это все копировать для каждой темы, но слава богу хотя бы здесь здравый смысл восторжествовал. когда нибудь, я обязательно перепишу этот код в нормальный. когда нибудь...
// если что, комментарий сверху относится к старому коду. так что все-таки переписал
function smena(fon_, obv_, rad_, fon_str, text_, fon_form) {
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.backgroundColor = fon_
    }
    // knopka.style.backgroundColor = fon_
    // kal.style.backgroundColor = fon_
    // ponos.style.backgroundColor = fon_
    // dep.style.backgroundColor = fon_
    // fon.style.backgroundColor = fon_
    // obv.style.backgroundColor = fon_
    // rad.style.backgroundColor = fon_
    // von.style.backgroundColor = fon_
    // tekst.style.backgroundColor = fon_
    // form_fon.style.backgroundColor = fon_
    // tema1.style.backgroundColor = fon_
    // tema2.style.backgroundColor = fon_
    // tema3.style.backgroundColor = fon_
    // tema4.style.backgroundColor = fon_
    // tema5.style.backgroundColor = fon_
    // sekret.style.backgroundColor = fon_

    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.borderColor = obv_
    }
    // knopka.style.borderColor = obv_
    // kal.style.borderColor = obv_
    // ponos.style.borderColor = obv_
    // dep.style.borderColor = obv_
    // fon.style.borderColor = obv_
    // obv.style.borderColor = obv_
    // rad.style.borderColor = obv_
    // von.style.borderColor = obv_
    // tekst.style.borderColor = obv_
    // form_fon.style.borderColor = obv_
    // tema1.style.borderColor = obv_
    // tema2.style.borderColor = obv_
    // tema3.style.borderColor = obv_
    // tema4.style.borderColor = obv_
    // tema5.style.borderColor = obv_
    // sekret.style.borderColor = obv_

    if (rad_.includes('px')) {
        console.log(1)
        for(let i = 0; i < Object.keys(knopki).length; i++) {
            knopki[i].style.borderRadius = rad_
        } 
    }
    else {
        for(let i = 0; i < Object.keys(knopki).length; i++) {
            knopki[i].style.borderRadius = `${rad_}px`
        }
    }
    
    // knopka.style.borderRadius = `${rad_}px`
    // kal.style.borderRadius = `${rad_}px`
    // ponos.style.borderRadius = `${rad_}px`
    // dep.style.borderRadius = `${rad_}px`
    // fon.style.borderRadius = `${rad_}px`
    // obv.style.borderRadius = `${rad_}px`
    // rad.style.borderRadius = `${rad_}px`
    // von.style.borderRadius = `${rad_}px`
    // tekst.style.borderRadius = `${rad_}px`
    // form_fon.style.borderRadius = `${rad_}px`
    // tema1.style.borderRadius = `${rad_}px`
    // tema2.style.borderRadius = `${rad_}px`
    // tema3.style.borderRadius = `${rad_}px`
    // tema4.style.borderRadius = `${rad_}px`
    // tema5.style.borderRadius = `${rad_}px`
    // sekret.style.borderRadius = `${rad_}px`

    document.body.style.backgroundColor = fon_str

    document.body.style.color = text_
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.color = text_
    }
    for(let i = 0; i < Object.keys(inpyti).length; i++) {
        inpyti[i].style.color = text_
    }
    // document.body.style.color = text_
    // knopka.style.color = text_
    // kal.style.color = text_
    // ponos.style.color = text_
    // dep.style.color = text_
    // fon.style.color = text_
    // obv.style.color = text_
    // rad.style.color = text_
    // von.style.color = text_
    // tekst.style.color = text_
    // form_fon.style.color = text_
    // tema1.style.color = text_
    // tema2.style.color = text_
    // tema3.style.color = text_
    // tema4.style.color = text_
    // tema5.style.color = text_
    // sekret.style.color = text_
    // inpyt1.style.color = text_
    // inpyt2.style.color = text_
    // inpyt3.style.color = text_
    // inpyt4.style.color = text_
    // inpyt5.style.color = text_
    // inpyt6.style.color = text_
    // kaz_inpyt.style.color = text_
    // kef.style.color = text_

    for(let i = 0; i < Object.keys(inpyti).length; i++) {
        inpyti[i].style.backgroundColor = fon_form
    }
    // inpyt1.style.backgroundColor = fon_form
    // inpyt2.style.backgroundColor = fon_form
    // inpyt3.style.backgroundColor = fon_form
    // inpyt4.style.backgroundColor = fon_form
    // inpyt5.style.backgroundColor = fon_form
    // inpyt6.style.backgroundColor = fon_form
    // kaz_inpyt.style.backgroundColor = fon_form
    // kef.style.backgroundColor = fon_form
}

tema1.addEventListener('click', () => {
    smena('black', 'white', '5', 'black', 'white', 'gray')
})

tema2.addEventListener('click', () => {
    smena('', '', '', '', '', '')
    for(let i = 0; i < Object.keys(knopki).length; i++) {
        knopki[i].style.borderRadius = ''
    }
    
    // пришлось и тут наговнокодить, но тут как будто бы даже не во мне проблема, а в js, который не принимает значения без приписки px (господи как же я ненавижу этот язык)
    // knopka.style.borderRadius = ''
    // kal.style.borderRadius = ''
    // ponos.style.borderRadius = ''
    // dep.style.borderRadius = ''
    // fon.style.borderRadius = ''
    // obv.style.borderRadius = ''
    // rad.style.borderRadius = ''
    // von.style.borderRadius = ''
    // tekst.style.borderRadius = ''
    // form_fon.style.borderRadius = ''
    // tema1.style.borderRadius = ''
    // tema2.style.borderRadius = ''
    // tema3.style.borderRadius = ''
    // tema4.style.borderRadius = ''
    // tema5.style.borderRadius = ''
    // sekret.style.borderRadius = ''
})

tema3.addEventListener('click', () => {
    smena('yellow', 'red', '5', 'orange', 'red', 'yellow')
})

tema4.addEventListener('click', () => {
    smena('cyan', 'blue', '5', 'cyan', 'white', 'blue')
})

tema5.addEventListener('click', () => {
    smena('#8c3a03', '#8c3a03', '5', 'green', '#5dfc00', '#8c3a03')
})





// не ожидал, что это будет настолько просто сделать, но сохранения готовы. теперь это уже можно действительно называть более-менее полноценной игрой

// сохранение прогресса
sohranenie.addEventListener('click', () => {
    kol_save += 1
    let s_data = {
        d_kol: sychka,
        lvl1: lv1,
        lvl2: lv2,
        cena_1: cena,
        cena_2: cena2,
        kast1: knopka.style.backgroundColor,
        kast2: knopka.style.borderColor,
        kast3: knopka.style.borderRadius,
        kast4: document.body.style.backgroundColor,
        kast5: knopka.style.color,
        kast6: inpyt1.style.backgroundColor
    }
    let s_blob = new Blob([JSON.stringify(s_data, null, 2)], {type: 'application/json'})
    let a = document.createElement('a')
    let url = URL.createObjectURL(s_blob)
    a.href = url
    a.download = `save ${kol_save}.json`
    a.click()
    // по идее, можно удалять и без setTimeout, но нейронка сказала, что так надежнее, а кто я такой чтобы с ней спорить
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 100);
})

// загрузка сохранений
zagruzka.addEventListener('change', async () => {
    let file = zagruzka.files[0]
    if(file.type === 'application/json') {
        let z_save = await file.text()
        let zagr_save = JSON.parse(z_save)
        sychka = zagr_save.d_kol
        truetextik.textContent = sychka
        tekstik.replaceWith(truetextik)
        smena(zagr_save.kast1, zagr_save.kast2, zagr_save.kast3, zagr_save.kast4, zagr_save.kast5, zagr_save.kast6)
        if (zagr_save.kast3 === '') {
            for(let i = 0; i < Object.keys(knopki).length; i++) {
                knopki[i].style.borderRadius = ''
            }
        }
        lv1 = 1
        cena = 100
        for(let i = 0; i < zagr_save.lvl1 - 1; i++) {
            cena = Math.floor(cena * 1.1)
            lv1++
            mosh++
        }
        truedengi.textContent = `щас нужн денег: ${cena}`
        dengi.replaceWith(truedengi)
        newlvl1.textContent = `текущий уровень: ${lv1}`
        level1.replaceWith(newlvl1)

        lv2 = 1
        cena2 = 1000
        for(let i = 0; i < zagr_save.lvl2 - 1; i++) {
            cena2 = Math.floor(cena2 * 1.1)
            lv2++
            passiv(Math.floor(lv2 * 1.5), passiv_)
        }
        newlvl2.textContent = `текущий уровень: ${lv2}`
        level2.replaceWith(newlvl2)
        truedenga.textContent = `щас нужн денег: ${cena2}`
        dengi2.replaceWith(truedenga)
    }
    else {
        alert('загрузите json файл')
    }
    
})

// секретные темы. выйдут в следующей обнове
// не вышли... но когда-нибудь...
// sekret.addEventListener('click', () => {
//     if(sychka < 1000000) {
//         alert('недостаточно денег')
//     }
//     else {
//         sychka -= 1000000
//         sekret.remove()
//         sekr.after(s_tema1)
//     }
// })

// это украденный код ↓↓↓
// p.s. но подредаченный (было бы странно если бы нормальный человек давал такие названия переменным)

// kef.addEventListener('change', () => {
//     let chmo = this.value
//     console.log(chmo)
// })