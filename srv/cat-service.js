const cds = require('@sap/cds');
const headers = { "Content-Type": "application/json" };
 
module.exports = cds.service.impl(async function() {
  this.on('post_unstructured_data', async (req) => {
    // Connect to the external REST service
    const restService = await cds.connect.to('kg_microservice');
    // Prepare the payload (from request data)
    const payload = '{"question": "'+req.data.prompt+'"}';
 
    // Make the POST call
    const response = await restService.send({
      method: 'POST',
      path: '/process_question_unstructured', // relative to the base URL
      data: payload,
      headers: headers
    });
 
    // Return the response to the client
    return response;
  });

  this.on('post_structured_data', async (req) => {
    // Connect to the external REST service
    const restService = await cds.connect.to('kg_microservice');
    // Prepare the payload (from request data)
    const payload = '{"question": "'+req.data.prompt+'"}';
 
    // Make the POST call
    const response = await restService.send({
      method: 'POST',
      path: '/process_question_structured', // relative to the base URL
      data: payload,
      headers: headers
    });
 
    // Return the response to the client
    return response;
  });
});
