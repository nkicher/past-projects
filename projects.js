let projects = [];

// function openDialog(title, filename, msg) {
//     const msgStr = JSON.stringify(msg);
//     const myDialog              = document.getElementById('my-dialog');
//     const dialogTitle           = document.getElementById('dialogTitle');
//     const dialogFilename        = document.getElementById('dialogFilename');
//     const dialogCode            = document.getElementsByClassName('dialogCode')[0];
//     dialogTitle.innerHTML       = title;
//     dialogFilename.innerHTML    = `<button class='copyBtn' onclick='copyToClipboard("${msgStr}")'>COPY</button>` + filename;
//     dialogCode.innerHTML        = msg;
//     myDialog.showModal();
// }

function openDialog(title, filename, msg) {


    const myDialog = document.getElementById('my-dialog');
    const dialogTitle = document.getElementById('dialogTitle');
    const dialogFilename = document.getElementById('dialogFilename');
    const dialogCode = document.getElementsByClassName('dialogCode')[0];

    dialogTitle.innerHTML = title;
    dialogCode.innerHTML = msg;

    const toast = document.createElement('div');
    toast.id = "toast-container";
    myDialog.appendChild(toast);

    // Create the button element programmatically
    const copyButton = document.createElement('button');
    copyButton.className = 'copyBtn';
    copyButton.textContent = 'Copy Code';

    // Add the event listener to the button
    copyButton.addEventListener('click', function() {
        copyToClipboard(msg);
    });

    // Clear existing content and append the new button and filename
    dialogFilename.innerHTML = '';
    dialogFilename.appendChild(copyButton);
    dialogFilename.appendChild(document.createTextNode(filename));

    myDialog.showModal();

        // <div id="toast-container"></div>
}
