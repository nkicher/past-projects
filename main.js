const search = document.getElementById('search');
const title = document.getElementById('title');
const cards = document.getElementById('cards');
const scrollSpyMain = document.getElementById('scrollSpyMain');
const pbi = document.getElementById('pbi');
const searchArea = document.getElementById('searchArea');
const subDesc = document.getElementById('subDesc');



function main() {

    buildProjectCards(''); 
    addPastProjectsCL();
    addClickListeners();
    addSearchListener();
}



function cacheAndAttachImages(imageUrls, containerId) {
  // Get the container element from the DOM
  const container = document.getElementById(containerId);
  if (!container) {
    return Promise.reject(new Error(`Container with ID "${containerId}" not found.`));
  }

  const promises = imageUrls.map(url => {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.src = url;

      image.onload = () => {
        window.imagesCache = window.imagesCache || {};
        window.imagesCache[url] = image; // Cache the loaded image  
        // Append the loaded image to the hidden container
        // container.appendChild(image);
        // console.log(`Image loaded, cached, and attached: ${url}`);
        // resolve(image);
      };
      
      image.onerror = () => {
        console.error(`Failed to load image: ${url}`);
        reject(new Error(`Failed to load image: ${url}`));
      };
    });
  });

  return Promise.all(promises);
}

function addSearchListener() {
    const inputField = document.getElementById('search');
    const clearButton = document.getElementById('clearButton');

    // Show/hide the clear button based on input content
    inputField.addEventListener('input', function() {
        const term = search.value;
        buildProjectCards(term);

        if (inputField.value.length > 0) {
            clearButton.style.display = 'block';
        } else {
            clearButton.style.display = 'none';
        }
    });

    // Clear the input field when the button is clicked
    clearButton.addEventListener('click', function() {
        inputField.value = '';
        clearButton.style.display = 'none'; // Hide button after clearing
        inputField.focus(); // Optional: return focus to the input
        buildProjectCards('');
    });

    // Initial check in case there's pre-filled content
    if (inputField.value.length > 0) {
        clearButton.style.display = 'block';
    }
}

// navigate back to main search page
function addPastProjectsCL() {
    title.addEventListener('click', e => {
        document.getElementById('grandTotalStepCount').innerHTML = '';
        window.addEventListener( "wheel", handleScroll, { passive: false });
        cards.style.display  = 'flex';
        scrollSpyMain.style.display  = 'none';
        pbi.style.display  = 'none';
        searchArea.style.display  = 'flex';
        subDesc.style.display  = 'flex';
    });
}

// creates html element id
function createId(menuHeading) {
    return menuHeading.replace(/[^a-zA-Z0-9]/g, '');
}

// create step label in scrollSpy body
function createSteps(steps, lastSection) {
    let retval = '';
    steps.forEach( (step, index) => {
        // const stepLine = (lastSection)
        // ? `${step}`
        // : `<span class='stepLabel'>STEP ${index+1}</span> ${step}`;

         const stepLine = `<span class='stepLabel'>STEP ${index+1}</span> ${step}`;

        retval += `
            <div class="step">
                ${stepLine}
            </div>
        `
    });
    return retval;
}

// count number of substeps
function countSteps(steps) {
    let retval = 0;

    steps.forEach(s => {
        // Create a global regular expression for the substring
        const regex = new RegExp('<li>', "g"); 
        const bullets = (s.match(regex) || []).length;
        retval += bullets;
    })

    return retval;
}

