// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();
app.set('etag', false);   // no ETag -> no 304 revalidation of stale bodies

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});



// Timestamp Microservice endpoint
app.get("/api/:date?", function (req, res) {
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    "Pragma": "no-cache",
    "Expires": "0"
  });
  const { date } = req.params;
  let d;

  if (!date) {
    d = new Date();                      // empty param -> current time
  } else if (/^-?\d+$/.test(date)) {
    d = new Date(parseInt(date, 10));    // all digits -> Unix ms timestamp
  } else {
    d = new Date(date);                  // anything else -> let Date parse it
  }

  if (isNaN(d.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({ unix: d.getTime(), utc: d.toUTCString() });
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
