var passiv1;
var passiv2;
let sychka = 0
let mosh = 0
let cena = 100
let cena2 = 1000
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

// без понятия зачем нужны 2 разных функции с почти одинаковым действием(это можно было законтрить, но мне лень)

const jsgovno = () => {
    sychka++
    truetextik.textContent = sychka
    tekstik.replaceWith(truetextik)
}

const jscal = () => {
    sychka++
    truetextik.textContent = sychka += mosh
    tekstik.replaceWith(truetextik)
}

const pasiv1 = () => {
    sychka += 10
    truetextik.textContent = sychka
    tekstik.replaceWith(truetextik)
}

const pasiv2 = () => {
    sychka += 100
    truetextik.textContent = sychka
    tekstik.replaceWith(truetextik)
}

const pasiv3 = () => {
    sychka += 1000
    truetextik.textContent = sychka
    tekstik.replaceWith(truetextik)
}

// эта конченная мразь не давала мне использовать clearInterval() пока я не сделал все эти махинации. худший язык программирования в моей жизни

function passiv1() {
    pasivv1 = setInterval(pasiv1, 1000)
}

function passiv2() {
    pasivv2 = setInterval(pasiv2, 1000)
}


// эту функцию я украл подчистую
function getRandomInt(min, max) {
    min = Math.ceil(min); 
    max = Math.floor(max); 
    return Math.floor(Math.random() * (max - min + 1)) + min; 
}

knopka.addEventListener('click', jsgovno)

kal.addEventListener('click', () => {
    // адский говнокод
    switch(cena) {
        case 100:
            if(sychka < cena){
                alert('не хватает денег')
                return;
            }
            else{    
                sychka -= 100
                truedengi.textContent = 'щас нужн денег: 500'
                dengi.replaceWith(truedengi)
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena = 500
                break;
            }
        case 500:
            if(sychka < cena){
                alert('не хватает денег')
                return;
            }
            else{
                sychka -= 500
                truedengi.textContent = 'щас нужн денег: 1000'
                dengi.replaceWith(truedengi)
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena = 1000
                break;
            }
            
        case 1000:
            if(sychka < cena){
                alert('не хватает денег')
                return;
            }
            else {
                sychka -= 1000
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena = 1000
                break;
            } 
            
    }
    
    knopka.removeEventListener('click', jsgovno)
    mosh++
    knopka.addEventListener('click', jscal)

    
})

ponos.addEventListener('click', () => {
    switch(cena2) {
        case 1000:
            if(sychka < cena2){
                alert('не хватает денег')
                return;
            }
            else{    
                sychka -= 1000
                truedenga.textContent = 'щас нужн денег: 5000'
                dengi2.replaceWith(truedenga)
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena2 = 5000
                passiv1()
                break;
            }
        
        case 5000:
            if(sychka < cena2){
                alert('не хватает денег')
                return;
            }
            else{    
                clearInterval(pasivv1)
                passiv2()
                sychka -= 5000
                truedenga.textContent = 'щас нужн денег: 10000'
                dengi2.replaceWith(truedenga)
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena2 = 10000
                break;
            }
        
            case 10000:
                if(sychka < cena2){
                alert('не хватает денег')
                return;
            }
            else{    
                clearInterval(pasivv2)
                sychka -= 10000
                truedenga.textContent = 'щас нужн денег: 10000'
                dengi2.replaceWith(truedenga)
                truetextik.textContent = sychka
                tekstik.replaceWith(truetextik)
                cena2 = 10000
                setInterval(pasiv3, 1000)
                break;
            }
    }
})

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

fon.addEventListener('click', () => {
    let cvet = castom.i_kastom_fon.value
    knopka.style.backgroundColor = cvet
    kal.style.backgroundColor = cvet
    ponos.style.backgroundColor = cvet
    dep.style.backgroundColor = cvet
    fon.style.backgroundColor = cvet
    obv.style.backgroundColor = cvet
})

obv.addEventListener('click', () => {
    let cvet = castom.i_kastom_obvodka.value
    knopka.style.borderColor = cvet
    kal.style.borderColor = cvet
    ponos.style.borderColor = cvet
    dep.style.borderColor = cvet
    fon.style.borderColor = cvet
    obv.style.borderColor = cvet
})

// это украденный код ↓↓↓
// p.s. но подредаченный (было бы странно если бы нормальный человек давал такие названия переменным)

// kef.addEventListener('change', () => {
//     let chmo = this.value
//     console.log(chmo)
// })