// navigate to project specific scrollspy page
function addClickListeners() {

    const alphabetArr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    const allCards = Array.from( document.getElementsByClassName('card') );
    allCards.forEach((card, index) => {
        card.addEventListener('click', e => {

            subDesc.style.display  = 'none';
            // searchArea.style.display  = 'none';
            window.removeEventListener( "wheel", handleScroll, { passive: false });

            // const projObject = projects[index];
            const projObject = projects[card.projIdx];
            
            (projObject.client.includes('MVF'))
                ? pbi.innerHTML = `<div class="mvf" >${projObject.client}</div> - ` + projObject.action
                : pbi.innerHTML = projObject.client + ' - ' + projObject.action
                ;

            pbi.style.display  = 'block';
            searchArea.style.display  = 'none';

            // search.value = projObject.client + ' - ' + projObject.action; // set main top search field value
            const ssArr = projObject.scrollSpy;
            let ssMenu = '';
            let ssBody = `
                <dialog id="my-dialog">
                    <div class="dialog-container">
                         <div style='display: flex; line-height: 28px'>
                            <h2 id="dialogTitle">Dialog Title</h2>
                            <h3 id="dialogFilename" style='margin-left: auto;'>Dialog Filename</h3>
                        </div>
                        <textarea spellcheck="false" class="dialogCode"></textarea>
                    </div>
                </dialog>
            `;
            let grandTotalStepCount = 0;
            let abcIdx = -1;

            // building scrollspy
            // For each section in scrollSpy array
            for (let idx=0; idx < ssArr.length; idx++) 
            {
                abcIdx++;

                let m = ssArr[idx];
            
                // check here if m.head = no-head, then put NOTICE
                // section in without building a scrollspy for it
                if (m.head == 'no-head') {
                    abcIdx--;
                    ssBody += m.subHeading;
                    continue;
                }

                const sectionLetter = alphabetArr[abcIdx];
                const head = m.head;
                const subHeading = m.subHeading;
                const subHeadTxt = subHeading
                    ? `<div class='subHeading'>${subHeading}</div>`
                    : '';
                const id = createId(head);
                const lastSection = (idx == ssArr.length-1);
                const steps = createSteps(m.steps, lastSection);
                const stepCnt = countSteps(m.steps);
                grandTotalStepCount += stepCnt;

                // const numSteps = m.steps.length;
                // const lastPage = (idx == ssArr.length-1) ? 'lastPage': '';
                const lastPage = '';

                ssMenu +=
                    (idx == 0)
                    ? `<a href="#${id}" class='nav menuItem active'><div class='right-menu-letter'>${sectionLetter})</div>${head}<div class='right-menu-number'>${stepCnt}</div></a>`
                    : `<a href="#${id}" class='nav menuItem'><div class='right-menu-letter'>${sectionLetter})</div>${head}<div class='right-menu-number'>${stepCnt}</div></a>`;
                
                ssBody += `
                    <section id='${id}' class='menuPage ${lastPage}' >
                        <div class='sectionHead'><div class='right-menu-letter'>${sectionLetter})</div>${head}</div>
                        ${subHeadTxt} 
                        <div>${steps}</div>
                    </section>
                `;

                
            } // end for each section in scrollSpy array

            // make slideshow of images
            const head = 'Screenshots';
            const id = createId(head);
            const sectionLetter = alphabetArr[++abcIdx];
            const stepCnt = 0;
            const slideshowHTML = createDetailSlideshow(projObject.screenshots, projObject.action, card.projIdx); 

            //if (!projObject.skipResults) {
                ssMenu += `<a href="#${id}" class='nav menuItem'><div class='right-menu-letter'>${sectionLetter})</div>${head}<div class='right-menu-number'>${stepCnt}</div></a>`;
                ssBody += `
                        <section id='${id}' class='menuPage lastPage' >
                            <div class='sectionHead'>
                                <div class='right-menu-letter'>${sectionLetter})</div>${head}
                            </div>
                            ${slideshowHTML}
                        </section>
                `;
            //}


            const grandCnt = document.getElementById('grandTotalStepCount');
            grandCnt.innerHTML = `${grandTotalStepCount}`;

            cards.style.display  = 'none';
            let cardHTML = createDetailCard(card.projIdx); // card.outerHTML; // changed this index too
            scrollSpyMain.style.display  = 'block';
            scrollSpyMain.innerHTML = `

                <div style='display: flex' style="width: 100%">
                    <div class='card-details' style="overflow-y: auto; overflow-x: hidden; position: fixed; left: 0px; width: 442px; background-color: white; height: calc(100vh - 42px); border: 0px solid blue; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        ${cardHTML}
                    </div>
                    <div style="flex:1; border: 0px solid red; height: calc(100vh - 42px); padding: 0px 462px; width:500px">
                           ${ssBody}
                    </div>
                    <div class="ssMenu" id="navbar" style="border-left: 1px solid #d6d6d6ff; position: fixed; right: 0px; height: calc(100vh - 42px); width: 442px; ">
                            ${ssMenu}
                    </div>
                </div>
 
            `;

            const myDialog = document.getElementById('my-dialog');
            myDialog.addEventListener('mousedown', (e) => {
                // Check if the click target is the dialog element itself
                // This effectively means the user clicked the backdrop
                if (e.target === myDialog) {
                    myDialog.close();
                }
            });

            // if (!projObject.skipResults) {
                const allIndex = findRealIndex(projObject.action);

                //initialize each detail preview image tab 0 to active
                document.getElementById(`idxBallLg${allIndex}0`).classList.add('idxBallActive');
            // }

            const menu = document.querySelector('#navbar');
            const scrollspy = VanillaScrollspy({ menu, speed: 5000 });
            scrollspy.init();

        }); // end card add click listener
    });

    // Nick
    // allCards[7].click();
    allCards[0].click();
}

