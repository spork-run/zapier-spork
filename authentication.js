const authentication = {
  type: 'custom',
  test: {
    url: 'https://api.spork.run/v1/balance',
    method: 'GET',
    headers: {
      Authorization: 'Bearer {{bundle.authData.api_key}}',
      Accept: 'application/json',
    },
  },
  fields: [
    {
      key: 'api_key',
      label: 'API Key',
      type: 'password',
      required: true,
      helpText:
        'Generate a scoped API key in your [Spork dashboard](https://spork.run/app/keys). Free accounts include 1,000 free credits with no card required.',
    },
  ],
  connectionLabel: '{{account_id}} ({{tier}})',
};

const addBearerHeader = (request, z, bundle) => {
  if (bundle.authData && bundle.authData.api_key) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${bundle.authData.api_key}`;
    request.headers.Accept = 'application/json';
  }
  return request;
};

const handleErrors = (response, z) => {
  if (response.status === 401) {
    throw new z.errors.RefreshAuthError('Your Spork API key is invalid or revoked. Please reconnect.');
  }
  if (response.status >= 400) {
    const msg = response.json?.error?.message || response.content || `Spork API error (${response.status})`;
    throw new z.errors.Error(msg, 'SporkApiError', response.status);
  }
  return response;
};

module.exports = {
  authentication,
  addBearerHeader,
  handleErrors,
};
