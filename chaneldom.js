// 1._________________________________________________________________________
const heading = document.createElement('div')
heading.id = 'head'
const ul = document.createElement('ul')
ul.id = "unordered"
const array = ["HOME", "FRAGRANCE", "WATCH", "FASHION", "SKIN-CARE"]

array.forEach (function name (listItem) {
const li = document.createElement('li')
li.innerHTML = listItem
ul.appendChild(li)
})
heading.appendChild(ul)
document.getElementById('main').appendChild(heading)
// _______________________________
const leftHead = document.createElement('div')
leftHead.id = 'leftHead'
const image = document.createElement('img')
image.id ='chanellogo'
image.src = "chanellogo.png"
leftHead.appendChild(image)
document.getElementById('head').appendChild(leftHead)
// 2.____________________________________________________________________________
const mistOne = document.createElement('div')
mistOne.id = 'mistOne'
const imageOne = document.createElement('img')
imageOne.id = "imageOne"
imageOne.src = 'mistone.webp'
mistOne.appendChild(imageOne)
document.getElementById('main').appendChild(mistOne)
// _____________________
const mistText = document.createElement('h1')
mistText.id = 'headingTwo'
mistText.innerHTML = "COCO MADEMOISELLE"
mistOne.appendChild(mistText)
document.getElementById('main').appendChild(mistOne)
// ___________________
const frag = document.createElement('h2')
frag.id = 'frag'
frag.innerHTML = "fragrance"
mistOne.appendChild(frag)
document.getElementById('main').appendChild(mistOne)
// ___________________
const button = document.createElement('button')
button.id = 'firstButton'
button.innerHTML = 'Shop Now'
mistOne.appendChild(button)
document.getElementById('main').appendChild(mistOne)
// 3._____________________________________________________________________________
const mistTwo = document.createElement('div')
mistTwo.id = 'mistTwo'
const imageTwo = document.createElement('img')
imageTwo.id = "imageTwo"
imageTwo.src = 'misttwo.webp'
mistTwo.appendChild(imageTwo)
document.getElementById('main').appendChild(mistTwo)
// _____________________
const mistTwoText = document.createElement('h1')
mistTwoText.id = 'headingThree'
mistTwoText.innerHTML = "Fragrance"
mistTwo.appendChild(mistTwoText)
document.getElementById('main').appendChild(mistTwo)
// ___________________
const content = document.createElement('p')
content.id = 'content'
content.innerHTML = 'Perfumes are classified into 5 main groups loosely based on <br> their concentration of aromatic compound <br><br> Eau de toilette has a low concentration of essential oils and a <br> high concentration of alcohol. It dissipates quickly and lasts 2 to <br> 3 hours. It is a cheaper option and often used for daywear.<br>' 
mistTwo.appendChild(content)
document.getElementById('main').appendChild(mistTwo)
// ___________________
const secondButton = document.createElement('button')
secondButton.id = 'secondButton'
secondButton.innerHTML = 'Read More'
mistTwo.appendChild(secondButton)
document.getElementById('main').appendChild(mistTwo)
// ___________________
const skinCare = document.createElement('h1')
skinCare.id = 'skinCare'
skinCare.innerHTML = "<b> SkinCare <b>"
mistTwo.appendChild(skinCare)
document.getElementById('main').appendChild(mistTwo)

const skinCareContent = document.createElement('p')
skinCareContent.id = 'skinCareContent'
skinCareContent.innerHTML = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sequi, ipsum? Lorem ipsum dolor sit amet consectetur adipisicing <br> elit. Ducimus beatae exercitationem temporibus maxime numquam corporis explicabo sit non dolor doloremque quis, <br> magnam, id possimus soluta!"
mistTwo.appendChild(skinCareContent)
document.getElementById('main').appendChild(mistTwo)
// 4._____________________________________________________________________________
const divThree = document.createElement('div')
divThree.id = 'divThree'
const proOne = document.createElement('img')
proOne.id = 'proOne'
proOne.src = 'proOne.jpg'
divThree.appendChild(proOne)

const proTwo = document.createElement('img')
proTwo.id = 'proTwo'
proTwo.src = 'proTwo.webp'
divThree.appendChild(proTwo)

const proThree = document.createElement('img')
proThree.id = 'proThree'
proThree.src = 'proThree.webp'
divThree.appendChild(proThree)

const proFour = document.createElement('img')
proFour.id = 'proFour'
proFour.src = 'proFour.jpg'
divThree.appendChild(proFour)

const proFive = document.createElement('img')
proFive.id = 'proFive'
proFive.src = 'proFive.jpg'
divThree.appendChild(proFive)

const proSix = document.createElement('img')
proSix.id = 'proSix'
proSix.src = 'proSix.webp'
divThree.appendChild(proSix)

const proSeven = document.createElement('img')
proSeven.id = 'proSeven'
proSeven.src = 'proSeven.avif'
divThree.appendChild(proSeven)

const proEight = document.createElement('img')
proEight.id = 'proEight'
proEight.src = 'proEight.jpeg'
divThree.appendChild(proEight)