function createDetailSlideshow(screenshots, action, index) {
    let html = '';
    let nav = createIdxBalls(screenshots, index);
    const ss = screenshots[0]; // first screenshot to show initially
    html += `
            <div style='width: 900px; max-width: 100%; margin: auto; margin-top: 20px; margin-bottom: 20px; aspect-ratio: 900 / 729'>
                ${nav}
                <div style='width: 900px; height: 702px; 
                    max-width: 100%; max-height: 100%; aspect-ratio: 900 / 702; 
                    background-color: #C7C7C7; display: flex; justify-content: center; align-items: center; margin: auto; margin-bottom: 20px; border-radius: 4px;'
                >
                    <img src='images/${ss}' id='currentPreviewImageLg${index}' style='
                    max-width: 900px; max-height: 702px; 
                    max-width: 100%; max-height: 100%; 
                    '
                     />
                </div>
             </div>
    `;

    return html;
}

function createIdxBalls(screenshots, index) {

    let innerhtml = ``;

    innerhtml = (screenshots.map( (ss, idx) => {
        let foo = (idx == 0)
            ? ' topLeftRadius'
            : '';
        let bar = (idx == screenshots.length-1) 
                ? ' topRightRadius'
                : '';   
        return `
            <div id='idxBallLg${index}${idx}' class='idxBall ${foo + bar}' 
                style='width: 30px; height: 27px; line-height: 27px; font-size: 13px;'
                onmouseover='changeImgPreviewLg("${screenshots}", "${idx}", "${index}")'
            >
                ${idx+1}
            </div>
        `;
    }).join(''));

    return `
        <div style='display: flex; flex-direction: row; width: 500px; margin-left: 20px'>
            ${innerhtml}
        </div>
    `;
}

/*
    idx = index of screenshot within card
    index = index of card out of cards
*/
function changeImgPreviewLg(screenshots, idx, index) {
    const ss = screenshots.split(',');
    document.getElementById(`currentPreviewImageLg${index}`).src=`images/${ss[idx]}`;
    
    // remove active class from all buttons
    for (let i=0; i<ss.length; i++) {
        let id = `idxBallLg${index}${i}`;
        document.getElementById(id).classList.remove('idxBallActive');
    }
    
    // add it to the current one
    const id = `idxBallLg${index}${idx}`;
    document.getElementById(id).classList.add('idxBallActive');
}


