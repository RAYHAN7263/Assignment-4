# JavaScript Assignment Questions & Answers

### 1. Difference between getElementById, getElementsByClassName, and querySelector
- **getElementById:** Eta diye shudhu ekta nirdishto ID-ke dhora jay. Eta khub fast kaj kore kintu shudhu ekta element-er jonnoi kaj kore.
- **getElementsByClassName:** Eta diye eki class-er onekgulo element-ke eksathe dhora jay. Eta amader ekta list-er moto (HTMLCollection) result dey.
- **querySelector:** Eta diye CSS selector (moto .class ba #id) bebohar kore element dhora jay. Eta shudhu prothom element-ta khuje ber kore. Ar **querySelectorAll** diye oi selector-er sob element dhora jay.

### 2. How to create and insert a new element into the DOM?
DOM-e notun element add kora khub shohoj:
1. Prothome `document.createElement('div')` diye notun tag banate hoy.
2. Tarpor `innerText` ba `classList.add()` diye tar vitor lekha ba class add korte hoy.
3. Shob sheshe `appendChild()` diye oi notun element-ta ke parent element-er vitor dhukiye dite hoy.

### 3. What is Event Bubbling? And how does it work?
Event Bubbling hocche emon ekta jinish, jekhane ami jodi kono choto element-e (dhoren ekta button) click kori, tobe sei click event-ta tar upor-er parent element-er kacheo pouchay jay. Eta niche theke upore pani-r budbuder (bubble) moto pouchay bole eke Event Bubbling bole.

### 4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation holo prottekta child element-e alada alada kore event listener na diye, tader main parent-e ekta common event listener dewa.
**Eta keno useful:**
- Onek gulo element-e alada alada event listener dewa lage na, tai memory bache.
- Notun kono data dynamically add korle shekhane alada kore event add korar dorkar hoy na.

### 5. What is the difference between preventDefault() and stopPropagation()?
- **preventDefault():** Eta bebohar kora hoy browser-er default kono kaj bondho korar jonno. Jemon: link-e click korle onno page-e jawa ba form submit hole refresh howa atkate eta lage.
- **stopPropagation():** Eta bebohar kora hoy Event Bubbling thamanor jonno. Orthath, ami jodi chai amar click-er khobor jeno upor-er parent-er kache na pouchay, tokhon eta bebohar kori.