const proNine = document.createElement('img')
proNine.id = 'proNine'
proNine.src = 'proNine.jpg'
divThree.appendChild(proNine)
document.getElementById('main').appendChild(divThree)
// 5.____________________________________________________________________
const divFour = document.createElement('div')
divFour.id =  'divFour'
// __________________________________
const divFourHeading = document.createElement('div')
divFourHeading.id =  'divFourHeading'

const chanelPro = document.createElement('p')
chanelPro.id = "chanelPro"
chanelPro.innerHTML = 'CHANEL PRODUCTS'
divFourHeading.appendChild(chanelPro)
divFour.appendChild(divFourHeading)
// ____________________________________
const divFourBlock = document.createElement('div')
divFourBlock.id =  'divFourBlock'
// ____________________________________
const blockOne = document.createElement('div')
blockOne.id =  'blockOne'

const watchHeading= document.createElement('h2')
watchHeading.id = 'watchHeading'
watchHeading.innerHTML = "Watch"
blockOne.appendChild(watchHeading)

const watchContent = document.createElement('p')
watchContent.id = 'watchContent'
watchContent.innerHTML = 'Exerci tation ullamcorper suscipit lobortis <br> nisl ut aliquip ex ea'
blockOne.appendChild(watchContent)

const watchButton = document.createElement('button')
watchButton.id = 'watchButton'
watchButton.innerHTML = 'Read More'
blockOne.appendChild(watchButton)
divFourBlock.appendChild(blockOne)
divFour.appendChild(divFourBlock)
document.getElementById('main').appendChild(divFour)
// __________________________________________________________________
const blockTwo = document.createElement('div')
blockTwo.id =  'blockTwo'

const erHeading= document.createElement('h2')
erHeading.id = 'erHeading'
erHeading.innerHTML = "Ear Rings"
blockTwo.appendChild(erHeading)

const erContent = document.createElement('p')
erContent.id = 'erContent'
erContent.innerHTML = 'Exerci tation ullamcorper suscipit lobortis <br> nisl ut aliquip ex ea'
blockTwo.appendChild(erContent)

const erButton = document.createElement('button')
erButton.id = 'watchButton'
erButton.innerHTML = 'Read More'
blockTwo.appendChild(erButton)
divFourBlock.appendChild(blockTwo)
divFour.appendChild(divFourBlock)
document.getElementById('main').appendChild(divFour)
// _________________________________________________________________
const blockThree = document.createElement('div')
blockThree.id =  'blockThree'

const purseHeading= document.createElement('h2')
purseHeading.id = 'purseHeading'
purseHeading.innerHTML = "Purses"
blockThree.appendChild(purseHeading)

const purseContent = document.createElement('p')
purseContent.id = 'purseContent'
purseContent.innerHTML = 'Exerci tation ullamcorper suscipit lobortis <br> nisl ut aliquip ex ea'
blockThree.appendChild(purseContent)

const purseButton = document.createElement('button')
purseButton.id = 'purseButton'
purseButton.innerHTML = 'Read More'
blockThree.appendChild(purseButton)
divFourBlock.appendChild(blockThree)
divFour.appendChild(divFourBlock)
document.getElementById('main').appendChild(divFour)
// 6._________________________________________________________________
const divFive = document.createElement('div')
divFive.id =  'divFive'
// __________________________________
const divFiveHeading = document.createElement('div')
divFiveHeading.id =  'divFiveHeading'

const contact = document.createElement('h1')
contact.id = "contact"
contact.innerHTML = 'Contact-Us'
divFiveHeading.appendChild(contact)
divFive.appendChild(divFiveHeading)
document.getElementById('main').appendChild(divFive)
// ___________________________________
const divFiveBlock = document.createElement('div')
divFiveBlock.id =  'divFiveBlock'
// ____________________________________
const firstFive = document.createElement('div')
firstFive.id =  'firstFive'
const form = document.createElement('form')
form.id = "form"

const formOne = document.createElement('div')
formOne.id = 'formOne'
const inputOne = document.createElement('input')
inputOne.id = 'inputOne'
inputOne.class = 'firstInput'
inputOne.type = 'text'
inputOne.name = 'Fullname'
inputOne.placeholder = 'Fullname'
formOne.appendChild(inputOne)

const formTwo = document.createElement('div')
formTwo.id = 'formTwo'
const inputTwo = document.createElement('input')
inputTwo.id = 'inputTwo'
inputTwo.class = 'firstInput'
inputTwo.type = 'contact'
inputTwo.name = 'number'
inputTwo.placeholder = 'Contact No.'
formTwo.appendChild(inputTwo)

const formThree = document.createElement('div')
formThree.id = 'formThree'
const inputThree = document.createElement('input')
inputThree.id = 'inputThree'
inputThree.class = 'input'
inputThree.type = 'text'
inputThree.name = 'mail'
inputThree.placeholder = 'Email'
formThree.appendChild(inputThree)

const formFive = document.createElement('textarea')
formFive.id = 'formFive'
formFive.name = 'message'
formFive.placeholder = 'Write your message here....'
formFive.rows = 3;
formFive.cols = 30;
const inputFive = document.createElement('button')
inputFive.id = 'lastButton'
inputFive.innerText = 'Submit'
formFive.appendChild(inputFive)

