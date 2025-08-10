var express = require('express');
var path = require('path');
var app = express();

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function (req, res) {
  console.log("There is a GET request for the homepage!");
  res.send('Here is the GET Method!');
});

app.get('/list_user', function (req, res) {
  console.log("Got a GET request for /list_user");
  res.send('This is the Page Listing');
});

app.get('/profile', function (req, res) {
  console.log("Got a GET request for /profile");
  res.send(`
    <h1>My name is Aryon Sandique from WD - 304</h1>
  `);
});

var server = app.listen(5000, 'localhost', function () {
  var host = server.address().address;
  var port = server.address().port;
  console.log("Example app listening at http://%s:%s", host, port);
});