// create card for details page
function createDetailCard(index) {
    let html = '';
    const project = projects[index];
    const client = project.client;
    const action = project.action;
    const demonstrates = project.demonstrates;
    const screen = project.screen;
    const summary = project.summary;
    const requirements = project.requirements;
    const card = document.createElement('div');
    card.className = 'card';
    const demoItems = createItems(demonstrates);
    // const reqItems = createItems(requirements);
    const projectClass = 
        (client == 'ATI') 
            ? 'ati' 
            : (client == 'Nucor')
                ? 'nucor' 
                : 'bold';
    html = `
    <!--
        <div class="card-header">
            <span class="${projectClass}">${client}</span> - ${action}
        </div>
    -->
        <br>
        <b>Screen: </b>${screen}<br><br>

            
        <div class="card-demon">
            <b>Demonstrates</b>
            <table class="req-table" style="font-family: 'Courier New', Courier, monospace;">
                ${demoItems}
            </table>
        </div>
        <div class="card-requi">
           
            <br>
            <b>Summary</b><br>${summary}<br><br>

            <table class="req-table" style="font-family: 'Courier New', Courier, monospace;">
                ${requirements}
            </table>
        </div>
    `;

    return html;
}

function removeAllChildNodes(parent) {
    while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
    }
}

// create the cards on the search page
function buildProjectCards(searchTerm) {

    // remove all cards if any
    removeAllChildNodes(cards);

    const term = searchTerm.toLowerCase();

    // then rebuild
    let prjs = projects.filter((row) => {
        return ( JSON.stringify(row).toLowerCase().includes(term) );
    });

    if (prjs.length == 0) {
        const noResults = document.createElement('div');
        noResults.className = 'noResults';
        noResults.innerHTML = `No results found for "<b>${searchTerm}</b>"`;
        cards.appendChild(noResults);
        return;
    }

    // const cards = document.getElementById('cards');
    // const projCount = document.getElementById('projCount');
    // projCount.innerHTML = projects.length;
    prjs.forEach(({ client, action, demonstrates, screen, summary, screenshots, requirements }, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        const demoItems = createItems(demonstrates);
        // const reqItems = createItems(requirements);
        const projectClass = 
            (client == 'ATI') 
                ? 'ati' 
                : (client == 'Nucor')
                    ? 'nucor' 
                    : 'bold';
        
        let images = createImages(screenshots, index);
        let imgBalls = createImageBalls(screenshots, index);
        let html = `
            <div class="card-header">
                ${imgBalls}
                <div style='margin-left: auto; height:25px; line-height:25px; ' >
                    <span class="${projectClass}">${client}</span> - ${action}
                </div>
            </div>

            <div style='padding: 0px'>
                <div class='preview-images' id='prv-img-area-${index}' 
                    onmouseenter='mouseEnter(this, "${action}", ${index})' 
                    onmouseleave="mouseExit(this)"
                >
                    ${images}
                </div>
            </div>

            <div class="card-details">
                <b>Screen: </b>${screen}<br><br>

                <b>Demonstrates</b>
                <table class="req-table" style="font-family: 'Courier New', Courier, monospace;">
                    ${demoItems}
                </table>

                <br>
                <b>Summary</b><br>${summary}
            </div>
        
        `;

        // const regex = new RegExp(`(${searchTerm})`, 'gi');
        
        // Replace all matches with the search term wrapped in a <mark> tag
        // const newHTML = searchTerm == ''
        //     ? html
        //     : html.replace(regex, '<mark>$1</mark>');

        card.innerHTML = html;

        const allIndex = findRealIndex(action);
        card.projIdx = allIndex;
        cards.appendChild(card);

        //initialize each preview image tab 0 to active
        document.getElementById(`idxBall${index}0`).classList.add('idxBallActive');

        // todo if hovering preview-images, then auto progress through the images every 2 seconds

    });

    addClickListeners();
}

