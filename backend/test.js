const assert = require("node:assert");
assert.equal(require("minimist")(["--a=1"]).a, 1);
assert.equal(typeof require("chalk").green, "function");
