function inject(request, state, logger, callback) {
    console.log(" -.-.-.-. namesErrorApi.js : http://localhost:4545" + request.path + " -.-.-.-. ");

    const response = require(process.cwd() + '/Responses/Names/names_503_reponse.json');
    callback(response);
}
