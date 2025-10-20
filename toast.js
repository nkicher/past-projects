function showToast(message, duration = 3000) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        console.error('Toast container not found. Please add <div id="toast-container"></div> to your HTML.');
        return;
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Show the toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10); // Small delay to allow CSS transition to apply

    // Hide and remove the toast after duration
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300); // Wait for fade-out transition to complete
    }, duration);
}

function showToast2(message, duration = 3000) {
    const toastContainer2 = document.getElementById('toast-container2');
    if (!toastContainer2) {
        console.error('Toast container not found. Please add <div id="toast-container"></div> to your HTML.');
        return;
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    toastContainer2.appendChild(toast);

    // Show the toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10); // Small delay to allow CSS transition to apply

    // Hide and remove the toast after duration
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300); // Wait for fade-out transition to complete
    }, duration);
}

// Example usage:
// showToast("This is a success message!", 4000);
// showToast("Something went wrong!", 5000);