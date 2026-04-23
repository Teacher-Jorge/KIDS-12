const letter1 = document.getElementById('letter1')
const letter2 = document.getElementById('letter2')
const letter3 = document.getElementById('letter3')
const letter4 = document.getElementById('letter4')
const letter5 = document.getElementById('letter5')
const letter6 = document.getElementById('letter6')
const letter7 = document.getElementById('letter7')



const pic = document.getElementById('pic')

const misslet1 = document.getElementById('misslet1')
const misslet2 = document.getElementById('misslet2')

const check1 = document.getElementById('check1')
const check2 = document.getElementById('check2')

const video = document.getElementById('video-clip')

const caption = document.getElementById('caption')
const caption2 = document.getElementById('caption2')

video.addEventListener('click', function() {
    video.play()
    setTimeout(() => {
        caption.style.visibility = 'visible'
    }, 5000);

    setTimeout(() => {
        caption.style.visibility = 'hidden'
    }, 8000);

    setTimeout(() => {
        caption2.style.visibility = 'visible'
    }, 4000);

    setTimeout(() => {
        caption2.style.visibility = 'hidden'
    }, 7500);
})

pic.addEventListener('click', function() {
    const imgSound = document.getElementById('pic-sound')
    imgSound.play()
})

letter1.addEventListener('keyup', (e) => {
    if (letter1.value === "L" || letter1.value === "l") {
        letter1.style.backgroundColor = 'lime'
        letter1.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter1.disabled = true
        letter2.focus()
    }
    else { letter1.style.backgroundColor = 'red'
           letter1.style.color = 'yellow'
             const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter2.addEventListener('keyup', (e) => {
    if (letter2.value === "A" || letter2.value === "a") {
        letter2.style.backgroundColor = 'lime'
        letter2.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter2.disabled = true
        letter3.focus()
    }
    else { letter2.style.backgroundColor = 'red'
           letter2.style.color = 'yellow'
             const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter3.addEventListener('keyup', (e) => {
    if (letter3.value === "S" || letter3.value === "s") {
        letter3.style.backgroundColor = 'lime'
        letter3.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter3.disabled = true
        letter4.focus()
    }
    else { letter3.style.backgroundColor = 'red'
           letter3.style.color = 'yellow' 
           const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter4.addEventListener('keyup', (e) => {
    if (letter4.value === "A" || letter4.value === "a") {
        letter4.style.backgroundColor = 'lime'
        letter4.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter4.disabled = true
        letter5.focus()
    }
    else { letter4.style.backgroundColor = 'red'
           letter4.style.color = 'yellow'
            const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter5.addEventListener('keyup', (e) => {
    if (letter5.value === "G" || letter5.value === "g") {
        letter5.style.backgroundColor = 'lime'
        letter5.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter5.disabled = true
        letter6.focus()
    }
    else { letter5.style.backgroundColor = 'red'
           letter5.style.color = 'yellow'
            const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter6.addEventListener('keyup', (e) => {
    if (letter6.value === "N" || letter6.value === "n") {
        letter6.style.backgroundColor = 'lime'
        letter6.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter6.disabled = true
        letter7.focus()
    }
    else { letter6.style.backgroundColor = 'red'
           letter6.style.color = 'yellow'
            const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter7.addEventListener('keyup', (e) => {
    if (letter7.value === "A" || letter7.value === "a") {
        letter7.style.backgroundColor = 'lime'
        letter7.style.color = 'fuchsia'
        const audio = document.getElementById('right2')
        audio.play()
        letter7.disabled = true
        misslet1.focus()
        createConfetti()
    }
    else { letter7.style.backgroundColor = 'red'
           letter7.style.color = 'yellow'
            const audio = document.getElementById('wrong')
           audio.play()
        }
})

misslet1.addEventListener('keyup', (e) => {
    if (misslet1.value === "L" || misslet1.value === "l") {
        createConfetti()
        check1.style.visibility = 'visible'
        const audio = document.getElementById('right2')
        audio.play()
        misslet2.focus()
    }
})

misslet2.addEventListener('keyup', (e) => {
    if (misslet2.value === "A" || misslet2.value === "a") {
        createConfetti()
        check2.style.visibility = 'visible'
        const audio = document.getElementById('right2')
        audio.play()
    }
})


