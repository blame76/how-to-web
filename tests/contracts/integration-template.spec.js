const path=require('node:path');
process.env.HTW_TEST_CONFIG=path.resolve(__dirname,'../../integration/test-config.example.json');
require('../../integration/acceptance-template.spec.cjs');