// mouse enter of preview images area
// start slideshow of images
// idx = index of screenshot within card
// index = index of card out of cards

function mouseEnter(elem, action, index) {

    const realIdx = findRealIndex(action);
    const ss = projects[realIdx].screenshots;

    // start and endless slideshow of images by
    // changing the image every 2 seconds
    // use changeImgPreview to cycle the active tab and image preview

    // find which image is currently active within elem
    let activeIdx = -1;
    for (let i=0; i<ss.length; i++) {
        let id = `idxBall${index}${i}`;
        const b = document.getElementById(id);
        if (b && b.classList.contains('idxBallActive')) {
            activeIdx = i;
            break;
        }
    }

    let nextIdx = (activeIdx == ss.length-1) ? 0 : activeIdx + 1;

    // change to next image every 2 seconds
    const intervalId = setInterval(() => {

        // remove active class from all buttons
        for (let i=0; i<ss.length; i++) {
            let id = `idxBall${index}${i}`;
            const b = document.getElementById(id);
            if (b) {
                b.classList.remove('idxBallActive');
            }
        }

        changeImgPreview(ss.toString(), nextIdx, index);
        nextIdx = (nextIdx == ss.length-1) ? 0 : nextIdx + 1;

    }, 900);   

    elem.setAttribute('data-interval-id', intervalId);
    elem.setAttribute('data-screenshots', elem.getElementsByTagName('img')[0].src.replace('images/', '').split(',').join(','));
}
    

// mouse exit of preview images area
// stop slideshow of images
function mouseExit(elem) {
    
    // stop the slideshow
    const intervalId = elem.getAttribute('data-interval-id');
    clearInterval(intervalId);
    elem.removeAttribute('data-interval-id');
}

/*
    idx = index of screenshot within card
    index = index of card out of cards
*/
function changeImgPreview(screenshots, idx, index) {
    const ss = screenshots.split(',');
    // document.getElementById(`currentPreviewImage${index}`).src=`images/${ss[idx]}`;
    document.getElementById(`currentPreviewImage${index}`).src=`images-sm/${ss[idx]}`;
    
    // remove active class from all buttons
    for (let i=0; i<ss.length; i++) {
        let id = `idxBall${index}${i}`;
        document.getElementById(id).classList.remove('idxBallActive');
    }
    
    // add it to the current one
    const id = `idxBall${index}${idx}`;
    document.getElementById(id).classList.add('idxBallActive');
}

function createImageBalls(screenshots, index) {
    return (screenshots.map( (ss, idx) => {
        let foo = (idx == 0)
            ? ' topLeftRadius'
            : '';
        let bar = (idx == screenshots.length-1) 
                ? ' topRightRadius'
                : '';

        return `
            <div style='height: 25px; display: flex; flex-direction: row; align-items: flex-end;'>
                <div id='idxBall${index}${idx}' class='idxBall ${foo + bar}' onmouseover='changeImgPreview("${screenshots}", "${idx}", "${index}")'>${idx+1}</div>
            </div>
        `;
    }).join(''));
}

function createImages(screenshots, index) {
    /*
    return (screenshots.map(ss => {
        return `<img src='images/${ss}' id='currentPreviewImage${index}' style='max-height: 100%; max-width: 100%'/>`;
    }).join(''));
    */

    return `<img src='images-sm/${screenshots[0]}' id='currentPreviewImage${index}' style='max-height: 100%; max-width: 100%;'/>`;
}

function findRealIndex(action) {
    for (let i=0; i<projects.length; i++) {
        if (projects[i].action == action) {
            return i;
        }
    }
    return -1;
}

function createItems(arr) {
    let retval = '';
    arr.forEach(item => {
        retval += `<tr><td valign="top">-</td><td>${item}</td></tr>`;
    });
    return retval;
}

function openInNewTab(evt, url) {
    evt.preventDefault(); 
    window.open(url, '_blank');
}


main();
