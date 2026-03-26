/**
 * Starting point of the server, it will import the app and start listening on the specified port
 */

const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})