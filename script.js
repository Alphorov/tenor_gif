// Elements
const searchInputElement = document.getElementById('search');
const imagesElement = document.getElementById('images');
const searchAmount = document.getElementById('amount');

searchInputElement.addEventListener('input', e => {
    const input = searchInputElement.value;

    if (input.length >= 2) {
        grab_data(input)
    }
});


// url Async requesting function
function httpGetAsync(theUrl, callback) {
    // create the request object
    var xmlHttp = new XMLHttpRequest();

    // set the state change callback to capture when the response comes in
    xmlHttp.onload = () => {
        if (xmlHttp.status == 200) {
            callback(xmlHttp.responseText);
        }
    }

    xmlHttp.onerror = () => {
        console.log(xmlHttp.responseText);
    }

    // open as a GET call, pass in the url and set async = True
    xmlHttp.open("GET", theUrl, true);

    // call send with no params as they were passed in on the url string
    xmlHttp.send();

    return;
}

// callback for the top 8 GIFs of search
function tenorCallback_search(responsetext) {
    // parse the json response
    imagesElement.innerHTML = '';

    var response_objects = JSON.parse(responsetext);

    top_10_gifs = response_objects["results"];


    // Add the data
    top_10_gifs.forEach(e => {
        const img = document.createElement('img');

        img.src = e["media"][0]["nanogif"]["url"];

        imagesElement.appendChild(img);
    })


    return;

}


// function to call the trending and category endpoints
function grab_data(query) {
    // set the apikey and limit
    var apikey = "LIVDSRZULELA";
    var lmt = searchAmount.value;

    // test search term
    var search_term = query;

    // using default locale of en_US
    var search_url = "https://g.tenor.com/v1/search?q=" + search_term + "&key=" +
        apikey + "&limit=" + lmt;

    httpGetAsync(search_url, tenorCallback_search);

    // data will be loaded by each call's callback
    return;
}

grab_data('hello');