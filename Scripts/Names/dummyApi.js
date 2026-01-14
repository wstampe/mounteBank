function inject(request, state, logger, callback) {
    console.log(" -.-.-.-. Calling dummyApi.js : http://localhost:4545" + request.path + " -.-.-.-. ");

    const response = require(process.cwd() + '/Responses/Names/success.json');
    callback(response);
}
