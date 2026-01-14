function inject(request, state, logger, callback) {
    console.log("products")
    console.log(request.path)
    console.log("products")
    const response = require(process.cwd() + '/Responses/Products/products.json')
    callback(response);
}
