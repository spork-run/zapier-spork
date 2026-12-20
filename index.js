const { version } = require('./package.json');
const { version: platformVersion } = require('zapier-platform-core');
const { authentication, addBearerHeader, handleErrors } = require('./authentication');
const { creates, searches } = require('./actions');

module.exports = {
  version,
  platformVersion,
  authentication,
  beforeRequest: [addBearerHeader],
  afterResponse: [handleErrors],
  triggers: {},
  searches,
  creates,
  resources: {},
};