const inputFour = document.createElement('button')
inputFour.id = 'inputFour'
inputFour.innerText = 'Submit'

form.appendChild(formOne)
form.appendChild(formTwo)
form.appendChild(formThree)
form.appendChild(formFive)
form.appendChild(inputFour) 

firstFive.appendChild(form)
divFiveBlock.appendChild(firstFive)
// _________________________
const secondFive = document.createElement('div')
secondFive.id = 'secondFive'

const map = document.createElement('img')
map.id =  'map'
map.src = 'map.jpg' 
secondFive.appendChild(map)
divFiveBlock.appendChild(secondFive)
divFive.appendChild(divFiveBlock)
document.getElementById('main').appendChild(divFive)
// 7.Footer_______________________________________________________________
const footer = document.createElement('div')
footer.id = 'footer'
// ________________________
const footerOne = document.createElement('div')
footerOne.id = 'footerOne'

const oneHeading = document.createElement('h2')
oneHeading.id = 'oneHeading'
oneHeading.innerHTML = 'About-Us'
footerOne.appendChild(oneHeading)
footer.appendChild(footerOne)

const oneContent = document.createElement('p')
oneContent.id = 'oneContent'
oneContent.innerHTML = 'Lorem ipsum is a placeholder text commonly<br> used in graphic design, publishing, and <br> web development to occupy space in layouts <br> where the final content is not yet available'
footerOne.appendChild(oneContent)
footer.appendChild(footerOne)
document.getElementById('main').appendChild(footer)
// ________________________
const footerTwo = document.createElement('div')
footerTwo.id = 'footerTwo'

const twoHeading = document.createElement('h2')
twoHeading.id = 'twoHeading'
twoHeading.innerHTML = 'Menu'
footerTwo.appendChild(twoHeading)
footer.appendChild(footerTwo)

const twoContentHome = document.createElement('p')
twoContentHome.id = 'homeContent'
twoContentHome.innerHTML = 'Home'
footerTwo.appendChild(twoContentHome)

const twoContentGallery = document.createElement('p')
twoContentGallery.id = 'galleryContent'
twoContentGallery.innerHTML = 'Gallery'
footerTwo.appendChild(twoContentGallery)

const twoContentAbout = document.createElement('p')
twoContentAbout.id = 'aboutContent'
twoContentAbout.innerHTML = 'About-Us'
footerTwo.appendChild(twoContentAbout)

const twoContentContact = document.createElement('p')
twoContentContact.id = 'contactContent'
twoContentContact.innerHTML = 'Contact-Us'
footerTwo.appendChild(twoContentContact)

const twoContentServices = document.createElement('p')
twoContentServices.id = 'servicesContent'
twoContentServices.innerHTML = 'Services'
footerTwo.appendChild(twoContentServices)
// ________________________
const footerThree = document.createElement('div')
footerThree.id = 'footerThree'

const threeHeading = document.createElement('h2')
threeHeading.id = 'linkHeading'
threeHeading.innerHTML = 'Useful-Links'
footerThree.appendChild(threeHeading)
footer.appendChild(footerThree)

const twitter = document.createElement('p')
twitter.id = 'twitter'
twitter.innerHTML = 'Twitter'
footerThree.appendChild(twitter)

const youtube = document.createElement('p')
youtube.id = 'youtube'
youtube.innerHTML = 'YouTube'
footerThree.appendChild(youtube)

const email = document.createElement('p')
email.id = 'email'
email.innerHTML = 'Email'
footerThree.appendChild(email)

const tempor = document.createElement('p')
tempor.id = 'tempor'
tempor.innerHTML = 'Tempor'
footerThree.appendChild(tempor)

const links = document.createElement('p')
links.id = 'tempor'
links.innerHTML = 'Google-Links'
footerThree.appendChild(links)
// ________________________

const footerFour = document.createElement('div')
footerFour.id = 'footerFour'

const fourHeading = document.createElement('h2')
fourHeading.id = 'lastHeading'
fourHeading.innerHTML = 'Contact-Us'
footerFour.appendChild(fourHeading)
footer.appendChild(footerFour)

const addOne = document.createElement('p')
addOne.id = 'addOne'
addOne.innerHTML = 'Address: California (USA)'
footerFour.appendChild(addOne)

const addTwo = document.createElement('p')
addTwo.id = 'addTwo'
addTwo.innerHTML = 'Call: +01-9376338372'
footerFour.appendChild(addTwo)

const addThree = document.createElement('p')
addThree.id = 'addThree'
addThree.innerHTML = 'Email: usasupport@gmail.com'
footerFour.appendChild(addThree)
// 8.ending____________________________________________________________________
const end = document.createElement('div')
end.id = 'end'
const lastpara = document.createElement('p')
lastpara.id = 'lastpara'
lastpara.innerHTML = 'All ©  Rights Reserved. Design by Jyoti Patel'
end.appendChild(lastpara)
document.getElementById('main').appendChild(end)
// ___________________________________________________________________________-









