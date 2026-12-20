const clean = (obj) => {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null && v !== '') {
      out[k] = v;
    }
  }
  return out;
};

const takeScreenshot = {
  key: 'take_screenshot',
  noun: 'Screenshot',
  display: {
    label: 'Take Website Screenshot',
    description: 'Captures a desktop, tablet, or mobile screenshot of a public webpage URL with optional cookie banner blocking.',
  },
  operation: {
    inputFields: [
      { key: 'url', label: 'Website URL', type: 'string', required: true, helpText: 'Public webpage URL to capture (for example, `https://example.com`).' },
      {
        key: 'viewport_preset',
        label: 'Viewport Preset',
        type: 'string',
        required: false,
        default: 'desktop',
        choices: { desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile' },
      },
      { key: 'full_page', label: 'Full Page', type: 'boolean', required: false, default: 'false', helpText: 'Capture the full scrollable page height (2 credits).' },
      { key: 'block_banners', label: 'Block Cookie Banners', type: 'boolean', required: false, default: 'true' },
      {
        key: 'type',
        label: 'Image Type',
        type: 'string',
        required: false,
        default: 'png',
        choices: { png: 'PNG', jpeg: 'JPEG', webp: 'WebP' },
      },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/screenshot',
        method: 'POST',
        body: clean({
          url: bundle.inputData.url,
          viewport_preset: bundle.inputData.viewport_preset,
          full_page: bundle.inputData.full_page,
          block_banners: bundle.inputData.block_banners,
          type: bundle.inputData.type,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_screenshot',
      status: 'succeeded',
      url: 'https://cdn.sporkrun.com/d/job_sample_screenshot',
      content_type: 'image/png',
      output_bytes: 74812,
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 1420,
    },
  },
};

const extractMarkdown = {
  key: 'extract_markdown',
  noun: 'Markdown',
  display: {
    label: 'Extract Markdown From URL',
    description: 'Converts a rendered webpage or document URL (HTML, PDF, DOCX, XLSX, CSV) to clean Markdown.',
  },
  operation: {
    inputFields: [
      { key: 'url', label: 'Page or Document URL', type: 'string', required: true, helpText: 'Public webpage or document URL to convert.' },
      { key: 'only_main_content', label: 'Only Main Content', type: 'boolean', required: false, default: 'true', helpText: 'Strip navigation bars, footers, and chrome.' },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/markdown',
        method: 'POST',
        body: clean({
          url: bundle.inputData.url,
          only_main_content: bundle.inputData.only_main_content,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_markdown',
      status: 'succeeded',
      markdown: '# Example Domain\n\nThis domain is for use in illustrative examples.',
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 820,
    },
  },
};

const extractJson = {
  key: 'extract_json',
  noun: 'JSON Data',
  display: {
    label: 'Extract Structured JSON',
    description: 'Extracts schema-validated structured JSON from a rendered webpage URL.',
  },
  operation: {
    inputFields: [
      { key: 'url', label: 'Webpage URL', type: 'string', required: true },
      {
        key: 'schema',
        label: 'JSON Schema',
        type: 'text',
        required: true,
        default: '{"type":"object","properties":{"title":{"type":"string"}}}',
        helpText: 'JSON Schema string defining the exact structured output shape.',
      },
      { key: 'instructions', label: 'Instructions', type: 'text', required: false, helpText: 'Optional extraction guidance.' },
    ],
    perform: async (z, bundle) => {
      const parsedSchema = typeof bundle.inputData.schema === 'string'
        ? JSON.parse(bundle.inputData.schema)
        : bundle.inputData.schema;
      const response = await z.request({
        url: 'https://api.spork.run/v1/extract',
        method: 'POST',
        body: clean({
          url: bundle.inputData.url,
          schema: parsedSchema,
          instructions: bundle.inputData.instructions,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_extract',
      status: 'succeeded',
      data: { title: 'Example Domain' },
      credits_used: 2,
      balance_remaining: 98,
      latency_ms: 1650,
    },
  },
};

const renderPdf = {
  key: 'render_pdf',
  noun: 'PDF',
  display: {
    label: 'Render HTML or URL to PDF',
    description: 'Renders raw HTML markup or a public webpage URL into a print-ready PDF.',
  },
  operation: {
    inputFields: [
      { key: 'html', label: 'HTML Markup', type: 'text', required: false, helpText: 'Raw HTML document markup (provide either HTML or URL).' },
      { key: 'url', label: 'Webpage URL', type: 'string', required: false, helpText: 'Public webpage URL to render as PDF (provide either URL or HTML).' },
      {
        key: 'format',
        label: 'Page Format',
        type: 'string',
        required: false,
        default: 'A4',
        choices: { A4: 'A4', Letter: 'Letter', Legal: 'Legal' },
      },
      { key: 'landscape', label: 'Landscape', type: 'boolean', required: false, default: 'false' },
      { key: 'print_background', label: 'Print Background', type: 'boolean', required: false, default: 'true' },
    ],
    perform: async (z, bundle) => {
      if (!bundle.inputData.html && !bundle.inputData.url) {
        throw new z.errors.Error('Provide either HTML Markup or Webpage URL.', 'InvalidInput', 400);
      }
      const response = await z.request({
        url: 'https://api.spork.run/v1/pdf',
        method: 'POST',
        body: clean({
          html: bundle.inputData.html,
          url: bundle.inputData.url,
          format: bundle.inputData.format,
          landscape: bundle.inputData.landscape,
          print_background: bundle.inputData.print_background,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_pdf',
      status: 'succeeded',
      url: 'https://cdn.sporkrun.com/d/job_sample_pdf',
      content_type: 'application/pdf',
      output_bytes: 21450,
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 480,
    },
  },
};

const removeBackground = {
  key: 'remove_background',
  noun: 'Image Cutout',
  display: {
    label: 'Remove Image Background',
    description: 'Removes the background from an image URL to create a transparent cutout.',
  },
  operation: {
    inputFields: [
      { key: 'image_url', label: 'Image URL', type: 'string', required: true, helpText: 'Public image URL to cut out.' },
      {
        key: 'format',
        label: 'Output Format',
        type: 'string',
        required: false,
        default: 'png',
        choices: { png: 'PNG', webp: 'WebP', jpeg: 'JPEG' },
      },
      { key: 'crop', label: 'Crop Empty Margin', type: 'boolean', required: false, default: 'false' },
      { key: 'bg_color', label: 'Background Color', type: 'string', required: false, helpText: 'Optional hex background color (e.g. #ffffff).' },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/bg-remove',
        method: 'POST',
        body: clean({
          image_url: bundle.inputData.image_url,
          format: bundle.inputData.format,
          crop: bundle.inputData.crop,
          bg_color: bundle.inputData.bg_color,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_bgremove',
      status: 'succeeded',
      url: 'https://cdn.sporkrun.com/d/job_sample_bgremove',
      content_type: 'image/png',
      output_bytes: 184210,
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 1900,
    },
  },
};

const transformImage = {
  key: 'transform_image',
  noun: 'Transformed Image',
  display: {
    label: 'Transform Image',
    description: 'Resizes, converts, compresses, or optimizes a public image URL.',
  },
  operation: {
    inputFields: [
      { key: 'image_url', label: 'Image URL', type: 'string', required: true },
      {
        key: 'format',
        label: 'Target Format',
        type: 'string',
        required: false,
        default: 'webp',
        choices: { webp: 'WebP', png: 'PNG', jpeg: 'JPEG', avif: 'AVIF' },
      },
      { key: 'width', label: 'Width (px)', type: 'integer', required: false },
      { key: 'height', label: 'Height (px)', type: 'integer', required: false },
      { key: 'quality', label: 'Quality (1-100)', type: 'integer', required: false, default: '85' },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/image',
        method: 'POST',
        body: clean({
          image_url: bundle.inputData.image_url,
          format: bundle.inputData.format,
          width: bundle.inputData.width,
          height: bundle.inputData.height,
          quality: bundle.inputData.quality,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_image',
      status: 'succeeded',
      url: 'https://cdn.sporkrun.com/d/job_sample_image',
      content_type: 'image/webp',
      output_bytes: 38240,
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 410,
    },
  },
};

const transcribeAudio = {
  key: 'transcribe_audio',
  noun: 'Transcript',
  display: {
    label: 'Transcribe Audio',
    description: 'Transcribes an audio URL with zero-retention Whisper speech-to-text.',
  },
  operation: {
    inputFields: [
      { key: 'audio_url', label: 'Audio URL', type: 'string', required: true, helpText: 'Public audio file URL (MP3, WAV, M4A, OGG, FLAC, WebM).' },
      { key: 'language', label: 'Language Code', type: 'string', required: false, helpText: 'Optional ISO-639-1 code (e.g. en).' },
      {
        key: 'response_format',
        label: 'Response Format',
        type: 'string',
        required: false,
        default: 'json',
        choices: { json: 'JSON', text: 'Plain Text', srt: 'SRT Subtitles', vtt: 'VTT Subtitles' },
      },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/transcribe',
        method: 'POST',
        body: clean({
          audio_url: bundle.inputData.audio_url,
          language: bundle.inputData.language,
          response_format: bundle.inputData.response_format,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_transcribe',
      status: 'succeeded',
      text: 'Hello from Spork.',
      credits_used: 1,
      balance_remaining: 99,
      latency_ms: 1120,
    },
  },
};

const generateImage = {
  key: 'generate_image',
  noun: 'Generated Image',
  display: {
    label: 'Generate Image',
    description: 'Generates an image from a text prompt using FLUX.2.',
  },
  operation: {
    inputFields: [
      { key: 'prompt', label: 'Prompt', type: 'text', required: true, helpText: 'Text description of the image to generate.' },
      {
        key: 'model',
        label: 'Model',
        type: 'string',
        required: false,
        default: 'klein-4b',
        choices: { 'klein-4b': 'FLUX.2 Klein 4B (2 credits)', 'klein-9b': 'FLUX.2 Klein 9B (10 credits)', dev: 'FLUX.2 Dev (20 credits)' },
      },
      {
        key: 'aspect_ratio',
        label: 'Aspect Ratio',
        type: 'string',
        required: false,
        default: '1:1',
        choices: { '1:1': '1:1', '16:9': '16:9', '9:16': '9:16', '4:3': '4:3', '3:2': '3:2' },
      },
      { key: 'transparent_background', label: 'Transparent Background', type: 'boolean', required: false, default: 'false' },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/image-generate',
        method: 'POST',
        body: clean({
          prompt: bundle.inputData.prompt,
          model: bundle.inputData.model,
          aspect_ratio: bundle.inputData.aspect_ratio,
          transparent_background: bundle.inputData.transparent_background,
        }),
      });
      return response.json;
    },
    sample: {
      job_id: 'job_sample_generate',
      status: 'succeeded',
      url: 'https://cdn.sporkrun.com/d/job_sample_generate',
      content_type: 'image/png',
      credits_used: 2,
      balance_remaining: 98,
      latency_ms: 3400,
    },
  },
};

const estimateCost = {
  key: 'estimate_cost',
  noun: 'Cost Estimate',
  display: {
    label: 'Estimate Credit Cost',
    description: 'Estimates credits needed before running a batch of Spork API calls (0 credits).',
  },
  operation: {
    inputFields: [
      {
        key: 'tool',
        label: 'Tool',
        type: 'string',
        required: true,
        default: 'screenshot',
        choices: {
          screenshot: 'Website Screenshot',
          url_to_markdown: 'URL to Markdown',
          url_to_json: 'URL to JSON',
          html_to_pdf: 'HTML to PDF',
          bg_remove: 'Background Removal',
          image_transform: 'Image Transform',
          transcribe: 'Audio Transcription',
          image_generate: 'Image Generation',
        },
      },
      { key: 'quantity', label: 'Quantity', type: 'integer', required: true, default: '1' },
    ],
    perform: async (z, bundle) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/estimate',
        method: 'POST',
        body: {
          tool: bundle.inputData.tool,
          quantity: Number(bundle.inputData.quantity || 1),
        },
      });
      return response.json;
    },
    sample: {
      tool: 'screenshot',
      quantity: 10,
      total_credits: 10,
      usd_estimate: 0.05,
    },
  },
};

const getBalance = {
  key: 'get_balance',
  noun: 'Account Balance',
  display: {
    label: 'Get Account Credit Balance',
    description: 'Checks your current Spork credit balance and active API key limits (0 credits).',
  },
  operation: {
    inputFields: [
      {
        key: 'include_limits',
        label: 'Check Active Limits',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Always returns current balance and key limits (0 credits).',
      },
    ],
    perform: async (z) => {
      const response = await z.request({
        url: 'https://api.spork.run/v1/balance',
        method: 'GET',
      });
      return [response.json];
    },
    sample: {
      account_id: 'acct_sample',
      tier: 'paid',
      balance_credits: 100,
      total_available_credits: 100,
      usd_value: 0.5,
    },
  },
};

module.exports = {
  creates: {
    [takeScreenshot.key]: takeScreenshot,
    [extractMarkdown.key]: extractMarkdown,
    [extractJson.key]: extractJson,
    [renderPdf.key]: renderPdf,
    [removeBackground.key]: removeBackground,
    [transformImage.key]: transformImage,
    [transcribeAudio.key]: transcribeAudio,
    [generateImage.key]: generateImage,
    [estimateCost.key]: estimateCost,
  },
  searches: {
    [getBalance.key]: getBalance,
  },
};
