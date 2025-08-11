// Import our custom CSS
import '../scss/styles.scss'
import Alert from 'bootstrap/js/dist/alert';
// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'

// Create a new alert instance
const alert = new Alert(document.getElementById('myAlert'));

// Show the alert
alert.show();