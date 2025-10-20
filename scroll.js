function handleScroll(event) {
  // Prevent the default vertical scroll behavior
  event.preventDefault();
  // Scroll the window horizontally using the vertical scroll data
  window.scrollBy({
    left: event.deltaY * 1,
    behavior: 'auto' // Optional: adds a smooth scroll animation
  });
}

window.addEventListener( "wheel", handleScroll, { passive: false } );


window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text)
    .then(() => {
      showToast('Copied to Clipboard')
    })
    .catch((error) => {
      console.error('Error copying text to clipboard:', error);
    });
}

window.copyToClipboard2 = function(text) {
  navigator.clipboard.writeText(text)
    .then(() => {
      showToast2('Copied to Clipboard')
    })
    .catch((error) => {
      console.error('Error copying text to clipboard:', error);
    });
}