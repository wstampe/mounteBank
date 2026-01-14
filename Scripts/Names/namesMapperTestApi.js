function inject(request, state, logger, callback) {
    var fs = require('fs');
    var path = require('path');
    var util = require('util');

    console.log(" -.-.-.-. namesErrorApi.js : http://localhost:4545" + request.path + " -.-.-.-. ");

    var requestBody = util.inspect(request.body, false, null).replace(/'/g, '');
    var strName = JSON.parse(requestBody).name;
    console.log(" -- request.body: " + request.body);
    console.log(" -- request name: " + strName);

    // set path for mapper config
    var JSONPathLookup = path.join('Mappers','Names','names.json');
    var obj = JSON.parse(fs.readFileSync(JSONPathLookup));

    var keyLength = Object.keys(obj.NamesMatcher).length;
    var listName, StatusCode;

    for (var i = 0; i < keyLength; i++) {
        listName = ((util.inspect(obj.NamesMatcher[i].name, false, null))).replace(/'/g, '');
        StatusCode = (util.inspect(obj.NamesMatcher[i].StatusCode, false, null)).replace(/'/g, '');
        logger.info(" -- listName := " + listName + " : " + "StatusCode := " + StatusCode);

        if ((listName == strName) && (StatusCode == 200)) {
            var RspFileName = (util.inspect(obj.NamesMatcher[i].ResponseFile, false, null)).replace(/'/g, '');
            console.log(" -- RspFileName: " + RspFileName)
            var JSONPath = path.join(RspFileName);
            var response = JSON.parse(fs.readFileSync(JSONPath));
            break;
        }

        if ((listName == strName) && (StatusCode == 400)) {
            var RspFileName = (util.inspect(obj.NamesMatcher[i].ResponseFile, false, null)).replace(/'/g, '');
            console.log(" -- RspFileName: " + RspFileName)
            var JSONPath = path.join(RspFileName);
            var response = JSON.parse(fs.readFileSync(JSONPath));
            break;
        }

        if ((listName == strName) && (StatusCode == 500)) {
            var RspFileName = (util.inspect(obj.NamesMatcher[i].ResponseFile, false, null)).replace(/'/g, '');
            console.log(" -- RspFileName: " + RspFileName)
            var JSONPath = path.join(RspFileName);
            var response = JSON.parse(fs.readFileSync(JSONPath));
            break;
        }

    }

//        logger.info("Response Sent Successfully !!")
//        logger.info(response)
    callback(response);
}

